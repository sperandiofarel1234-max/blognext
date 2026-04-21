// lib/articles.ts
import slugify from 'slugify';

export interface Article {
  id: string;
  title: string;
  slug: string;
  author: string;
  publishedAt: string; // ISO string
  excerpt: string;
  content: string;     // pode ser HTML ou texto com <p>
  image?: string;
}

const rawArticles: Omit<Article, 'slug'>[] = [
  {
    id: '1',
    title: 'Next.js 15: O que mudou no App Router?',
    author: 'Steven Farel',
    publishedAt: '2026-04-10',
    excerpt: 'Descubra as novidades do App Router no Next.js 15 e como usar Server Components de forma ainda mais poderosa.',
    content: `
      <p>O Next.js 15 trouxe melhorias incríveis no App Router, incluindo Server Components por padrão, partial prerendering e muito mais.</p>
      <p>Neste artigo vamos explorar generateStaticParams, generateMetadata e como criar rotas dinâmicas perfeitas para SEO.</p>
      <h2>Principais novidades</h2>
      <p>...</p>
    `,
    image: 'https://picsum.photos/id/1015/1200/630',
  },
  {
    id: '2',
    title: 'SEO Dinâmico com generateMetadata no Next.js',
    author: 'Steven Farel',
    publishedAt: '2026-04-12',
    excerpt: 'Aprenda a criar metadados únicos para cada artigo usando generateMetadata e boostar seu ranqueamento no Google.',
    content: `
      <p>Metadados dinâmicos são essenciais para SEO. Com generateMetadata você pode definir title, description e open graph por página.</p>
      <p>Exemplo prático com dados vindos de um arquivo local ou API.</p>
    `,
    image: 'https://picsum.photos/id/201/1200/630',
  },
  {
    id: '3',
    title: 'Como fazer SSG com dados dinâmicos no App Router',
    author: 'Steven Farel',
    publishedAt: '2026-04-15',
    excerpt: 'generateStaticParams + Server Components = blog ultra-rápido e otimizado.',
    content: `
      <p>Aprenda a usar generateStaticParams para gerar todas as páginas em build time.</p>
    `,
    image: 'https://picsum.photos/id/301/1200/630',
  },
];

export const getAllArticles = (): Article[] => {
  return rawArticles.map((article) => ({
    ...article,
    slug: slugify(article.title, { lower: true, strict: true, locale: 'pt' }),
  }));
};

export const getArticleBySlug = (slug: string): Article | undefined => {
  return getAllArticles().find((article) => article.slug === slug);
};