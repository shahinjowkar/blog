interface BlogPostProps {
  date: string;
  title: string;
  categories: string;
  excerpt: string;
  slug: string;
}

export default function BlogPost({ date, title, categories, excerpt, slug }: BlogPostProps) {
  return (
    <article className="border-b border-gray-800 pb-8">
      <div className="text-sm text-gray-400 mb-2">{date}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <div className="text-xs text-gray-500 uppercase tracking-wide mb-3">
        {categories}
      </div>
      <p className="text-gray-300 mb-4">{excerpt}</p>
      <a href={slug} className="text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center">
        Read more →
      </a>
    </article>
  );
} 