import React from 'react';
import Index from '@/components/.';

/* interface props {
  name: string;
} */

function Home() {
  const meow = true;
  if (meow) return 'cat';

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <p>nextjs13-ts boilerplate</p>
      <Index />
    </main>
  );
}
export default Home;
