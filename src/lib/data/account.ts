import type { Account } from "./types";

/** Demo participant account powering the dashboard surfaces. */
export const account: Account = {
  name: "Aarav Mehta",
  handle: "@aarav",
  school: "Cathedral & John Connon",
  city: "Mumbai",
  joinedSeason: "S02",
  avatarAccent: "teal",
  registrations: [
    {
      eventSlug: "debate-championship-2026",
      registeredAt: "2026-05-29T11:20:00+05:30",
      status: "confirmed",
      nextRound: { label: "Round 1 · Opening", date: "2026-07-11T10:00:00+05:30" },
    },
    {
      eventSlug: "youth-parliament",
      registeredAt: "2026-06-02T09:05:00+05:30",
      status: "confirmed",
      nextRound: { label: "Committee briefing", date: "2026-06-20T09:00:00+05:30" },
    },
  ],
  announcements: [
    {
      id: "ann_schedule_01",
      type: "schedule",
      title: "Debate Championship — Round 1 time confirmed",
      body: "Online qualifiers open 11 July at 10:00 AM IST. Motions release at 9:00 AM.",
      date: "2026-06-07T18:30:00+05:30",
      href: "/events/debate-championship-2026",
    },
    {
      id: "ann_result_01",
      type: "result",
      title: "Your qualifier result is live",
      body: "Room 3 results and panel feedback have been published.",
      date: "2026-06-06T19:45:00+05:30",
      href: "/results/debate-championship-2026",
    },
    {
      id: "ann_reminder_01",
      type: "reminder",
      title: "Youth Parliament — position paper due",
      body: "Submit your position paper by 14 June, 11:59 PM IST.",
      date: "2026-06-05T08:00:00+05:30",
      href: "/events/youth-parliament",
    },
  ],
  achievements: [
    { id: "ach_first", title: "First round", detail: "Walked into your first ORVOX room", date: "2025-07-11T00:00:00+05:30", accent: "teal", earned: true },
    { id: "ach_quarter", title: "Quarter-finalist", detail: "Broke to the last 8 · S02 Championship", date: "2025-07-13T00:00:00+05:30", accent: "yellow", earned: true },
    { id: "ach_speaker", title: "Top speaker", detail: "Best individual score · Qualifier Room 3", date: "2026-06-06T00:00:00+05:30", accent: "rose", earned: true },
    { id: "ach_byline", title: "On the wall", detail: "Op-Ed Sprint byline published", date: "2026-04-02T00:00:00+05:30", accent: "stage", earned: true },
    { id: "ach_finalist", title: "Finalist", detail: "Reach a grand final this season", date: "", accent: "yellow", earned: false },
    { id: "ach_champion", title: "Champion", detail: "Win an ORVOX championship", date: "", accent: "yellow", earned: false },
  ],
  stats: { rounds: 18, events: 5, bestRank: 4, speakerAvg: 78.5 },
};
