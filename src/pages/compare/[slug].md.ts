import { buildCompareMarkdown, compareGuides } from '../../data/compareGuides';

export function getStaticPaths() {
  return compareGuides.map((guide) => ({
    params: { slug: guide.slug },
    props: { guide },
  }));
}

export function GET({ props }: { props: { guide: (typeof compareGuides)[number] } }) {
  return new Response(buildCompareMarkdown(props.guide), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
