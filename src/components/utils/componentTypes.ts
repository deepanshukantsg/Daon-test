import { PortableTextBlock } from '@portabletext/types';

interface ImageElementRequiredProps {
  imgSrc: string;
  imgAlt: string;
}

interface ImageElementOptionalProps {
  width?: number;
  height?: number;
  avatar?: boolean;
}

interface PageInfoRequiredProps {
  pageName: string;
  pageDescription: string;
}

interface PageInfoOptionalProps {
  extraText?: string;
}

export interface ImageElementProps extends ImageElementRequiredProps, ImageElementOptionalProps {}
export interface PageInfoProps extends PageInfoRequiredProps, PageInfoOptionalProps {}

export interface NavChildItemData {
  _key: string;
  title: string;
  href: string;
  description?: string;
  groupLabel?: string;
  openInNewTab?: boolean;
}

export interface NavItemData {
  _key: string;
  title: string;
  href?: string;
  openInNewTab?: boolean;
  children?: NavChildItemData[];
}

export interface NavigationData {
  title: string;
  logo?: string;
  logoAlt?: string;
  showSearch?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  items?: NavItemData[];
}

export interface AuthorData {
  name: string;
  slug: string;
  avatar?: string;
  role?: string;
  bio?: string;
}

export interface CategoryData {
  _id: string;
  title: string;
  slug: string;
}

export interface PostImageBlock {
  _type: 'image';
  _key: string;
  url: string;
  alt?: string;
  caption?: string;
}

export interface PostVideoEmbedBlock {
  _type: 'videoEmbed';
  _key: string;
  url: string;
  caption?: string;
}

export interface PostSummary {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt: string;
  mainImage?: string;
  author: AuthorData;
  categories?: CategoryData[];
}

export interface PostDetail extends PostSummary {
  // Portable Text blocks, plus the custom image/videoEmbed block types
  // registered in the blog's blockContent schema.
  body?: (PostImageBlock | PostVideoEmbedBlock | PortableTextBlock)[];
}
