import type { ComponentType, JSX } from "react";

import { LanguagePage } from "@/pages/LanguagePage";
import { BetPage } from "@/pages/BetPage";
import { EarnPage } from "@/pages/EarnPage";
import { ReferralPage } from "@/pages/ReferralPage";
import Home from "@/pages/home/home";
import Settings from "@/pages/settings/settings";
import Club from "@/pages/club/club";
import Friends from "@/pages/friends/friends";
import Airdrop from "@/pages/airdrop/airdrop";
import Matches from "@/pages/matches/matches";
import LeaderBoard from "@/pages/leaderboard/leaderboard";

interface Route {
  path: string;
  Component: ComponentType;
  title?: string;
  icon?: JSX.Element;
}

export const routes: Route[] = [
  { path: "/settings/*", Component: Settings },
  { path: "/language", Component: LanguagePage },
  { path: "/referral", Component: ReferralPage },
  { path: "/", Component: Home },
  { path: "/club", Component: Club, title: "Club" },
  { path: "/bet", Component: BetPage, title: "Bet" },
  { path: "/friends", Component: Friends, title: "Friends" },
  { path: "/earn", Component: EarnPage, title: "Earn" },
  { path: "/airdrop", Component: Airdrop, title: "AirDrop" },
  { path: "/matches", Component: Matches, title: "Matches" },
  { path: "/leaderboard", Component: LeaderBoard, title: "LeaderBoard" },
];
