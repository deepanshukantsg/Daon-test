import React, { ReactNode } from 'react';

type DisplayCardsChildren = { children: ReactNode };

const DisplayCards: React.FC<DisplayCardsChildren> = ({
  children,
}: DisplayCardsChildren) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 bg-gray p-6">
      {children}
    </div>
  );
};

export default DisplayCards;
