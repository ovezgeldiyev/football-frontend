import { FC } from 'react';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import type { Fixture } from '@/lib/types';

interface PlaceBetModalProps {
  fixture: Fixture;
  isOpen: boolean;
  onClose: () => void;
  /**
   * Called when the user wants to participate in betting
   */
  onParticipate: (fixture: Fixture) => void;
}

export const PlaceBetModal: FC<PlaceBetModalProps> = ({ fixture, isOpen, onClose, onParticipate }) => {
  const homeName = fixture.teams.home.name;
  const awayName = fixture.teams.away.name;
  const leagueInfo = `${fixture.league.name} - ${fixture.league.round}`;
  const dateObj = new Date(fixture.full_date);
  const dateLabel = dateObj.toLocaleDateString('en-GB').split('/').join('.');

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* Stadium header */}
      <img
        src="/stadium.png"
        alt="Stadium"
        className="w-full h-40 object-cover rounded-md mb-4"
      />
      {/* Content */}
      <div className="flex flex-col">
        {/* Fixture Title */}
        <div className="text-center">
          <h2 className="text-lg font-semibold text-white">
            {homeName} vs {awayName}
          </h2>
          <div className="text-sm text-white/60">
            {leagueInfo}
          </div>
        </div>
        {/* Tabs */}
        <Tabs defaultValue="timeline" className="flex flex-col gap-4 w-full mt-4">
          <TabsList>
            <TabsTrigger
              value="timeline"
            >
              Timeline
            </TabsTrigger>
            <TabsTrigger
              value="statistics"
            >
              Statistics
            </TabsTrigger>
            <TabsTrigger
              value="today"
            >
              Today
            </TabsTrigger>
          </TabsList>
          <TabsContent value="timeline">
            <div className="bg-[#0f1d3c] rounded-2xl p-6 shadow-lg flex flex-col items-center my-inner-shadow">
              <div className="text-white/60 text-xs mb-4">{dateLabel}</div>
              <div className="flex items-center justify-between w-full mb-4">
                <span className="text-white font-semibold">{homeName}</span>
                <span className="text-white/60">VS</span>
                <span className="text-white font-semibold">{awayName}</span>
              </div>
              <div className="flex items-center justify-between w-full mb-6 text-sm text-white/80">
                <span>x1.56</span>
                <span />
                <span>x2.80</span>
              </div>
              <Button
                className="w-full pretty-button"
                onClick={() => onParticipate(fixture)}
              >
                Participate Now
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="statistics">
            <div className="text-center text-white/70 mt-10">
              Statistics coming soon
            </div>
          </TabsContent>
          <TabsContent value="today">
            <div className="text-center text-white/70 mt-10">
              Today content coming soon
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Modal>
  );
};