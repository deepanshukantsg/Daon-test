import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PostBody from '@/components/organisms/Blog/PostBody';
import { getPostBySlug } from '@/lib/sanity/posts';

interface BlogPostPageProps {
  params: { slug: string };
}

const formatDate = (isoDate: string) => {
  const formatter = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return formatter.format(new Date(isoDate));
};

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = await getPostBySlug(params.slug);

  return {
    title: post?.title ?? 'Blog',
    description: post?.excerpt,
  };
}

const BlogPostPage = async ({ params }: BlogPostPageProps) => {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className='mx-auto max-w-3xl px-6 pb-24 pt-32 md:pt-40'>
      <Link href='/blog' className='text-sm text-black/50 hover:text-black'>
        ← Back to blog
      </Link>

      <div className='mt-6 flex flex-wrap gap-2'>
        {post.categories?.map(category => (
          <span
            // eslint-disable-next-line no-underscore-dangle
            key={category._id}
            className='rounded-full bg-gray px-3 py-1 text-xs font-medium text-black/70'
          >
            {category.title}
          </span>
        ))}
      </div>

      <h1 className='mt-4 text-h1 text-black'>{post.title}</h1>

      <div className='mt-6 flex items-center gap-3 border-b border-black/10 pb-6'>
        {post.author.avatar ? (
          <Image
            src={post.author.avatar}
            alt={post.author.name}
            width={40}
            height={40}
            className='rounded-full object-cover'
          />
        ) : (
          <div className='flex h-10 w-10 items-center justify-center rounded-full bg-gray text-sm font-medium text-black/70'>
            {post.author.name.charAt(0)}
          </div>
        )}

        <div className='text-sm'>
          <p className='font-medium text-black'>{post.author.name}</p>
          <p className='text-black/50'>
            {post.author.role ? `${post.author.role} · ` : ''}
            {formatDate(post.publishedAt)}
          </p>
        </div>
      </div>

      {post.mainImage && (
        <div className='relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl bg-gray'>
          <Image src={post.mainImage} alt={post.title} fill priority className='object-cover' />
        </div>
      )}

      <div className='mt-4'>
        <PostBody body={post.body} />
      </div>

      {post.author.bio && (
        <div className='mt-16 flex items-start gap-4 rounded-xl bg-gray p-6'>
          {post.author.avatar ? (
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              width={48}
              height={48}
              className='rounded-full object-cover'
            />
          ) : (
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-white text-sm font-medium text-black/70'>
              {post.author.name.charAt(0)}
            </div>
          )}
          <div>
            <p className='font-medium text-black'>{post.author.name}</p>
            <p className='mt-1 text-sm text-black/60'>{post.author.bio}</p>
          </div>
        </div>
      )}
    </article>
  );
};

export default BlogPostPage;
