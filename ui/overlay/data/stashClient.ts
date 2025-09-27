const QUERY = `
query($path: String!) {
  findScenes(scene_filter:{path:{value:$path, modifier:INCLUDES}}) {
    scenes {
      id
      title
      date
      studio {
        id
        name
      }
      tags {
        id
        name
      }
      details
      rating100
      files {
        path
      }
      paths {
        screenshot
        preview
      }
      performers {
        id
        name
        image_path
        favorite
        scene_count
      }
    }
  }
}
`;

export interface SceneInfo {
    id: string;
    title: string;
    date: string | null;
    studio: {
        id: string;
        name: string;
    } | null;
    tags: {
        id: string;
        name: string;
    }[];
    details: string;
    rating100: number | null;
    files: {
        path: string;
    }[];
    paths: {
        screenshot: string;
        preview: string;
    };
    performers: {
        id: string;
        name: string;
        image_path: string;
        favorite: boolean;
        scene_count: number;
    }[];
}

export async function fetchSceneByPath(
    endpoint: string,
    apiKey: string,
    fileUrl: string
): Promise<SceneInfo | null> {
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
    const scene: SceneInfo | undefined = json?.data?.findScenes?.scenes?.[0];

    return scene || null;
}
