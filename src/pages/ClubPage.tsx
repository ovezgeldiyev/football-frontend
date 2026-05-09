// import { Section, Cell, List, Button } from '@telegram-apps/telegram-ui';
import type { FC } from 'react';

// import { Link } from '@/components/Link/Link.tsx';
import { Page } from '@/components/Page.tsx';
import { Club } from '@/components/Club.tsx';
import { Keys } from '@/components/Keys.tsx';
import { Level } from '@/components/Level.tsx';
import { ProfitPerHour } from '@/components/ProfitPerHour.tsx';
import { ClubAssets  } from '@/components/ClubAssets';
import Navbar from '@/components/Navbar';

export const ClubPage: FC = () => {

  return (
    <Page back={false}>
      <div className='flex flex-col h-screen'>
        <div className='flex flex-col overflow-hidden grow'>
          <div className="flex flex-row items-center justify-between space-x-4 m-3">
            <Club
              name="Man. United"
              jobDescription="Club"
              />
            <Keys />
          </div>
          <div className="flex flex-row items-center justify-between pt-3 space-y-4 m-3">
            <Level />
            <ProfitPerHour />
          </div>
          <div className='grow'>
            <ClubAssets />
          </div>
        </div>
        <Navbar />
      </div>
    </Page>
  );
};