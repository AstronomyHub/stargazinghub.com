// Keep the original interface separate from captioned store posters. Store slots
// change order between releases, so match features by scene rather than number.
export const spotlightSlugs = ['stargazing-forecast', 'sky-map', 'light-pollution-map', 'sky-recognition'];

const scenes: Record<string, string> = {
  'stargazing-forecast': 'home',
  'sky-map': 'orion',
  'light-pollution-map': 'map',
  'sky-recognition': 'recognition',
  '3d-moon': 'moon',
  'astrophotography-tools': 'frame',
  'sunset-glow-forecast': 'home',
  'observing-tools': 'home',
  'tonights-best': 'orion',
  'comet-tracker': 'orion',
  'meteor-shower-calendar': 'orion',
  'satellite-tracker': 'orion',
};

export function appScreen(lang: string, slug: string) {
  if (slug === 'aurora-forecast') {
    // Only Aurora still uses captioned artwork. Keep a named copy so slot 5
    // can become the Orion flight in the next Google Play sync.
    return { src: `/images/app-4/${lang}/aurora-poster.webp`, width: 1080, height: 1920 };
  }
  const scene = scenes[slug];
  if (!scene) throw new Error(`Missing app screenshot mapping for ${slug}`);
  return { src: `/images/app-4/${lang}/${scene}.webp`, width: 660, height: 1434 };
}
