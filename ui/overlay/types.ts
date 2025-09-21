export interface Scene {
  id: string;
  title: string | null;
  date: string | null;
  studio: { name: string } | null;
  files: { path: string }[];
  paths: { screenshot: string; preview: string };
}

export interface Config {
  endpoint: string;
  apiKey: string;
}
