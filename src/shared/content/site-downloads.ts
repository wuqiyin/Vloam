import fs from 'node:fs';
import path from 'node:path';

export type SiteDownloads = {
  mac: string;
  win: string;
};

export type SiteConfigMeta = {
  version: string;
  updatedAt: string;
  feedbackApi?: string;
  downloads: SiteDownloads;
};

const CLIP_FALLBACK: SiteConfigMeta = {
  version: '1.1.5',
  updatedAt: '2026-10-07',
  downloads: {
    mac: 'https://download.xiaoqiuyinboke.cn/VloamClip-1.1.5.dmg',
    win: 'https://download.xiaoqiuyinboke.cn/VloamClip-1.1.5-amd64-installer.exe',
  },
};

const DB_FALLBACK: SiteConfigMeta = {
  version: '3.3.7',
  updatedAt: '2026-11-01',
  downloads: {
    mac: 'https://download.xiaoqiuyinboke.cn/VloamDB-3.3.7.dmg',
    win: 'https://download.xiaoqiuyinboke.cn/VloamDB-amd64-3.3.7-installer.exe',
  },
};

function fallbackFor(site?: string): SiteConfigMeta {
  return site === 'vloamdb' ? DB_FALLBACK : CLIP_FALLBACK;
}

function configPaths(site?: string): string[] {
  if (site === 'vloamdb' || site === 'vloamclip') {
    return [
      path.resolve(`public/${site}/site.config.json`),
      path.resolve('public/site.config.json'),
    ];
  }
  return [path.resolve('public/site.config.json')];
}

/** Read public/{site}/site.config.json at build time (version, dates, download URLs). */
export function readSiteConfig(site?: string): SiteConfigMeta {
  const fallback = fallbackFor(site);
  for (const configPath of configPaths(site)) {
    try {
      const raw = fs.readFileSync(configPath, 'utf8');
      const cfg = JSON.parse(raw) as {
        version?: string;
        updatedAt?: string;
        feedbackApi?: string;
        downloads?: { mac?: string; win?: string };
      };
      return {
        version: cfg.version || fallback.version,
        updatedAt: cfg.updatedAt || fallback.updatedAt,
        feedbackApi: typeof cfg.feedbackApi === 'string' ? cfg.feedbackApi : undefined,
        downloads: {
          mac: cfg.downloads?.mac || fallback.downloads.mac,
          win: cfg.downloads?.win || fallback.downloads.win,
        },
      };
    } catch {
      // try next path
    }
  }
  return { ...fallback, downloads: { ...fallback.downloads } };
}

export function readSiteDownloads(site?: string): SiteDownloads {
  return readSiteConfig(site).downloads;
}
