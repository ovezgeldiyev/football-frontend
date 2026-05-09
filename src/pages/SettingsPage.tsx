import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { Page } from '@/components/Page';
import { useUser } from '@/lib/UserContext';

export const SettingsPage: FC = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  console.log('User in SettingsPage:', user);

  return (
    <Page back={true}>
      <div className="flex flex-col h-screen bg-[#0A0F24] text-white">
        <div className="px-4 py-4">
          <h1 className="text-xl font-semibold">Settings</h1>
        </div>
        <div className="px-4 space-y-2">
          <div
            onClick={() => navigate('/language')}
            className="flex items-center justify-between bg-[#1B213A] rounded-xl px-4 py-3 cursor-pointer"
          >
            <div className="flex items-center">
              <span>Select Language</span>
              <span className="ml-2 text-gray-400">English</span>
            </div>
            <img
              src="arrow-right.svg"
              alt="Navigate"
              className="w-4 h-4"
            />
          </div>
          
          {/* Only show the referral option if user doesn't have a referral_code */}
          {user && user.referrer_id == 0 && (
            <div 
              onClick={() => navigate('/referral')}
              className="flex items-center justify-between bg-[#1B213A] rounded-xl px-4 py-3 cursor-pointer"
            >
              <div className="flex flex-col">
                <span>Become a referral</span>
                <span className="mt-1 text-xs text-gray-400">
                  Add your friends referral link
                </span>
              </div>
              <img
                src="arrow-right.svg"
                alt="Navigate"
                className="w-4 h-4"
              />
            </div>
          )}
          
          <div className="flex items-center justify-between bg-[#1B213A] rounded-xl px-4 py-3">
            <span>Delete Account</span>
            <img
              src="arrow-right.svg"
              alt="Navigate"
              className="w-4 h-4"
            />
          </div>
        </div>
      </div>
    </Page>
  );
};

export default SettingsPage;