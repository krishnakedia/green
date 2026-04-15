import { Container } from '@/components/ui/container';
import { AnimatedSection } from '@/components/ui/animated-section';
import { Blog } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';

async function getBlogs(): Promise<Blog[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/blogs`, { cache: 'no-store' });
    return await res.json();
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }
}

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <div className="min-h-screen pt-20">
      <div className="bg-gradient-to-r from-emerald-800 to-green-700 py-20">
        <Container>
          <AnimatedSection className="text-center">
            <span className="inline-block bg-white/10 text-emerald-300 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Our Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Spice Up Your Knowledge
            </h1>
            <p className="text-emerald-100/80 text-lg max-w-2xl mx-auto">
              Discover tips, recipes, health benefits, and stories from the Indian spice trade.
            </p>
          </AnimatedSection>
        </Container>
      </div>

      <section className="py-20">
        <Container>
          {blogs.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No blog posts available yet.</p>
              <Link href="/" className="text-emerald-600 hover:underline mt-4 inline-block">
                Back to Home
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog, i) => (
                <AnimatedSection key={blog.id} delay={i * 0.1}>
                  <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
                    <Link href={`/blog/${blog.slug}`} className="block flex-1">
                      <div className="relative aspect-video overflow-hidden">
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      </div>
                      
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(blog.created_at).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {blog.author}
                          </span>
                        </div>

                        <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
                          {blog.title}
                        </h2>

                        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">
                          {blog.excerpt}
                        </p>

                        {blog.tags && blog.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {blog.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full text-xs"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        <span className="inline-flex items-center gap-1 text-emerald-600 font-medium text-sm group-hover:gap-2 transition-all">
                          Read More <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </article>
                </AnimatedSection>
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
