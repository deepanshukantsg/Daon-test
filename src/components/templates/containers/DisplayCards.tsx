import React, { ReactNode } from 'react';

interface DisplayCardsProps {
  children: ReactNode;
}

const DisplayCards: React.FC<DisplayCardsProps> = ({
  children,
}: DisplayCardsProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 bg-gray p-6">
      {children}
    </div>
  );
};

export default DisplayCards;
