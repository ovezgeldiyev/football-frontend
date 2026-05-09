import { FC } from 'react';
import { Page } from '@/components/Page';
import Navbar from '@/components/Navbar';

// You'll need to have these image files in your public folder or adjust paths
const icons = {
  coin: '/coin.png',
  arrow: '/arrow-right.svg',       // add this or use an existing right-arrow
  check: '/check.svg',            // add a checkmark image
  youtube: '/youtube.png',        // YouTube icon
  calendar: '/daily_reward.svg',      // calendar icon
  facebook: '/facebook.svg',      // Facebook icon
  instagram: '/instagram.svg',    // Instagram icon
  telegram: '/telegram.svg',      // Telegram icon
  x: '/x.png',                    // X (Twitter) icon
};

export const EarnPage: FC = () => {
  return (
    <Page back={false}>
      <div className="flex flex-col h-screen bg-[#0A0F24] text-white">


        <div className="overflow-auto grow px-4 py-2 scrollbar-hide">
          <div className="flex flex-col items-center px-4">
            <img src={icons.coin} alt="Coins" className="w-20 h-20 mt-4" />
            <h2 className="mt-3 text-2xl font-semibold">Earn More Coins</h2>
          </div>
          {/* Section: Sportsapp YouTube */}
          <p className="mt-4 mb-2 text-sm uppercase text-gray-400">Sportsapp YouTube</p>
          {[
            { label: '5 Celbrity crypto lawsuits', reward: '64k' },
            { label: '5 Celbrity', reward: '64k' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between bg-[#1B213A] rounded-xl p-3 mb-2">
              <div className="flex items-center space-x-3">
                <img src={icons.youtube} alt="YouTube" className="w-6 h-6" />
                <span className="text-sm">{item.label}</span>
              </div>
              <div className="flex items-center space-x-2">
                <img src={icons.coin} alt="" className="w-4 h-4" />
                <span className="text-sm">{item.reward}</span>
                <img src={icons.arrow} alt="Go" className="w-4 h-4" />
              </div>
            </div>
          ))}

          {/* Section: Daily Task */}
          <p className="mt-4 mb-2 text-sm uppercase text-gray-400">Daily Task</p>
          <div className="flex items-center justify-between bg-[#1B213A] rounded-xl p-3 mb-2">
            <div className="flex items-center space-x-3">
              <img src={icons.calendar} alt="Daily Reward" className="w-6 h-6" />
              <span className="text-sm">Daily Reward</span>
            </div>
            <img src={icons.check} alt="Done" className="w-5 h-5 text-green-400" />
          </div>

          {/* Section: Daily Task repeated */}
          <p className="mt-4 mb-2 text-sm uppercase text-gray-400">Daily Task</p>
          {[
            { icon: icons.facebook, label: 'Follow us on Facebook', reward: '+10,000k' },
            { icon: icons.instagram, label: '5 Celbrity', reward: '64k' },
            { icon: icons.telegram, label: '5 Celbrity', reward: '64k' },
            { icon: icons.x, label: '5 Celbrity', reward: '64k' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between bg-[#1B213A] rounded-xl p-3 mb-2">
              <div className="flex items-center space-x-3">
                <img src={item.icon} alt={item.label} className="w-6 h-6" />
                <span className="text-sm">{item.label}</span>
              </div>
              <div className="flex items-center space-x-2">
                <img src={icons.coin} alt="" className="w-4 h-4" />
                <span className="text-sm">{item.reward}</span>
                <img src={icons.check} alt="Done" className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        <Navbar />
      </div>
    </Page>
  );
};

// default export kept for backward-compat; you can import { EarnPage } as well
export default EarnPage;