import { site } from '../data/site';
export type Video = { id: string; title: string; date: string };

// Lee el feed público del canal al hacer build (sin API key)
export async function getVideos(limit = 12): Promise<Video[]> {
  try {
    const res = await fetch('https://www.youtube.com/feeds/videos.xml?channel_id=' + site.youtubeChannelId);
    const xml = await res.text();
    const entries = xml.split('<entry>').slice(1);
    return entries.slice(0, limit).map((e) => ({
      id: (e.match(/<yt:videoId>(.*?)<\/yt:videoId>/) || [])[1] || '',
      title: ((e.match(/<title>(.*?)<\/title>/) || [])[1] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"),
      date: new Date((e.match(/<published>(.*?)<\/published>/) || [])[1] || Date.now()).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' }),
    })).filter((v) => v.id);
  } catch {
    return [];
  }
}
