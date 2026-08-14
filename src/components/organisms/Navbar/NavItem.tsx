'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { NavItemData } from '@/components/utils/componentTypes';
import NavDropdown from './NavDropdown';

interface NavItemProps {
  item: NavItemData;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const NavItem = ({ item, isOpen, onOpen, onClose }: NavItemProps) => {
  const hasChildren = !!item.children?.length;

  return (
    <div
      className='relative flex h-full items-center'
      onMouseEnter={hasChildren ? onOpen : undefined}
      onMouseLeave={hasChildren ? onClose : undefined}
    >
      <a
        href={item.href || '#'}
        target={item.openInNewTab ? '_blank' : undefined}
        rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
        className='whitespace-nowrap text-sm text-white/90 transition-colors hover:text-white'
      >
        {item.title}
      </a>

      <AnimatePresence>
        {hasChildren && isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className='absolute left-0 top-full z-50 pt-3'
          >
            <NavDropdown items={item.children ?? []} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavItem;
