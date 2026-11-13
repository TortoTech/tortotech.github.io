export interface ReleaseAssetInfo {
  name: string;
  url: string;
  sizeMb: string | null;
}

export interface LatestReleaseInfo {
  tagName: string;
  assets: ReleaseAssetInfo[];
}

const GITHUB_LATEST_URL = 'https://api.github.com/repos/TortoTech/torto/releases/latest';

let cachedPromise: Promise<LatestReleaseInfo | null> | null = null;

export function fetchLatestReleaseBuildTime(): Promise<LatestReleaseInfo | null> {
  if (!cachedPromise) {
    cachedPromise = (async () => {
      try {
        const headers: Record<string, string> = {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'tortotech-site-builder',
        };
        const token = process.env.GITHUB_TOKEN;
        if (token) {
          headers.Authorization = `Bearer ${token}`;
        }
        const res = await fetch(GITHUB_LATEST_URL, { headers });
        if (!res.ok) return null;
        const data = await res.json();
        if (!data || typeof data.tag_name !== 'string') return null;
        const assets: ReleaseAssetInfo[] = Array.isArray(data.assets)
          ? data.assets
              .filter((a: any) => a && typeof a.name === 'string' && typeof a.browser_download_url === 'string')
              .map((a: any) => ({
                name: a.name,
                url: a.browser_download_url,
                sizeMb:
                  typeof a.size === 'number' && a.size > 0
                    ? `${(a.size / 1048576).toFixed(1)} MB`
                    : null,
              }))
          : [];
        return {
          tagName: data.tag_name,
          assets,
        };
      } catch {
        return null;
      }
    })();
  }
  return cachedPromise;
}
