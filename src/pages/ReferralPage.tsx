import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Page } from '@/components/Page';
import { api } from '@/lib/api';
import { useUser } from '@/lib/UserContext';

export const ReferralPage: FC = () => {
  const navigate = useNavigate();
  const { user, setUser } = useUser();
  const [referralCode, setReferralCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!referralCode.trim()) {
      setError('Please enter a referral code');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      
      const response = await api.becomeReferral(referralCode.trim());
      
      // Update the user context with the updated user data from the response
      if (response.user) {
        setUser(response.user);
      }
      
      // Navigate back to settings after successful submission
      navigate('/settings');
    } catch (err) {
      console.error('Error becoming a referral:', err);
      setError('Failed to apply referral code. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Page back={true}>
      <div className="flex flex-col h-screen bg-[#0A0F24] text-white">
        <div className="px-4 py-4">
          <h1 className="text-xl font-semibold">Become a Referral</h1>
        </div>
        
        <div className="px-4 flex flex-col flex-1">
          <p className="text-gray-400 mb-4">
            Enter a referral code to become someone's referral.
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <div className="flex flex-col">
              <label htmlFor="referral-code" className="mb-1 text-sm text-gray-400">
                Referral Code
              </label>
              <input
                id="referral-code"
                type="text"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                placeholder="Enter referral code"
                className="bg-[#1B213A] text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isSubmitting}
              />
            </div>
            
            {error && (
              <div className="text-red-500 text-sm">{error}</div>
            )}
            
            <button
              type="submit"
              disabled={isSubmitting}
              className={`mt-4 bg-gradient-to-r from-[#3461FF] to-[#8454EB] text-white py-3 px-4 rounded-lg font-medium ${
                isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </Page>
  );
};

export default ReferralPage;