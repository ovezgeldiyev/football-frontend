import { FC, useState, useEffect } from 'react';
import { Page } from '@/components/Page.tsx';
import Navbar from '@/components/Navbar';
import { useUser } from '@/lib/UserContext';
import { LeaderboardMember, ReferredUser } from '@/lib/types';
import { api } from '@/lib/api';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
// import { shareURL } from '@telegram-apps/sdk';


export const FriendsPage: FC = () => {
  const [selectedTab, setSelectedTab] = useState<'friends' | 'leaderboard'>('friends');
  const { user, setUser } = useUser();
  const [selectedLeaderboard, setSelectedLeaderboard] = useState<string>('');
  const [leaderboardEntries, setLeaderboardEntries] = useState<LeaderboardMember[]>([]);
  
  // State for referred users
  const [referredUsers, setReferredUsers] = useState<ReferredUser[]>([]);
  const [isLoadingFriends, setIsLoadingFriends] = useState<boolean>(false);
  const [friendsError, setFriendsError] = useState<string | null>(null);
  
  // State for leaderboard loading
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // Create leaderboard modal state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [newLeaderboardName, setNewLeaderboardName] = useState<string>('');
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [createError, setCreateError] = useState<string | null>(null);
  
  // Join leaderboard modal state
  const [isJoinModalOpen, setIsJoinModalOpen] = useState<boolean>(false);
  const [leaderboardId, setLeaderboardId] = useState<string>('');
  const [isJoining, setIsJoining] = useState<boolean>(false);
  const [joinError, setJoinError] = useState<string | null>(null);
  
  // User confirmation state
  const [isApproving, setIsApproving] = useState<boolean>(false);
  
  // State to store admin ID
  const [leaderboardAdminId, setLeaderboardAdminId] = useState<number | null>(null);
  
  // State for collecting referral rewards
  const [isCollectingReferrals, setIsCollectingReferrals] = useState(false);
  const [collectReferralsSuccess, setCollectReferralsSuccess] = useState<string | null>(null);
  const [collectReferralsError, setCollectReferralsError] = useState<string | null>(null);
  
  // Handle collecting rewards from all referrals
  const handleCollectReferrals = async () => {
    if (!user) return;
    
    try {
      setIsCollectingReferrals(true);
      setCollectReferralsSuccess(null);
      setCollectReferralsError(null);
      
      const response = await api.collectReferrals();
      
      // Update user context with new balance if available
      if (response && response.new_balance !== undefined && user) {
        setUser({
          ...user,
          coin_balance: response.new_balance
        });
      }
      
    } catch (err) {
      console.error('Error collecting referral rewards:', err);
    } finally {
      setIsCollectingReferrals(false);
    }
  };
  
  // Handle "Become a referral" button click
  const handleReferralShare = () => {
    if (!user) return;
    
    // Open Telegram share dialog
    // if (shareURL.isAvailable()) {
    //   // Create share URL
    //   const shareUrl = `https://t.me/FootballTelegramV1Bot?start=${user.referral_code}`;
      
    //   // Open in Telegram 
    //   shareURL(shareUrl, `Join me on Telegram Football! Use my referral code: ${user.referral_code || 'FOOTBALL'} and we'll both receive bonus coins!`);

    // } else {
    //   console.error('Telegram WebApp is not available');
    // }
  };
  
  // Fetch leaderboard data when selected leaderboard changes
  useEffect(() => {
    const fetchLeaderboardData = async () => {
      if (!selectedLeaderboard) return;
      
      try {
        setIsLoading(true);
        setError(null);
        const response = await api.getLeaderboard(selectedLeaderboard);
        setLeaderboardEntries(response.members);
        setLeaderboardAdminId(response.admin_id);
      } catch (err) {
        console.error('Error fetching leaderboard:', err);
        setError('Failed to load leaderboard data');
        setLeaderboardEntries([]);
        setLeaderboardAdminId(null);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchLeaderboardData();
  }, [selectedLeaderboard]);
  
  // Set the first leaderboard as default when user data loads
  useEffect(() => {
    if (user?.leaderboards && user.leaderboards.length > 0 && !selectedLeaderboard) {
      setSelectedLeaderboard(user.leaderboards[0].leaderboard_id);
    }
  }, [user, selectedLeaderboard]);
  
  // Function to handle creating a new leaderboard
  const handleCreateLeaderboard = async () => {
    if (!newLeaderboardName.trim()) {
      setCreateError("Leaderboard name cannot be empty");
      return;
    }
    
    try {
      setIsCreating(true);
      setCreateError(null);
      
      const result = await api.createLeaderboard(newLeaderboardName.trim());
      
      // Update user context with the new leaderboard
      if (user && setUser) {
        setUser(result.user);
        
        // Select the newly created leaderboard
        setSelectedLeaderboard(result.leaderboard_id);
      }
      
      // Close the modal and reset form
      setIsCreateModalOpen(false);
      setNewLeaderboardName('');
      
    } catch (err) {
      console.error('Error creating leaderboard:', err);
      setCreateError('Failed to create leaderboard');
    } finally {
      setIsCreating(false);
    }
  };
  
  // Function to handle joining an existing leaderboard
  const handleJoinLeaderboard = async () => {
    if (!leaderboardId.trim()) {
      setJoinError("Leaderboard ID cannot be empty");
      return;
    }
    
    try {
      setIsJoining(true);
      setJoinError(null);
      
      const result = await api.joinLeaderboard(leaderboardId.trim());
      
      // Update user context with the updated leaderboards
      if (user && setUser) {
        setUser(result.user);
        
        // Select the newly joined leaderboard
        const joinedLeaderboard = result.user.leaderboards.find(
          board => board.leaderboard_id === leaderboardId.trim()
        );
        
        if (joinedLeaderboard) {
          setSelectedLeaderboard(joinedLeaderboard.leaderboard_id);
        }
      }
      
      // Close the modal and reset form
      setIsJoinModalOpen(false);
      setLeaderboardId('');
      
    } catch (err) {
      console.error('Error joining leaderboard:', err);
      setJoinError('Failed to join leaderboard. Please check the ID and try again.');
    } finally {
      setIsJoining(false);
    }
  };
  
  // Function to approve a user in the leaderboard (admin only)
  const handleApproveUser = async (playerId: number) => {
    if (!selectedLeaderboard) return;
    
    try {
      setIsApproving(true);
      
      const response = await api.approveUser(selectedLeaderboard, playerId);
      
      // Update leaderboard entries with the new data
      setLeaderboardEntries(response.members);
      
    } catch (err) {
      console.error('Error confirming user:', err);
      // Could add a toast/notification here
    } finally {
      setIsApproving(false);
    }
  };
  
  // Fetch referred users when the component mounts or tab changes to friends
  useEffect(() => {
    const fetchReferredUsers = async () => {
      if (selectedTab !== 'friends') return;
      
      try {
        setIsLoadingFriends(true);
        setFriendsError(null);
        
        const response = await api.getReferredUsers();
        
        if (response.success && response.referred_users) {
          setReferredUsers(response.referred_users);
        } else {
          setFriendsError(response.message || 'Failed to load referred users');
        }
      } catch (err) {
        console.error('Error fetching referred users:', err);
        setFriendsError('Failed to load your referred friends');
        setReferredUsers([]);
      } finally {
        setIsLoadingFriends(false);
      }
    };
    
    fetchReferredUsers();
  }, [selectedTab]);
  
  return (
    <Page back={false}>
      <div className="flex flex-col h-screen">
        {/* Tabs */}
        <div className="mx-4 mt-4">
          <div className="flex bg-[#24325F] rounded-xl my-inner-shadow overflow-hidden">
            <button
              onClick={() => setSelectedTab('friends')}
              className={`flex-1 text-center py-2 text-sm ${selectedTab === 'friends' ? 'pretty-tab' : 'matted-font'}`}
              data-state={selectedTab === 'friends' ? 'active' : undefined}
            >
              Friends
            </button>
            <button
              onClick={() => setSelectedTab('leaderboard')}
              className={`flex-1 text-center py-2 text-sm ${selectedTab === 'leaderboard' ? 'pretty-tab' : 'matted-font'}`}
              data-state={selectedTab === 'leaderboard' ? 'active' : undefined}
            >
              Leaderboard
            </button>
          </div>
        </div>
        {/* Content */}
        <div className="flex-grow overflow-auto scrollbar-hide">
          {selectedTab === 'friends' ? (
            <>
              {/* Invite header */}
              <div className="flex flex-col items-center mt-6">
                <div className="relative">
                  <div className="w-32 h-32 bg-gradient-to-br flex items-center justify-center shadow-lg">
                    <img src="/invite_friends.png" alt="Invite" className="" />
                  </div>
                </div>
                <h2 className="mt-4 text-lg font-semibold">Invite friends!</h2>
                <p className="text-gray-400 text-sm mt-1">You and your friends will receive bonuses</p>
              </div>
              {/* Invite card */}
              <div className="flex items-center bg-[#1E2A4D] rounded-xl p-4 mx-4 mt-6">
                <div className="flex-shrink-0 bg-[#2D3959] p-3 rounded-full mr-4">
                  <img src="/users.png" alt="Invite friend" className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">Invite a friend</span>
                  <span className="text-yellow-400 text-sm">+5,000 for you and your friend</span>
                </div>
              </div>
              {/* Action buttons */}
              <button 
                onClick={handleReferralShare}
                className="pretty-button w-[calc(100%-32px)] mx-4 mt-4 py-3 rounded-xl text-center font-semibold"
              >
                Become a referral
              </button>
              {/* Friends list header */}
              <div className="flex items-center justify-between mx-4 mt-6 mb-2">
                <span className="font-medium">List of your referrals ({user?.referral_count})</span>
                <button onClick={() => {
                  const fetchReferredUsers = async () => {
                    try {
                      setIsLoadingFriends(true);
                      setFriendsError(null);
                      
                      const response = await api.getReferredUsers();
                      
                      if (response.success && response.referred_users) {
                        setReferredUsers(response.referred_users);
                      } else {
                        setFriendsError(response.message || 'Failed to load referred users');
                      }
                    } catch (err) {
                      console.error('Error fetching referred users:', err);
                      setFriendsError('Failed to load your referred friends');
                    } finally {
                      setIsLoadingFriends(false);
                    }
                  };
                  
                  fetchReferredUsers();
                }}>
                  {/* Refresh icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 text-gray-300 ${isLoadingFriends ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.581M20 20v-5h-.581M4 9a8 8 0 0116 0M20 15a8 8 0 01-16 0" />
                  </svg>
                </button>
              </div>
              
              {/* Collect referrals button */}
              {user && user.referral_count > 0 && (
                <div className="mx-4 mb-4">
                  <button
                    onClick={handleCollectReferrals}
                    disabled={isCollectingReferrals}
                    className={`w-full py-2 px-4 rounded-lg text-white font-medium flex items-center justify-center ${
                      isCollectingReferrals 
                        ? 'bg-gray-600 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-[#3461FF] to-[#8454EB] hover:opacity-90'
                    }`}
                  >
                    {isCollectingReferrals ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                        Collecting...
                      </>
                    ) : (
                      <>
                        <img src="/coin.png" alt="Coin" className="w-4 h-4 mr-2" />
                        Collect all referrals
                      </>
                    )}
                  </button>
                  
                  {/* Success/Error Messages */}
                  {collectReferralsSuccess && (
                    <div className="mt-2 text-green-400 text-sm text-center">
                      {collectReferralsSuccess}
                    </div>
                  )}
                  
                  {collectReferralsError && (
                    <div className="mt-2 text-red-400 text-sm text-center">
                      {collectReferralsError}
                    </div>
                  )}
                </div>
              )}
              
              {/* Loading state */}
              {isLoadingFriends && referredUsers.length === 0 && (
                <div className="flex justify-center items-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
                </div>
              )}
              
              {/* Error state */}
              {friendsError && !isLoadingFriends && (
                <div className="text-red-400 text-center py-6 mx-4">
                  {friendsError}
                </div>
              )}
              
              {/* Empty state */}
              {!isLoadingFriends && !friendsError && referredUsers.length === 0 && (
                <div className="text-gray-400 text-center py-6 mx-4">
                  You don't have any referred friends yet. Share your referral code to invite friends!
                </div>
              )}
              
              {/* Friends list items */}
              {referredUsers.map((friend) => (
                <div key={friend.user_id} className="flex items-center justify-between bg-[#1C2847] rounded-xl p-4 mx-4 mb-3">
                  <div className="flex items-center">
                    <img 
                      src={friend.profile_picture || 'Ellipse 156.png'} 
                      alt={friend.user_name} 
                      className="w-10 h-10 rounded-full mr-3" 
                      onError={(e) => {
                        e.currentTarget.src = 'Ellipse 156.png'; // Fallback image
                      }}
                    />
                    <div className="flex flex-col">
                      <span className="font-medium">{friend.user_name}</span>
                      <div className="text-sm text-gray-400 flex items-center">
                        <span>
                          {/* Calculate days since joined */}
                          Joined {Math.ceil((Date.now() - friend.created_at) / (1000 * 60 * 60 * 24))} days ago
                        </span>
                        <span className="ml-2 flex items-center">
                          <img src="/coin.png" alt="coins" className="w-4 h-4 mr-1" />
                          {friend.passive_income}/hr
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <img src="/coin.png" alt="coins" className="w-4 h-4 mr-1" />
                    <span className="font-semibold">{friend.coin_balance.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              {/* Leaderboard Selector and Buttons */}
              <div className="mx-4 mt-4">
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-1">
                    <label htmlFor="leaderboard-select" className="block text-sm font-medium text-gray-400">
                      Select Leaderboard
                    </label>
                    <div className="flex space-x-2">
                      <button 
                        className="text-sm pretty-tab px-3 py-1 rounded-lg"
                        onClick={() => setIsJoinModalOpen(true)}
                      >
                        Join
                      </button>
                      <button 
                        className="text-sm pretty-tab px-3 py-1 rounded-lg"
                        onClick={() => setIsCreateModalOpen(true)}
                      >
                        Create New
                      </button>
                    </div>
                  </div>
                  <select
                    id="leaderboard-select"
                    value={selectedLeaderboard}
                    onChange={(e) => setSelectedLeaderboard(e.target.value)}
                    className="w-full bg-[#1E2A4D] border border-[#2D3959] text-white rounded-lg px-3 py-2"
                    disabled={isLoading || !user?.leaderboards?.length}
                  >
                    {!user?.leaderboards?.length ? (
                      <option value="">No leaderboards available</option>
                    ) : (
                      user.leaderboards.map((board) => (
                        <option key={board.leaderboard_id} value={board.leaderboard_id}>
                          {board.leaderboard_name}
                        </option>
                      ))
                    )}
                  </select>
                </div>
              </div>
              
              {/* Loading state */}
              {isLoading && (
                <div className="flex justify-center items-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
                </div>
              )}
              
              {/* Error state */}
              {error && !isLoading && (
                <div className="text-red-400 text-center py-10">
                  {error}
                </div>
              )}
              
              {/* Empty state */}
              {!isLoading && !error && (!leaderboardEntries || leaderboardEntries.length === 0) && (
                <div className="text-gray-400 text-center py-10">
                  No leaderboard data available
                </div>
              )}
              
              {/* Leaderboard data */}
              {!isLoading && !error && leaderboardEntries.length > 0 && (
                <>
                  <div className="mx-4 mt-6 grid grid-cols-4 items-center text-gray-400 text-sm font-medium">
                    <span>Rank</span>
                    <span>Player</span>
                    <span>Total Points</span>
                    <span>Correct Predictions</span>
                  </div>
                  {leaderboardEntries
                    .filter(entry => entry.confirmed)
                    .map((entry, idx) => (
                      <div key={entry.user_name} className="grid grid-cols-4 items-center bg-[#1C2847] rounded-xl p-4 mx-4 mb-3">
                        <div className="flex items-center justify-center">
                          {idx === 0 ? (
                            <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-black">{idx + 1}</div>
                          ) : idx === 1 ? (
                            <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center font-bold text-black">{idx + 1}</div>
                          ) : idx === 2 ? (
                            <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center font-bold text-white">{idx + 1}</div>
                          ) : (
                            <span className="text-white">{idx + 1}</span>
                          )}
                        </div>
                        <span className="text-white">{entry.user_name}</span>
                        <span className="text-white">0</span> {/* Leaderboard data */}
                        <span className="text-white">0</span> {/* Leaderboard data */}
                      </div>
                    ))}
                  
                  {/* Unconfirmed users section - Only visible to admin */}
                  {user && 
                   leaderboardEntries.some(entry => !entry.confirmed) && 
                   leaderboardAdminId === user.user_id && (
                    <>
                      <div className="mx-4 mt-8 mb-2">
                        <h3 className="text-white font-medium border-b border-gray-700 pb-2">
                          Pending Users
                          <span className="text-sm text-gray-400 ml-2">(Confirm to add them to the leaderboard)</span>
                        </h3>
                      </div>
                      
                      {leaderboardEntries
                        .filter(entry => !entry.confirmed)
                        .map((entry) => (
                          <div key={entry.user_name} className="flex items-center justify-between bg-[#1C2847] rounded-xl p-4 mx-4 mb-3">
                            <span className="text-white">{entry.user_name}</span>
                            
                            <Button
                              onClick={() => handleApproveUser(entry.user_id)}
                              disabled={isApproving}
                              className="px-3 py-1 text-sm"
                            >
                              {isApproving ? 'Confirming...' : 'Confirm User'}
                            </Button>
                          </div>
                        ))}
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
        <Navbar />
      </div>
      
      {/* Create Leaderboard Modal */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)}>
        <div className="text-center">
          <h2 className="text-lg font-semibold text-white">Create New Leaderboard</h2>
          <p className="text-sm text-white/70 mt-1">Enter a name for your new leaderboard.</p>
        </div>
        
        <div className="mt-4">
          <label htmlFor="leaderboard-name" className="block text-sm font-medium text-white/70 mb-1">
            Leaderboard Name
          </label>
          <input
            id="leaderboard-name"
            value={newLeaderboardName}
            onChange={(e) => setNewLeaderboardName(e.target.value)}
            placeholder="e.g., My Premier League Predictions"
            className="w-full bg-[#13203f] text-white rounded-lg p-2"
            disabled={isCreating}
          />
          {createError && (
            <p className="text-red-400 text-sm mt-1">{createError}</p>
          )}
        </div>
        
        <div className="flex space-x-3 mt-6">
          <Button
            className="flex-1 bg-[#13203f] border border-gray-700"
            onClick={() => setIsCreateModalOpen(false)}
            disabled={isCreating}
          >
            Cancel
          </Button>
          <Button
            className="flex-1"
            onClick={handleCreateLeaderboard}
            disabled={isCreating}
          >
            {isCreating ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                <span>Creating...</span>
              </div>
            ) : (
              'Create'
            )}
          </Button>
        </div>
      </Modal>
      
      {/* Join Leaderboard Modal */}
      <Modal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)}>
        <div className="text-center">
          <h2 className="text-lg font-semibold text-white">Join Leaderboard</h2>
          <p className="text-sm text-white/70 mt-1">Enter the ID of the leaderboard you want to join.</p>
        </div>
        
        <div className="mt-4">
          <label htmlFor="leaderboard-id" className="block text-sm font-medium text-white/70 mb-1">
            Leaderboard ID
          </label>
          <input
            id="leaderboard-id"
            value={leaderboardId}
            onChange={(e) => setLeaderboardId(e.target.value)}
            placeholder="Enter leaderboard ID"
            className="w-full bg-[#13203f] text-white rounded-lg p-2"
            disabled={isJoining}
          />
          {joinError && (
            <p className="text-red-400 text-sm mt-1">{joinError}</p>
          )}
        </div>
        
        <div className="flex space-x-3 mt-6">
          <Button
            className="flex-1 bg-[#13203f] border border-gray-700"
            onClick={() => setIsJoinModalOpen(false)}
            disabled={isJoining}
          >
            Cancel
          </Button>
          <Button
            className="flex-1"
            onClick={handleJoinLeaderboard}
            disabled={isJoining}
          >
            {isJoining ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                <span>Joining...</span>
              </div>
            ) : (
              'Join'
            )}
          </Button>
        </div>
      </Modal>
    </Page>
  );
};