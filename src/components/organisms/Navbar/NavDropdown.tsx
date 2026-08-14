'use client';

import { useState } from 'react';
import { NavChildItemData } from '@/components/utils/componentTypes';

interface NavDropdownProps {
  items: NavChildItemData[];
}

const isLabel = (label?: string): label is string => Boolean(label);

const NavDropdown = ({ items }: NavDropdownProps) => {
  const groups = Array.from(new Set(items.map(child => child.groupLabel).filter(isLabel)));
  const isGrouped = groups.length > 0;
  const [activeGroup, setActiveGroup] = useState(groups[0]);

  const visibleItems = isGrouped ? items.filter(child => child.groupLabel === activeGroup) : items;

  return (
    <div className='flex overflow-hidden rounded-xl bg-white shadow-2xl'>
      {isGrouped && (
        <ul className='w-48 border-r border-black/10 bg-gray py-4'>
          {groups.map(group => {
            const activeClasses = 'bg-white font-medium text-black';
            const inactiveClasses = 'text-black/60 hover:text-black';

            return (
              <li key={group}>
                <button
                  type='button'
                  onMouseEnter={() => setActiveGroup(group)}
                  className={`w-full px-5 py-2.5 text-left text-sm transition-colors ${
                    activeGroup === group ? activeClasses : inactiveClasses
                  }`}
                >
                  {group}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <ul className='min-w-[320px] py-4'>
        {visibleItems.map(child => (
          // eslint-disable-next-line no-underscore-dangle
          <li key={child._key}>
            <a
              href={child.href}
              target={child.openInNewTab ? '_blank' : undefined}
              rel={child.openInNewTab ? 'noopener noreferrer' : undefined}
              className='block px-6 py-3 transition-colors hover:bg-gray'
            >
              <span className='block text-sm font-medium text-black'>{child.title}</span>
              {child.description && (
                <span className='mt-0.5 block text-xs text-black/50'>{child.description}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavDropdown;
