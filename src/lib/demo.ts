import type { Photo } from './types';

/**
 * Sample photos shown ONLY while the database has no photos,
 * so the design looks complete before real work is uploaded.
 * They disappear automatically as soon as the first photo is added in /admin.
 */
const SAMPLES: [number, number, number, string][] = [
  [1011, 1600, 1067, 'Still Waters'],
  [1027, 1067, 1600, 'Golden Hour'],
  [64, 1067, 1600, 'Quiet Moments'],
  [1015, 1600, 1067, 'River Light'],
  [1005, 1067, 1600, 'Portrait in Blue'],
  [1035, 1067, 1600, 'Falling Water'],
  [1043, 1600, 1067, 'Morning Fog'],
  [342, 1067, 1600, 'Streets'],
  [1062, 1600, 1067, 'Companions'],
  [349, 1067, 1600, 'Evening'],
  [1074, 1600, 1067, 'Wild'],
  [1039, 1600, 1067, 'Cascade'],
  [1040, 1067, 1600, 'The Castle'],
  [1050, 1600, 1067, 'Shoreline'],
  [433, 1067, 1600, 'Gentle'],
  [1047, 1600, 1067, 'City Dusk'],
];

export const DEMO_PHOTOS: Photo[] = SAMPLES.map(([id, w, h, title], i) => ({
  id: `demo-${id}`,
  title,
  description: null,
  image_url: `https://picsum.photos/id/${id}/${w}/${h}`,
  storage_path: null,
  category_id: null,
  featured: i < 6,
  sort_order: i,
  created_at: '',
}));
