import BlogListClient from '@/components/organisms/Blog/BlogListClient';
import { getAllCategories, getAllPosts } from '@/lib/sanity/posts';

export const metadata = {
  title: 'Blog',
  description: 'Insights on identity verification, fraud prevention, and biometrics.',
};

const BlogIndexPage = async () => {
  const [posts, categories] = await Promise.all([getAllPosts(), getAllCategories()]);

  return (
    <div className='mx-auto max-w-6xl px-6 pb-24 pt-32 md:pt-40'>
      <h1 className='text-h1 text-black'>Blog</h1>
      <p className='mt-2 max-w-xl text-black/60'>
        Insights on identity verification, fraud prevention, and biometrics.
      </p>

      <div className='mt-10'>
        <BlogListClient posts={posts} categories={categories} />
      </div>
    </div>
  );
};

export default BlogIndexPage;
