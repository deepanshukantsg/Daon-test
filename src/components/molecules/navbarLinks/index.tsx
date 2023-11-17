import React from 'react';
import LinkElement from '@/components/atoms/LinkElement';

const NavbarLinks = ({ pages }) => {
  return (
    <ul className="flex justify-between items-center p-4 gap-4 text-white">
      {pages.map((pageLink) => {
        return (
          <li key={pages.href}>
            <LinkElement href={pageLink.href}>{pageLink.name}</LinkElement>
          </li>
        );
      })}
    </ul>
  );
};

export default NavbarLinks;
