import { FC, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dot, Clock, RefreshCw } from "lucide-react";
import { Page } from '@/components/Page.tsx';
import Navbar from '@/components/Navbar';
import { useUser } from "@/lib/UserContext";
import { formatMatchTime } from "@/lib/utils";
import { PlaceBetModal } from '@/components/PlaceBetModal';
import { NewBetModal } from '@/components/NewBetModal';
import type { Fixture } from '@/lib/types';


// ------------ Types ------------- //
interface Match {
  id: number;
  teamA: string;
  teamB: string;
  scoreA: number;
  scoreB: number;
  live: boolean;
  /** Kick‑off time – required when not live */
  time?: string;
  /** Team logos */
  logoA?: string;
  logoB?: string;
}

interface PillProps {
  label: string;
  active: boolean;
  onSelect: () => void;
}
const Pill: FC<PillProps> = ({ label, active, onSelect }) => (
  <Button
    onClick={onSelect}
    variant={active ? "default" : "secondary"}
    className={`rounded-full px-4 py-2 text-sm font-medium ${active ? "bg-gradient-to-r from-blue-500 to-indigo-500" : "bg-transparent text-blue-300 hover:text-white"}`}
  >
    {label}
  </Button>
);

const LiveBadge: FC = () => (
  <Badge variant="destructive" className="gap-1">
    <Dot className="w-10 h-10 animate-pulse" /> Live
  </Badge>
);

const TimeBadge: FC<{ time: string }> = ({ time }) => (
  <Badge variant="secondary" className="gap-1">
    <Clock className="w-3 h-3" /> {time}
  </Badge>
);

const MatchCard: FC<{ match: Match; onPlaceBet: () => void }> = ({ match, onPlaceBet }) => {
  return (
    <div className="bg-[#0f1d3c] rounded-2xl p-4 flex justify-between items-center gap-4 shadow-lg">
    {/* Teams & Scores */}
    <div className="flex-1">
      <div className="flex justify-between items-center text-white/90 text-sm font-semibold">
        <span>{match.teamA}</span>
        <span>{match.scoreA}</span>
      </div>
      <div className="flex justify-between items-center text-white/60 text-sm pt-1">
        <span>{match.teamB}</span>
        <span>{match.scoreB}</span>
      </div>
    </div>

    {/* Badge + Bet */}
    <div className="flex flex-col items-end gap-2">
      {match.live ? <LiveBadge /> : <TimeBadge time={match.time ?? "--:--"} />}
      {!match.live && (
        <Button
          size="sm"
          className="px-4 shadow-md"
          onClick={onPlaceBet}
        >
          Place Bet
        </Button>
      )}
    </div>
    </div>
  );
};

// ------------ Main Screen Component ------------- //

export const BetPage: FC = () => {
  const [dateTab, setDateTab] = useState<'today' | 'tomorrow'>("today");
  const [leagueTab, setLeagueTab] = useState<'all' | 'champions' | 'premier'>("all");
  const { fixtures, isLoadingFixtures, fixturesError, fetchFixtures } = useUser();
  const [selectedFixture, setSelectedFixture] = useState<Fixture | null>(null);
  const [confirmFixture, setConfirmFixture] = useState<Fixture | null>(null);

  // Initialize with data from context
  useEffect(() => {
    fetchFixtures();
  }, [fetchFixtures]);

  // Get today's date in YYYY-MM-DD format for comparison
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  
  // Filter fixtures by date and league
  const filteredFixtures = fixtures.filter(fixture => {
    // First filter by date tab
    const matchDate = fixture.date;
    if (dateTab === 'today' && matchDate !== today) return false;
    if (dateTab === 'tomorrow' && matchDate !== tomorrow) return false;
    
    // Then filter by league
    if (leagueTab === 'all') return true;
    if (leagueTab === 'premier' && fixture.league.name === 'Premier League') return true;
    if (leagueTab === 'champions' && fixture.league.name === 'Champions League') return true;
    return false;
  });
  
  // Convert fixtures to match format for our component
  const matches: Match[] = filteredFixtures.map(fixture => {
    // Use full_date with timezone information if available
    const matchTime = fixture.full_date 
      ? formatMatchTime(fixture.full_date)
      : formatMatchTime(new Date(`${fixture.date}T${fixture.time}+00:00`));

    const liveStatuses = ['1H', '2H', 'HT', 'ET', 'BT', 'P', 'SUSP', 'INT', 'LIVE'];
    
    return {
      id: fixture.fixture_id,
      teamA: fixture.teams.home.name,
      teamB: fixture.teams.away.name,
      scoreA: fixture.goals.home,
      scoreB: fixture.goals.away,
      live: liveStatuses.includes(fixture.status.short),
      time: matchTime,
      logoA: fixture.teams.home.logo,
      logoB: fixture.teams.away.logo
    };
  });

  return (
    <Page back={false}>
        <div className='flex flex-col h-screen'>
            <div className='flex flex-col overflow-hidden grow'>
                <div className="bg-[#081123] flex flex-col h-full font-sans text-white">
                    {/* Fixed Header Section */}
                    <div className="px-4 pt-4 pb-4">
                        {/* Date Tabs */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center justify-center gap-2 flex-grow">
                                <Pill label="Today" active={dateTab === "today"} onSelect={() => setDateTab("today")} />
                                <Pill label="Tomorrow" active={dateTab === "tomorrow"} onSelect={() => setDateTab("tomorrow")} />
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                className={`rounded-full ${isLoadingFixtures ? 'animate-spin text-blue-400' : 'text-gray-400 hover:text-white'}`}
                                onClick={() => fetchFixtures(true)}
                                disabled={isLoadingFixtures}
                            >
                                <RefreshCw className="h-5 w-5" />
                            </Button>
                        </div>

                        {/* League Tabs */}
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            <Pill label="All Leagues" active={leagueTab === "all"} onSelect={() => setLeagueTab("all")} />
                            <Pill label="Champion League" active={leagueTab === "champions"} onSelect={() => setLeagueTab("champions")} />
                            <Pill label="Premier League" active={leagueTab === "premier"} onSelect={() => setLeagueTab("premier")} />
                        </div>
                    </div>

                    {/* Scrollable Matches List */}
                    <div className="flex-1 overflow-y-auto px-4 overscroll-contain scrollbar-hide">
                        <div className="space-y-4 pb-4">
                            {isLoadingFixtures && fixtures.length === 0 && (
                                <div className="text-center py-8 text-white/70 flex flex-col items-center">
                                    <RefreshCw className="h-10 w-10 animate-spin mb-2" />
                                    <span>Loading matches...</span>
                                </div>
                            )}
                            
                            {fixturesError && (
                                <div className="text-center py-8 text-red-400">
                                    {fixturesError}
                                </div>
                            )}
                            
                            {!isLoadingFixtures && !fixturesError && matches.length === 0 && (
                                <div className="text-center py-8 text-white/70">
                                    No matches found for this selection
                                </div>
                            )}
                            
                            {filteredFixtures.map((fixture) => {
                                const m = matches.find(m => m.id === fixture.fixture_id);
                                if (!m) return null;
                                return (
                                    <MatchCard
                                        key={fixture.fixture_id}
                                        match={m}
                                        onPlaceBet={() => setSelectedFixture(fixture)}
                                    />
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
            <Navbar />
            {/* Place Bet Modal */}
            {selectedFixture && (
              <PlaceBetModal
                fixture={selectedFixture}
                isOpen={true}
                onClose={() => setSelectedFixture(null)}
                onParticipate={(f) => {
                  setSelectedFixture(null);
                  setConfirmFixture(f);
                }}
              />
            )}
            {confirmFixture && (
              <NewBetModal
                fixture={confirmFixture}
                isOpen={true}
                onClose={() => setConfirmFixture(null)}
              />
            )}
        </div>
    </Page>
  );
};
