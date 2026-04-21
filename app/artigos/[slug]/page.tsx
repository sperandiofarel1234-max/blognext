// app/artigos/[slug]/page.tsx
import { getArticleBySlug, getAllArticles } from '@/lib/articles';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) return { title: 'Artigo não encontrado' };

  return {
    title: `${article.title} | Meu Blog`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: article.image ? [article.image] : [],
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 mb-8"
        >
          ← Voltar para todos os artigos
        </Link>

        {article.image && (
          <Image
            src={article.image}
            alt={article.title}
            width={1200}
            height={630}
            className="w-full rounded-3xl mb-10 object-cover"
          />
        )}

        <h1 className="text-5xl font-bold leading-tight mb-6">{article.title}</h1>

        <div className="flex items-center gap-4 text-zinc-400 mb-12">
          <span>Por {article.author}</span>
          <span className="w-1 h-1 bg-zinc-600 rounded-full"></span>
          <time>{new Date(article.publishedAt).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
        </div>

        <article
          className="prose prose-invert prose-zinc max-w-none text-lg leading-relaxed"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div className="mt-16 pt-8 border-t border-zinc-800 text-center">
          <Link href="/" className="text-emerald-400 hover:underline">
            ← Ver todos os artigos
          </Link>
        </div>
      </div>
    </main>
  );
}