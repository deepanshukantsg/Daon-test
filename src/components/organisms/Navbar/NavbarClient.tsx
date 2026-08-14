'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import ImageElement from '@/components/atoms/ImageElement';
import { NavigationData } from '@/components/utils/componentTypes';
import NavItem from './NavItem';

interface NavbarClientProps {
  navigation: NavigationData | null;
}

const NavbarClient = ({ navigation }: NavbarClientProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => setIsAtTop(window.scrollY <= 4);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const items = navigation?.items ?? [];
  const showSearch = navigation?.showSearch ?? true;
  const ctaLabel = navigation?.ctaLabel ?? 'Book a demo';
  const ctaHref = navigation?.ctaHref ?? '#';

  return (
    <>
      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            key='nav-backdrop'
            className='fixed inset-0 bg-black/50 z-40'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onMouseEnter={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 left-0 z-50 w-full transition-colors duration-300 ${
          isAtTop ? 'bg-black' : 'bg-transparent'
        }`}
      >
        <div className='flex h-[90px] items-center justify-between px-8'>
          <a href='/' className='flex shrink-0 items-center gap-2'>
            {navigation?.logo ? (
              <Image
                src={navigation.logo}
                alt={navigation.logoAlt || 'Logo'}
                width={120}
                height={32}
                priority
              />
            ) : (
              <ImageElement imgSrc='/logo-black.jpeg' imgAlt='Daon' width={64} height={64} />
            )}
          </a>

          <nav className='hidden h-full items-center gap-8 md:flex'>
            {items.map((item, index) => (
              <NavItem
                // eslint-disable-next-line no-underscore-dangle
                key={item._key}
                item={item}
                isOpen={openIndex === index}
                onOpen={() => setOpenIndex(index)}
                onClose={() => setOpenIndex(current => (current === index ? null : current))}
              />
            ))}
          </nav>

          <div className='flex shrink-0 items-center gap-4'>
            {showSearch && (
              <button type='button' aria-label='Search' className='text-white'>
                <svg
                  width='18'
                  height='18'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                >
                  <circle cx='11' cy='11' r='7' />
                  <line x1='21' y1='21' x2='16.65' y2='16.65' />
                </svg>
              </button>
            )}
            <a
              href={ctaHref}
              className='rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition-colors hover:bg-gray'
            >
              {ctaLabel}
            </a>
          </div>
        </div>
      </header>
    </>
  );
};

export default NavbarClient;
