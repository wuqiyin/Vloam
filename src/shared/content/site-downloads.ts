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

const FALLBACK: SiteConfigMeta = {
  version: '1.1.5',
  updatedAt: '2026-10-07',
  downloads: {
    mac: 'https://download.xiaoqiuyinboke.cn/VloamClip-1.1.5.dmg',
    win: 'https://download.xiaoqiuyinboke.cn/VloamClip-1.1.5-amd64-installer.exe',
  },
};

/** Read public/site.config.json at build time (version, dates, download URLs). */
export function readSiteConfig(_site?: string): SiteConfigMeta {
  const configPath = path.resolve('public/site.config.json');
  try {
    const raw = fs.readFileSync(configPath, 'utf8');
    const cfg = JSON.parse(raw) as {
      version?: string;
      updatedAt?: string;
      feedbackApi?: string;
      downloads?: { mac?: string; win?: string };
    };
    return {
      version: cfg.version || FALLBACK.version,
      updatedAt: cfg.updatedAt || FALLBACK.updatedAt,
      feedbackApi: typeof cfg.feedbackApi === 'string' ? cfg.feedbackApi : undefined,
      downloads: {
        mac: cfg.downloads?.mac || FALLBACK.downloads.mac,
        win: cfg.downloads?.win || FALLBACK.downloads.win,
      },
    };
  } catch {
    return { ...FALLBACK, downloads: { ...FALLBACK.downloads } };
  }
}

/** @param _site kept for call-site compatibility after monorepo split */
export function readSiteDownloads(_site?: string): SiteDownloads {
  return readSiteConfig(_site).downloads;
}
