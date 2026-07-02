import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { getBlogPosts } from "@/lib/content";

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Legal insights and updates from MySG Lawyer. Stay informed on Singapore probate, employment law, litigation, family law, criminal defence, and workplace safety & health.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Legal Insights
          </h1>
          <p className="text-lg text-navy-600 max-w-2xl mx-auto">
            Stay informed with the latest legal news, analysis, and practical
            guidance from our team of experienced lawyers.
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-center text-navy-500">
            No blog posts yet. Check back soon!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
              >
                {post.coverImage && (
                  <div className="aspect-video bg-navy-100 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-block rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-800">
                      {post.category}
                    </span>
                    <time
                      dateTime={post.date}
                      className="text-sm text-navy-400"
                    >
                      {new Date(post.date).toLocaleDateString("en-SG", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-navy-900 group-hover:text-gold-700 transition-colors mb-2">
                    {post.title}
                  </h2>
                  <p className="text-navy-600 text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
