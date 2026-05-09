import React, { useState } from 'react';
import { AssetCard } from './AssetCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser } from '@/lib/UserContext';
import { Card } from '@/lib/types';
import { AssetDetailModal } from './AssetDetailModal';

export const ClubAssets: React.FC = () => {
  const { user, cards } = useUser();
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Group cards by type for tab organization
  const cardsByType = React.useMemo(() => {
    const grouped: Record<string, typeof cards> = {
      forward: [],
      midfielder: [],
      defender: [],
      goalkeeper: []
    };
    
    cards.forEach(card => {
      if (grouped[card.card_type]) {
        grouped[card.card_type].push(card);
      }
    });
    
    return grouped;
  }, [cards]);

  // Get tab label based on card type
  const getTabLabel = (type: string): string => {
    switch (type) {
      case 'forward': return 'Forwards';
      case 'midfielder': return 'Midfielders';
      case 'defender': return 'Defenders';
      case 'goalkeeper': return 'Goalkeepers';
      default: return type.charAt(0).toUpperCase() + type.slice(1);
    }
  };

  const handleCardClick = (card: Card) => {
    setSelectedCard(card);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="football-div flex flex-col items-center w-screen rounded-t-4xl pt-6 pb-20 h-full">
      <div className="flex items-center space-x-2 text-lg font-bold">
        <img src="coin.png" alt="Coin Icon" className="w-6 h-6" />
        <span>{user?.coin_balance.toLocaleString() || 0}</span>
      </div>
     
      {/* Tabs */}
      <div className="py-4 w-full">
        <Tabs defaultValue="forward" className="rounded-md justify-center">
          <div className="mx-4">
            <TabsList className="w-full">
              {Object.keys(cardsByType).map(type => (
                <TabsTrigger
                  key={type}
                  value={type}>
                  {getTabLabel(type)}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Content panels */}
          {Object.entries(cardsByType).map(([type, typeCards]) => (
            <TabsContent key={type} value={type} className="text-white">
              <div className='grid grid-cols-3 gap-2 mt-1 w-full px-4'>
                {typeCards.map(card => (
                  <AssetCard
                    card={card}
                    onCardClick={handleCardClick}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Detail Modal */}
      {selectedCard && (
        <AssetDetailModal
          isOpen={isModalOpen}
          onClose={closeModal}
          card={selectedCard}
        />
      )}
    </div>
  );
};