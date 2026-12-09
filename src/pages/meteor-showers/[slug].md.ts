import { BIG_THREE_SHOWERS, buildBigThreeMarkdown } from '../../data/bigThreeShowers';

export function getStaticPaths() {
  return BIG_THREE_SHOWERS.map((shower) => ({
    params: { slug: shower.slug },
    props: { shower },
  }));
}

export function GET({ props }: { props: { shower: (typeof BIG_THREE_SHOWERS)[number] } }) {
  return new Response(buildBigThreeMarkdown(props.shower), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
