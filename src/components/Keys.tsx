import React from 'react';
import { useUser } from '@/lib/UserContext';


export interface KeysProps {
  /** Optional click handler to open info modal */
  onClick?: () => void;
}
export const Keys: React.FC<KeysProps> = ({ onClick }) => {
  // Get all data from context
  const { user } = useUser();
  const quantity = user?.keys_balance || 0;

  return (
    <div
      className="px-5 py-1 rounded-full flex items-center justify-center secondary-button cursor-pointer"
      onClick={onClick}
    >
        <img
            className="w-4 h-4 inline-block mr-2"
            src="Key.png"
        alt="Key Icon">

        </img>
      {quantity}
    </div>
  );
};