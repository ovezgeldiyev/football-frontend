import React from 'react';
import { Modal } from './ui/modal';

export interface KeyInfoModalProps {
  /** Controls whether the modal is shown */
  open: boolean;
  /** Callback to close the modal */
  onClose: () => void;
}

/**
 * A bottom-sheet modal that shows how to unlock new leagues and earn coins.
 */

export const KeyInfoModal: React.FC<KeyInfoModalProps> = ({ open, onClose }) => {
  return (
    <Modal isOpen={open} onClose={onClose}>
      <div className="flex flex-col items-center p-2 relative">
      {/* Close button */}
        <button
          className="absolute top-0 right-0 p-2 text-white hover:text-gray-300 text-xl"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-lg font-semibold text-white mb-2">
          Unlock New Leagues
        </h2>
        <p className="text-sm text-gray-300 mb-4">
          Keys are your ticket to expanding your football empire!
        </p>
        <div className="bg-gray-700 rounded-xl p-4 mb-4 flex items-center justify-center">
          <img src="Key.png" alt="Key" className="w-5 h-5 mr-2" />
          <span className="text-white font-medium">1 Key</span>
          <span className="text-gray-400 mx-2">|</span>
          <span className="text-white font-medium">Unlock a new league</span>
        </div>
        <div className="flex flex-col items-center mb-4">
          <img src="coin.png" alt="Coin" className="w-12 h-12 mb-2" />
          <h3 className="text-white font-semibold mb-1">
            Earn More Coins
          </h3>
          <p className="text-sm text-gray-300">
            More leagues = More matches to bet on = More Football Coins to earn!
          </p>
        </div>
        <div className="flex items-center justify-center text-sm text-gray-400">
          <span className="mr-1">ℹ️ Invite 1 friend =</span>
          <img src="Key.png" alt="Key" className="w-4 h-4 mx-1" />
          <span>1 Key</span>
        </div>
      </div>
    </Modal>
  );
};