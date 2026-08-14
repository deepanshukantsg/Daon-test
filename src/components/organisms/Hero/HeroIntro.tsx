'use client';

import { motion } from 'framer-motion';

interface HeroIntroProps {
  visible: boolean;
}

const bounceSpring = { type: 'spring' as const, stiffness: 140, damping: 12 };

const HeroIntro = ({ visible }: HeroIntroProps) => {
  return (
    <motion.div
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        transition: { type: 'spring', stiffness: 120, damping: 16 },
      }}
      className='absolute inset-0 flex flex-col justify-center px-8 md:px-16'
    >
      <motion.h1
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0, transition: { ...bounceSpring, delay: 0.3 } }}
        className='max-w-2xl text-[40px] leading-tight text-white md:text-[56px]'
      >
        Empowering organizations
        <br />
        to secure the future
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0, transition: { ...bounceSpring, delay: 0.6 } }}
        className='mt-16 self-end text-[40px] leading-tight text-white md:mt-24 md:text-[56px]'
      >
        of identity.
      </motion.p>
    </motion.div>
  );
};

export default HeroIntro;
