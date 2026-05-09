import React from 'react';

interface ClubProps {
  name: string;
  jobDescription: string;
}

export const Club: React.FC<ClubProps> = ({ name, jobDescription }) => {
  return (
    <div className="flex items-center gap-[1rem]">
      <div className="flex, flex-col">
        <p className="m-0 text-xl">{name}</p>
        <p className="m-0 text-sm matted-font">{jobDescription}</p>
      </div>
    </div>
  );
};