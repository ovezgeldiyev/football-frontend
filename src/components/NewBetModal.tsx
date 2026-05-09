import { FC, useState } from 'react';
import { Check } from 'lucide-react';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { Fixture } from '@/lib/types';
import { useUser } from '@/lib/UserContext';

interface NewBetModalProps {
  fixture: Fixture;
  isOpen: boolean;
  onClose: () => void;
}

export const NewBetModal: FC<NewBetModalProps> = ({ fixture, isOpen, onClose }) => {
  const { user } = useUser();
  const [selected, setSelected] = useState<'home' | 'draw' | 'away' | null>(null);
  const [betAmount, setBetAmount] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // TODO: Static odds; adjust as needed or derive from fixture
  const homeOdds = 1.5;
  const drawOdds = 2.2;
  const awayOdds = 2.8;
  const selectedOdds = selected === 'home' ? homeOdds : selected === 'draw' ? drawOdds : selected === 'away' ? awayOdds : 0;
  const payout = betAmount * selectedOdds;

  const handlePlaceBet = async () => {
    if (!selected || betAmount <= 0) return;
    setIsSubmitting(true);
    try {
      // Example payload; adjust fields as your API requires
      const payload = {
        fixture_id: fixture.fixture_id,
        // Example goal prediction: adjust logic if needed
        home_goals: selected === 'home' ? 2 : selected === 'draw' ? 1 : 0,
        away_goals: selected === 'home' ? 1 : selected === 'draw' ? 1 : 2,
        home_odds: homeOdds,
        away_odds: awayOdds,
        amount: betAmount,
      };
      await api.post('/user/new_bet', payload);
      // Optionally refresh user data or update balance
      onClose();
    } catch (err) {
      console.error('Failed to place bet:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const optionClass = (opt: 'home' | 'draw' | 'away') =>
    `flex-1 border rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer space-y-1 ${
      selected === opt ? 'border-blue-400 bg-[#1e3366]' : 'border-gray-700 bg-transparent'
    }`;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center">
        <h2 className="text-lg font-semibold text-white">How the match will go?</h2>
        <p className="text-sm text-white/70 mt-1">Which team is going to win</p>
      </div>
      <div className="flex space-x-2 mt-4">
        <div className={optionClass('home')} onClick={() => setSelected('home')}>
          {selected === 'home' && <Check className="text-white" size={16} />}
          <span className="text-white text-sm">{fixture.teams.home.name}</span>
        </div>
        <div className={optionClass('draw')} onClick={() => setSelected('draw')}>
          {selected === 'draw' && <Check className="text-white" size={16} />}
          <span className="text-white text-sm">Draw</span>
        </div>
        <div className={optionClass('away')} onClick={() => setSelected('away')}>
          {selected === 'away' && <Check className="text-white" size={16} />}
          <span className="text-white text-sm">{fixture.teams.away.name}</span>
        </div>
      </div>
      <div className="text-center text-white mt-4">
        Balance <span className="text-yellow-400">{user?.coin_balance ?? 0}</span>
      </div>
      <div className="mt-4">
        <label className="block text-white text-sm mb-1">Your Bet Amount</label>
        <input
          type="number"
          min="0"
          className="w-full bg-[#13203f] text-white rounded-lg p-2"
          value={betAmount}
          onChange={e => setBetAmount(Number(e.target.value))}
          placeholder="0"
        />
      </div>
      {betAmount > 0 && selected && (
        <div className="text-sm text-white/80 text-right mt-1">
          {betAmount} coins x {selectedOdds.toFixed(2)} = {payout.toFixed(0)}
        </div>
      )}
      <Button
        className="w-full mt-6"
        onClick={handlePlaceBet}
        disabled={isSubmitting || !selected || betAmount <= 0}
      >
        Place your bet
      </Button>
    </Modal>
  );
};