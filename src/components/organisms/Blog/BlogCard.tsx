import Image from 'next/image';
import Link from 'next/link';
import { PostSummary } from '@/components/utils/componentTypes';

interface BlogCardProps {
  post: PostSummary;
}

const formatDate = (isoDate: string) => {
  const formatter = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return formatter.format(new Date(isoDate));
};

const BlogCard = ({ post }: BlogCardProps) => {
  const primaryCategory = post.categories?.[0];

  return (
    <Link
      href={`/blog/${post.slug}`}
      className='group flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white transition-shadow hover:shadow-lg'
    >
      <div className='relative aspect-[16/9] w-full overflow-hidden bg-gray'>
        {post.mainImage ? (
          <Image
            src={post.mainImage}
            alt={post.title}
            fill
            sizes='(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
            className='object-cover transition-transform duration-300 group-hover:scale-105'
          />
        ) : (
          <div className='flex h-full w-full items-center justify-center bg-gradient-to-br from-blue to-mustard text-4xl font-semibold text-white'>
            {post.title.charAt(0)}
          </div>
        )}
      </div>

      <div className='flex flex-1 flex-col gap-3 p-5'>
        {primaryCategory && (
          <span className='w-fit rounded-full bg-gray px-3 py-1 text-xs font-medium text-black/70'>
            {primaryCategory.title}
          </span>
        )}

        <h3 className='text-lg font-semibold leading-snug text-black'>{post.title}</h3>

        {post.excerpt && <p className='line-clamp-3 text-sm text-black/60'>{post.excerpt}</p>}

        <div className='mt-auto flex items-center gap-3 pt-2'>
          {post.author.avatar ? (
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              width={28}
              height={28}
              className='rounded-full object-cover'
            />
          ) : (
            <div className='flex h-7 w-7 items-center justify-center rounded-full bg-gray text-xs font-medium text-black/70'>
              {post.author.name.charAt(0)}
            </div>
          )}

          <div className='text-xs text-black/60'>
            <p className='font-medium text-black/80'>{post.author.name}</p>
            <p>{formatDate(post.publishedAt)}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
