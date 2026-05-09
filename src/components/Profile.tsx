import React from 'react';

interface ProfileProps {
  pictureUrl: string;
  name: string;
  jobDescription: string;
}

export const Profile: React.FC<ProfileProps> = ({ pictureUrl, name, jobDescription }) => {
  return (
    <div className="flex items-center gap-[1rem]">
      <img className="w-[45px] h-[45px] rounded-full" src={pictureUrl} alt={`${name}'s profile`} />
      <div className="flex flex-col">
        <p className="m-0 text-xl">{name}</p>
        <p className="m-0 text-sm matted-font">{jobDescription}</p>
      </div>
    </div>
  );
};