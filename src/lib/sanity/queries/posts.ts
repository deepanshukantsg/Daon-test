import { groq } from 'next-sanity';

export const allCategoriesQuery = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current
  }
`;

export const allPostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    "mainImage": mainImage.asset->url,
    "author": author->{
      name,
      "slug": slug.current,
      "avatar": avatar.asset->url,
      role
    },
    "categories": categories[]->{
      _id,
      title,
      "slug": slug.current
    }
  }
`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    excerpt,
    publishedAt,
    "mainImage": mainImage.asset->url,
    "author": author->{
      name,
      "slug": slug.current,
      "avatar": avatar.asset->url,
      role,
      bio
    },
    "categories": categories[]->{
      _id,
      title,
      "slug": slug.current
    },
    body[]{
      ...,
      _type == "image" => {
        ...,
        "url": asset->url
      }
    }
  }
`;
