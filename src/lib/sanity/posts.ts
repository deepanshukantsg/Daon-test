import { CategoryData, PostDetail, PostSummary } from '@/components/utils/componentTypes';
import { client } from './client';
import { allCategoriesQuery, allPostsQuery, postBySlugQuery } from './queries/posts';

export async function getAllPosts(): Promise<PostSummary[]> {
  return client.fetch<PostSummary[]>(allPostsQuery);
}

export async function getAllCategories(): Promise<CategoryData[]> {
  return client.fetch<CategoryData[]>(allCategoriesQuery);
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  return client.fetch<PostDetail | null>(postBySlugQuery, { slug });
}
