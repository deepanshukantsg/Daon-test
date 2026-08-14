import Image from 'next/image';
import { PortableText, PortableTextComponents } from '@portabletext/react';
import { PostDetail } from '@/components/utils/componentTypes';

interface LinkMarkValue {
  href: string;
  openInNewTab?: boolean;
}

interface PostBodyProps {
  body: PostDetail['body'];
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className='mt-10 text-2xl font-semibold text-black'>{children}</h2>,
    h3: ({ children }) => <h3 className='mt-8 text-xl font-semibold text-black'>{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className='my-6 border-l-2 border-black/20 pl-5 italic text-black/70'>
        {children}
      </blockquote>
    ),
    normal: ({ children }) => <p className='mt-4 leading-relaxed text-black/80'>{children}</p>,
  },
  list: {
    bullet: ({ children }) => (
      <ul className='mt-4 list-disc space-y-2 pl-6 text-black/80'>{children}</ul>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const link = value as LinkMarkValue;

      return (
        <a
          href={link.href}
          target={link.openInNewTab ? '_blank' : undefined}
          rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
          className='underline decoration-black/30 underline-offset-2 hover:decoration-black'
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => (
      <figure className='my-8'>
        <div className='relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-gray'>
          <Image src={value.url} alt={value.alt || ''} fill className='object-cover' />
        </div>
        {value.caption && (
          <figcaption className='mt-2 text-center text-sm text-black/50'>
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
    videoEmbed: ({ value }) => (
      <figure className='my-8'>
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video src={value.url} controls className='w-full rounded-lg bg-black' />
        {value.caption && (
          <figcaption className='mt-2 text-center text-sm text-black/50'>
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
  },
};

const PostBody = ({ body }: PostBodyProps) => {
  if (!body) return null;

  return <PortableText value={body} components={components} />;
};

export default PostBody;
