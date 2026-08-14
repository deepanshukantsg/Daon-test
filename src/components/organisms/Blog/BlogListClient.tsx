'use client';

import { useEffect, useMemo, useState } from 'react';
import { CategoryData, PostSummary } from '@/components/utils/componentTypes';
import BlogCard from './BlogCard';

interface BlogListClientProps {
  posts: PostSummary[];
  categories: CategoryData[];
}

const PER_PAGE_OPTIONS = [6, 9, 12];

const BlogListClient = ({ posts, categories }: BlogListClientProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [perPage, setPerPage] = useState(PER_PAGE_OPTIONS[0]);
  const [page, setPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return posts.filter(post => {
      const inSelectedCategory = post.categories?.some(
        category => category.slug === selectedCategory,
      );
      const matchesCategory = !selectedCategory || inSelectedCategory;

      const matchesTitle = post.title.toLowerCase().includes(term);
      const matchesExcerpt = post.excerpt?.toLowerCase().includes(term);
      const matchesSearch = !term || matchesTitle || matchesExcerpt;

      return matchesCategory && matchesSearch;
    });
  }, [posts, searchTerm, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / perPage));
  const paginatedPosts = filteredPosts.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    setPage(1);
  }, [searchTerm, selectedCategory, perPage]);

  useEffect(() => {
    setPage(current => Math.min(current, totalPages));
  }, [totalPages]);

  return (
    <div>
      <div className='flex flex-col gap-4 border-b border-black/10 pb-6 md:flex-row md:items-center md:justify-between'>
        <input
          type='search'
          value={searchTerm}
          onChange={event => setSearchTerm(event.target.value)}
          placeholder='Search articles…'
          className='w-full rounded-full border border-black/10 px-5 py-2.5 text-sm outline-none focus:border-black/30 md:max-w-sm'
        />

        <div className='flex flex-wrap items-center gap-2'>
          <button
            type='button'
            onClick={() => setSelectedCategory(null)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              selectedCategory === null
                ? 'bg-black text-white'
                : 'bg-gray text-black/70 hover:text-black'
            }`}
          >
            All
          </button>
          {categories.map(category => (
            <button
              // eslint-disable-next-line no-underscore-dangle
              key={category._id}
              type='button'
              onClick={() => setSelectedCategory(category.slug)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                selectedCategory === category.slug
                  ? 'bg-black text-white'
                  : 'bg-gray text-black/70 hover:text-black'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </div>

      <div className='flex items-center justify-between py-6'>
        <p className='text-sm text-black/60'>
          {filteredPosts.length} article{filteredPosts.length === 1 ? '' : 's'}
        </p>

        <label htmlFor='per-page' className='flex items-center gap-2 text-sm text-black/60'>
          Per page
          <select
            id='per-page'
            value={perPage}
            onChange={event => setPerPage(Number(event.target.value))}
            className='rounded-md border border-black/10 px-2 py-1 text-sm outline-none'
          >
            {PER_PAGE_OPTIONS.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      {paginatedPosts.length === 0 ? (
        <p className='py-16 text-center text-black/50'>No articles match your search.</p>
      ) : (
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {paginatedPosts.map(post => (
            // eslint-disable-next-line no-underscore-dangle
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className='mt-10 flex items-center justify-center gap-2'>
          <button
            type='button'
            onClick={() => setPage(current => Math.max(1, current - 1))}
            disabled={page === 1}
            className='rounded-full px-4 py-2 text-sm text-black/70 disabled:opacity-30'
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(pageNumber => (
            <button
              key={pageNumber}
              type='button'
              onClick={() => setPage(pageNumber)}
              className={`h-9 w-9 rounded-full text-sm transition-colors ${
                pageNumber === page ? 'bg-black text-white' : 'text-black/70 hover:bg-gray'
              }`}
            >
              {pageNumber}
            </button>
          ))}

          <button
            type='button'
            onClick={() => setPage(current => Math.min(totalPages, current + 1))}
            disabled={page === totalPages}
            className='rounded-full px-4 py-2 text-sm text-black/70 disabled:opacity-30'
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogListClient;
