import React from 'react';
import LinkElement from '@/components/atoms/LinkElement';

interface PageProps {
  href: string;
  name: string;
}

interface NavbarLinksProps {
  pages: PageProps[];
}

const NavbarLinks = ({ pages }: NavbarLinksProps) => {
  return (
    <ul className="flex justify-between items-center p-4 gap-4">
      {pages.map((pageLink) => {
        return (
          <li key={pageLink.href}>
            <LinkElement href={pageLink.href}>{pageLink.name}</LinkElement>
          </li>
        );
      })}
    </ul>
  );
};

export default NavbarLinks;
