// Keep the original interface separate from captioned store posters. Store slots
// change order between releases, so match features by scene rather than number.
export const spotlightSlugs = ['stargazing-forecast', 'sky-map', 'light-pollution-map', 'sky-recognition'];

const scenes: Record<string, string> = {
  'stargazing-forecast': 'home',
  'sky-map': 'orion',
  'light-pollution-map': 'map',
  'sky-recognition': 'recognition',
  '3d-moon': 'moon',
  'aurora-forecast': 'aurora',
  'astrophotography-tools': 'frame',
  'sunset-glow-forecast': 'home',
  'observing-tools': 'polar',
  'tonights-best': 'guide',
  'comet-tracker': 'comet',
  'meteor-shower-calendar': 'meteor-chart',
  'satellite-tracker': 'iss',
};

export function appScreen(lang: string, slug: string) {
  const scene = scenes[slug];
  if (!scene) throw new Error(`Missing app screenshot mapping for ${slug}`);
  return { src: `/images/app-4/${lang}/${scene}.webp`, width: 660, height: 1434 };
}
