import { groq } from 'next-sanity';

export const navigationQuery = groq`
  *[_type == "navigation"][0]{
    title,
    logoAlt,
    "logo": logo.asset->url,
    showSearch,
    ctaLabel,
    ctaHref,
    items[]{
      _key,
      title,
      href,
      openInNewTab,
      children[]{
        _key,
        title,
        href,
        description,
        groupLabel,
        openInNewTab
      }
    }
  }
`;
