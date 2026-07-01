import type { JudgeProfile, ScoreCategory } from "./types";

/** The four-band ORVOX rubric used across every adjudication screen. */
export const scoreCategories: ScoreCategory[] = [
  { key: "content", label: "Content", hint: "Quality of arguments, clarity, depth", max: 5 },
  { key: "style", label: "Style", hint: "Delivery, fluency, confidence", max: 5 },
  { key: "strategy", label: "Strategy", hint: "Logic, organization, rebuttal", max: 5 },
  { key: "impact", label: "Overall Impact", hint: "Overall effectiveness", max: 5 },
];

/** Demo adjudicator powering the judge portal. */
export const judgeProfile: JudgeProfile = {
  name: "Ananya Rao",
  handle: "@ananya",
  accreditation: "Accredited · National panel",
  roundsJudged: 47,
  rounds: [
    {
      id: "rnd_r2_room3",
      eventTitle: "Debate Championship 2026",
      season: "S03",
      roundLabel: "Round 2 · Room 3",
      room: "Room 3",
      motion: "This House would ban political advertising on social media.",
      startsAt: "2026-06-08T14:00:00+05:30",
      status: "scoring",
      teamA: { name: "Team Alpha", school: "Cathedral & John Connon" },
      teamB: { name: "Team Beta", school: "Dhirubhai Ambani Intl." },
      categories: scoreCategories,
    },
    {
      id: "rnd_r2_room5",
      eventTitle: "Debate Championship 2026",
      season: "S03",
      roundLabel: "Round 2 · Room 5",
      room: "Room 5",
      motion: "This House would ban political advertising on social media.",
      startsAt: "2026-06-08T14:00:00+05:30",
      status: "assigned",
      teamA: { name: "Team Gamma", school: "The Doon School" },
      teamB: { name: "Team Delta", school: "Bishop Cotton" },
      categories: scoreCategories,
    },
    {
      id: "rnd_r1_room3",
      eventTitle: "Debate Championship 2026",
      season: "S03",
      roundLabel: "Round 1 · Room 3",
      room: "Room 3",
      motion: "This House would lower the voting age to sixteen.",
      startsAt: "2026-06-08T10:00:00+05:30",
      status: "submitted",
      teamA: { name: "Team Alpha", school: "Cathedral & John Connon" },
      teamB: { name: "Team Echo", school: "La Martiniere" },
      categories: scoreCategories,
    },
  ],
};
