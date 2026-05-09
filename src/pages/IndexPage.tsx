// import { Section, Cell, List, Button } from '@telegram-apps/telegram-ui';
import { useState } from 'react';
import type { FC } from 'react';

// import { Link } from '@/components/Link/Link.tsx';
import { Page } from '@/components/Page.tsx';
import { Profile } from '@/components/Profile.tsx';
import { Keys } from '@/components/Keys.tsx';
import { KeyInfoModal } from '@/components/KeyInfoModal.tsx';
import { Level } from '@/components/Level.tsx';
import { ProfitPerHour } from '@/components/ProfitPerHour.tsx';
import { FootballClicker } from '@/components/FootballClicker';
import Navbar from '@/components/Navbar';
import { useUser } from '@/lib/UserContext';

export const IndexPage: FC = () => {
  const { user } = useUser();
  const [showKeyModal, setShowKeyModal] = useState(false);


  return (
    <Page back={false}>
      <div className='flex flex-col h-screen'>
        <div className='flex flex-col overflow-hidden grow'>
          <div className="flex flex-row items-center justify-between space-x-4 m-3">
            <Profile
              pictureUrl={user?.profile_picture || "Ellipse 156.png"}
              name={user?.user_name || ""}
              jobDescription={user?.test_user ? "Test User" : "Player"}
              />
            <Keys onClick={() => setShowKeyModal(true)} />
          </div>
          <div className="flex flex-row items-center justify-between pt-3 space-y-4 m-3">
            <Level />
            <ProfitPerHour />
          </div>
          <div className='grow'>
            <FootballClicker quantity={user?.coin_balance || 0} />
          </div>
        </div>
        <Navbar />
        {/* Info modal for unlocking leagues */}
        <KeyInfoModal
          open={showKeyModal}
          onClose={() => setShowKeyModal(false)}
        />
      </div>
    </Page>
  );
};