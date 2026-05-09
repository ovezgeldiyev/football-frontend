import React from 'react';
import { useUser } from '@/lib/UserContext';


export const Level: React.FC = () => {
  // Get all data from context
  const { user } = useUser();
  const name = user?.points && user.points > 1000 ? "Pro" : "Rookie"; // get name from user context
  const got = user?.points || 0; // get got from user context
  const total = user?.points ? Math.ceil(user.points * 1.5) : 100; // get total from user context

  return (
    <div>
    <div className='flex w-[40vw] justify-between mb-2'>
        <span className='matted-font' >{name}</span>
        <span>{got}/{total}</span>
      </div>
    <div className='rounded-full' style={{ position: 'relative', height: '10px', background: '#0B1A38', overflow: 'hidden' }}>
      <div
        className='rounded-full'
        style={{
        width: `${(got / total) * 100}%`,
        height: '100%',
        background: 'linear-gradient(to right, #0038FF, #436DFF)',
        position: 'absolute',
        top: 0,
        left: 0,
        }}
      />
      <div
        className='rounded-full'
        style={{
        width: `${(got / total) * 100}%`,
        height: '100%',
        background: 'repeating-linear-gradient(-45deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.3) 10px, rgba(255, 255, 255, 0.1) 10px, rgba(255, 255, 255, 0.1) 20px)',
        position: 'absolute',
        top: 0,
        left: 0,
        }}
      />
    </div>
    </div>
  );
};