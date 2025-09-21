import { Scene } from '../types';

const QUERY = `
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

export async function fetchSceneByPath(
    endpoint: string,
    apiKey: string,
    fileUrl: string
): Promise<Scene | null> {
    const base = 'file:///Volumes/Media/Library/';
    const path = fileUrl.startsWith(base)
        ? fileUrl.slice(base.length)
        : fileUrl;

    const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ApiKey: apiKey,
        },
        body: JSON.stringify({ query: QUERY, variables: { path } }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json = await res.json();
    const scene: Scene | undefined = json?.data?.findScenes?.scenes?.[0];
    if (!scene) return null;

    // TODO unsure if this is the correct place to have this code, possibly we should do it down at the leaves or with
    // some sort of helper.
    try {
        const u = new URL(scene.paths.screenshot, endpoint);
        u.searchParams.set('apikey', apiKey);
        scene.paths.screenshot = u.toString();
    } catch {
        scene.paths.screenshot = `${scene.paths.screenshot}&apikey=${apiKey}`;
    }
    return scene;
}
