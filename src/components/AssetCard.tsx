import React from 'react';
import { Card } from '@/lib/types';
import { useUser } from '@/lib/UserContext';
import { formatPrice } from '@/lib/utils';

interface AssetCardProps {
  card: Card;
  onCardClick: (card: Card) => void;
}

export const AssetCard: React.FC<AssetCardProps> = ({ 
  card,
  onCardClick
}) => {
  const { user } = useUser();

  // See if the user.cards array contains the card
  const userCard = user?.cards.find((userCard) => userCard.card_id === card.card_id);
  const level = userCard ? userCard.card_level : 0;

  const handleClick = () => {
    onCardClick(card);
  };

  const pictureUrl = 'football_player_1.png'
  
  const isOwned = level > 0;
  
  return (
    <div 
      className={`flex flex-col items-center justify-center rounded-lg px-2 py-2 cursor-pointer transition-colors ${
        isOwned 
          ? 'secondary-button hover:bg-[#1a3380]' 
          : 'border border-dashed border-gray-400 hover:border-white bg-[#0c1a44] hover:bg-[#0f225a]'
      }`}
      onClick={handleClick}
    >
      {/* Level badge */}
      <div className='text-sm'>
        {isOwned ? (
          `LVL ${level}`
        ) : (
          <span className="px-2 py-0.5 bg-blue-600 text-xs rounded-full">NEW</span>
        )}
      </div>
      
      {/* Image and name */}
      <div className='grow'>
        <div className='flex flex-col items-center justify-center'>
          <img 
            src={pictureUrl} 
            alt='Asset Picture' 
            className={`h-15 transition-all ${!isOwned && 'opacity-80 grayscale-[30%]'}`}
          />
          <p className='font-bold font-sm'>{card.card_name}</p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-[0.6px] w-24 my-1 bg-gradient-to-r from-transparent via-gray-500 to-transparent flex-shrink-0"></div>
  
      {/* Cost/Profit */}
      <div className="flex flex-row justify-between items-end w-full">
        <div className='flex flex-col'>
          <div className="text-[8px] matted-font">
            <p>{isOwned ? '$/h' : 'Potential $/h'}</p>
          </div>
          <div className="flex flex-row items-center">
            <img src="coin.png" alt="Coin Icon" className="w-3 h-3 mr-0.5" />
            {isOwned && level < card.levels.length ? (
              <div className="flex items-center">
                <p className='m-0 text-md'>
                  {formatPrice(card.levels[level-1]?.level_passive_income || 0)}
                </p>
                <span className="text-green-400 ml-1 text-xs">
                  +{formatPrice((card.levels[level]?.level_passive_income || 0) - (card.levels[level-1]?.level_passive_income || 0))}
                </span>
              </div>
            ) : (
              <p className='m-0 text-md'>
                {isOwned 
                  ? formatPrice(card.levels[level-1]?.level_passive_income || 0)
                  : formatPrice(card.levels[0]?.level_passive_income || 0)
                }
              </p>
            )}
          </div>
        </div>
        <div className='flex flex-col items-end'>
          <div className="text-[8px] matted-font">
            <p>{isOwned ? 'Upgrade' : 'Buy price'}</p>
          </div>
          <div className='flex flex-row items-center'>
            <img src="coin.png" alt="Coin Icon" className="w-3 h-3 mr-0.5" />
            {level < card.levels.length ? (
              <p className={`m-0 text-md ${!isOwned && 'text-green-400'}`}>
                {formatPrice(card.levels[level]?.level_cost || 0)}
              </p>
            ) : (
              <p className="m-0 text-md text-xs">MAX</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};