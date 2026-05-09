import React, { useState } from 'react';
import { Modal } from './ui/modal';
import { api } from '@/lib/api';
import { useUser } from '@/lib/UserContext';
import { Card, User } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

interface AssetDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  card: Card;
}

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({ 
  isOpen, 
  onClose, 
  card,
}) => {
  const { user, setUser } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  

  const userCard = user?.cards.find((userCard) => userCard.card_id === card.card_id);
  const level = userCard ? userCard.card_level : 0;

  const handleBuy = async () => {
    try {
      setIsLoading(true);
      setErrorMessage(null);
      
      console.log('Buying card:', card.card_id);
      const response = await api.buyCard(card.card_id);
      console.log('Buy card response:', response);
      
      // Update user data with the updated balance from the response
      setUser((prevUser: User | null) => {
        if (prevUser) {
          console.log('Previous user:', prevUser);
          return {
            ...prevUser,
            coin_balance: response.new_balance,
            passive_income: response.new_passive_income,
            // Update the user's cards with the new level or add it if it's new
            cards: prevUser.cards.find(userCard => userCard.card_id === card.card_id)
              ? prevUser.cards.map(userCard => {
                if (userCard.card_id === card.card_id) {
                  return {
                    ...userCard,
                    card_level: level + 1
                  };
                }
                return userCard;
              })
              : [...prevUser.cards, {
                card_id: card.card_id,
                card_level: 1,
                purchase_date: 0,
              }]
          };
        }
        return prevUser;
      });
      
      // Show success feedback briefly before closing
      setIsLoading(false);
      
      // Close modal
      onClose();
    } catch (error) {
      console.error('Error buying card:', error);
      setErrorMessage('An error occurred while purchasing the card');
      setIsLoading(false);
    }
  };

  // Find the current and next level information
  const currentLevelData = card.levels.find(l => l.level_id === level) || card.levels[0];
  const nextLevelData = card.levels.find(l => l.level_id === level + 1);
  
  // Check if user has enough coins to upgrade
  const userCoins = user?.coin_balance || 0;
  const upgradeCost = nextLevelData?.level_cost || 0;
  const canAffordUpgrade = userCoins >= upgradeCost;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col items-center p-2 relative">
        {/* Close button in top right */}
        <button 
          onClick={() => {setErrorMessage(null); onClose();}}
          className="absolute top-0 right-0 p-2 text-white hover:text-gray-300 text-xl"
        >
          &times;
        </button>
        
        <h2 className="text-xl font-bold mb-2">{card.card_name}</h2>
        
        <div className="flex justify-center my-2">
          <img 
            src={'football_player_1.png'} 
            alt={card.card_name} 
            className="h-32 object-contain"
          />
        </div>
        
        <div className="w-full mt-4">
          {nextLevelData ? (
            <>
              {/* Different heading for buying vs upgrading */}
              <h3 className="text-lg font-semibold mb-3">
                {level === 0 ? "Buy this Card" : "Upgrade Available"}
              </h3>
              
              <div className="bg-[#0f1f4d] p-3 rounded-lg mb-4">
                {level === 0 ? (
                  /* First-time purchase view */
                  <>
                    <div className="flex justify-between items-center mb-3">
                      <div className="text-md font-medium">
                        {nextLevelData.level_name}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center">
                        <img src="coin.png" alt="Coin" className="w-4 h-4 mr-1" />
                        <span>+{formatPrice(nextLevelData.level_passive_income)}/hr</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Purchase price:</span>
                      <div className="flex items-center">
                        <img src="coin.png" alt="Coin" className="w-4 h-4 mr-1" />
                        <span>{formatPrice(nextLevelData.level_cost)}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Upgrade view */
                  <>
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-md font-medium">
                        {currentLevelData.level_name} → {nextLevelData.level_name}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center">
                        <img src="coin.png" alt="Coin" className="w-4 h-4 mr-1" />
                        <span>{formatPrice(currentLevelData.level_passive_income)}/hr → {formatPrice(nextLevelData.level_passive_income)}/hr</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Upgrade cost:</span>
                      <div className="flex items-center">
                        <img src="coin.png" alt="Coin" className="w-4 h-4 mr-1" />
                        <span>{formatPrice(nextLevelData.level_cost)}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
              
              <button
                onClick={handleBuy}
                disabled={!canAffordUpgrade || isLoading}
                className={`w-full font-bold py-2 px-4 rounded-lg transition-colors ${
                    canAffordUpgrade && !isLoading
                      ? 'bg-green-600 hover:bg-green-700 text-white cursor-pointer'
                      : 'bg-gray-500 cursor-not-allowed text-gray-300'
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : canAffordUpgrade ? (
                  level === 0 ? 
                    `Buy ${card.card_name}` : 
                    `Upgrade to ${nextLevelData.level_name}`
                ) : (
                  `Need ${formatPrice(upgradeCost - userCoins)} more coins`
                )}
              </button>
              
              {errorMessage && (
                <div className="mt-2 text-red-400 text-sm text-center">
                  {errorMessage}
                </div>
              )}
            </>
          ) : (
            <div className="text-center p-4 bg-[#0f1f4d] rounded-lg">
              <p>Maximum level reached!</p>
              <p className="text-sm mt-2">This {card.card_name} is fully upgraded.</p>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};