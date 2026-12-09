import { buildMeteorShowers2027Markdown } from '../data/meteorShowers2027';

export function GET() {
  return new Response(buildMeteorShowers2027Markdown(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
