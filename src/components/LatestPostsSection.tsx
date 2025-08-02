import BlogPost from './BlogPost';

const blogPosts = [
  {
    date: "December 8, 2021",
    title: "Ideation: Finding a good business idea",
    categories: "SIDE-HUSTLE STARTUP SAAS IDEATION",
    excerpt: "What makes for a good business idea? How can you find one? We all know how frustrating it is to start working on an idea to later find that... in fact... that idea wasn't that great after all.",
    slug: "/blog/ideation-finding-good-business-idea"
  },
  {
    date: "November 15, 2021",
    title: "The MVP Mindset: Building What Matters",
    categories: "STARTUP MVP PRODUCT-DEVELOPMENT",
    excerpt: "Understanding the core principles of Minimum Viable Product development. How to focus on essential features and avoid feature creep that can kill your startup before it even launches.",
    slug: "/blog/mvp-mindset-building-what-matters"
  },
  {
    date: "October 22, 2021",
    title: "Launch Strategy: From Zero to First Users",
    categories: "LAUNCH GROWTH MARKETING",
    excerpt: "A comprehensive guide to launching your product and acquiring your first 100 users. Real strategies that work, not just theoretical advice from people who haven't actually built anything.",
    slug: "/blog/launch-strategy-zero-to-first-users"
  },
  {
    date: "September 30, 2021",
    title: "Revenue Models: Beyond the Subscription",
    categories: "BUSINESS-MODEL REVENUE MONETIZATION",
    excerpt: "Exploring different revenue models for SaaS and online products. Why subscription isn't always the best choice and how to choose the right model for your specific product and market.",
    slug: "/blog/revenue-models-beyond-subscription"
  }
];

export default function LatestPostsSection() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Latest Posts</h2>
        
        <div className="space-y-8">
          {blogPosts.map((post, index) => (
            <BlogPost
              key={index}
              date={post.date}
              title={post.title}
              categories={post.categories}
              excerpt={post.excerpt}
              slug={post.slug}
            />
          ))}
        </div>
      </div>
    </section>
  );
} 