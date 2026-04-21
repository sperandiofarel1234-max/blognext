// app/page.tsx
import Link from 'next/link';
import { getAllArticles } from '@/lib/articles';
import Image from 'next/image';

export default async function Home() {
  const articles = getAllArticles();

  return (
    <>
      <main className="min-h-screen bg-zinc-950 text-zinc-100">
        {/* Header */}
        <header className="border-b border-zinc-800 bg-zinc-900">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
            <h1 className="text-4xl font-bold tracking-tight">Meu Blog</h1>
            <p className="text-zinc-400">Artigos sobre Next.js, desenvolvimento e mais</p>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-3xl font-semibold mb-8">Todos os artigos</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/artigos/${article.slug}`}
                className="group bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-zinc-700 transition-all duration-300"
              >
                {article.image && (
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={600}
                    height={340}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="p-6">
                  <p className="text-emerald-400 text-sm mb-2">
                    {new Date(article.publishedAt).toLocaleDateString('pt-BR')}
                  </p>
                  <h3 className="text-xl font-semibold line-clamp-2 mb-3 group-hover:text-emerald-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-zinc-400 line-clamp-3 text-sm">{article.excerpt}</p>
                  <p className="mt-6 text-xs text-zinc-500">Por {article.author}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}