import { useEffect, useMemo, useState } from "react";

interface Scene {
  id: string;
  title: string | null;
  date: string | null;
  studio: { name: string } | null;
  files: { path: string }[];
  paths: { screenshot: string; preview: string };
}

interface UseStashSceneOpts {
  fileUrl: string | null | undefined;
  endpoint: string;
  apiKey: string;
  enabled?: boolean;
}

export function useStashScene(opts: UseStashSceneOpts) {
  const { fileUrl, endpoint, apiKey } = opts;
  const [scene, setScene] = useState<Scene | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const path = useMemo(() => {
    if (!fileUrl) return null;
    const base = "file:///Volumes/Media/Library/";
    return fileUrl.startsWith(base) ? fileUrl.slice(base.length) : fileUrl;
  }, [fileUrl]);

  useEffect(() => {
    const controller = new AbortController();
    const fetchScene = async () => {
      setLoading(true);
      setError(null);

      const query = `
              query($path: String!) {
                findScenes(scene_filter:{path:{value:$path, modifier:INCLUDES}}) {
                  scenes {
                    id
                    title
                    date
                    studio { name }
                    files { path }
                    paths { screenshot preview }
                  }
                }
              }
            `;

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ApiKey: apiKey,
          },
          body: JSON.stringify({ query, variables: { path } }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        const next: Scene | undefined = json?.data?.findScenes?.scenes?.[0];
        if (!next) throw new Error("No scene found");

        //
        try {
          const u = new URL(next.paths.screenshot, endpoint);
          u.searchParams.set("apikey", apiKey);
          next.paths.screenshot = u.toString();
        } catch {}

        setScene(next);
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(e);
        setScene(null);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchScene();
    return () => controller.abort();
  }, [path, endpoint, apiKey]);

  return { scene, loading, error };
}
