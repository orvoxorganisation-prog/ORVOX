import type { ResultSet } from "./types";

/** Published results + adjudicator notes. */
export const resultSets: ResultSet[] = [
  {
    eventSlug: "debate-championship-2026",
    eventTitle: "Debate Championship 2026",
    season: "S03",
    roundLabel: "Online Qualifier · Room 3",
    decidedAt: "2026-06-06T19:40:00+05:30",
    motion: "This House would ban political advertising on social media.",
    standings: [
      { rank: 1, team: "Team Alpha", members: ["Anaya R.", "Devansh K."], school: "Cathedral & John Connon", score: 89, status: "advanced" },
      { rank: 2, team: "Team Beta", members: ["Ira S.", "Mohit P."], school: "Dhirubhai Ambani Intl.", score: 86, status: "advanced" },
      { rank: 3, team: "Team Gamma", members: ["Rhea M.", "Aryan T."], school: "The Doon School", score: 84, status: "eliminated" },
      { rank: 4, team: "Team Delta", members: ["Kabir N.", "Sara V."], school: "Bishop Cotton", score: 80, status: "eliminated" },
    ],
    judgeNotes: [
      {
        by: "Ishaan Verma",
        role: "Chair · Room 3",
        points: [
          "Strong arguments and well-structured points from the opening half.",
          "Excellent use of evidence, especially the comparative on ad-spend.",
          "Work on rebuttal clarity; weigh the clash before you answer it.",
        ],
      },
      {
        by: "Ananya Rao",
        role: "Panellist · Room 3",
        points: [
          "Closing teams found real extension rather than restating the bench.",
          "Watch the protected minutes; two POIs landed inside them.",
        ],
      },
    ],
  },
  {
    eventSlug: "youth-parliament",
    eventTitle: "Youth Parliament",
    season: "S03",
    roundLabel: "Committee on Climate · Final vote",
    decidedAt: "2026-06-05T16:10:00+05:30",
    motion: "Resolution 2/A — a national framework for student climate councils.",
    standings: [
      { rank: 1, team: "Delegate · Norway", members: ["Tanvi B."], school: "Greenwood High", score: 94, status: "champion" },
      { rank: 2, team: "Delegate · Brazil", members: ["Arnav D."], school: "St. Joseph's", score: 90, status: "advanced" },
      { rank: 3, team: "Delegate · Kenya", members: ["Nisha R."], school: "Inventure Academy", score: 88, status: "advanced" },
      { rank: 4, team: "Delegate · Japan", members: ["Veer S."], school: "NPS Indiranagar", score: 85, status: "eliminated" },
    ],
    judgeNotes: [
      {
        by: "Ananya Rao",
        role: "Secretary-General",
        points: [
          "Norway carried the bloc without steamrolling the smaller delegations.",
          "Best Delegate for diplomacy under a hostile press corps.",
          "Brazil's amendment saved the resolution in the final caucus.",
        ],
      },
    ],
  },
  {
    eventSlug: "debate-championship-2025",
    eventTitle: "Debate Championship",
    season: "S02",
    roundLabel: "Grand Final · Mumbai",
    decidedAt: "2025-07-13T20:30:00+05:30",
    motion: "This House believes ambition is overrated.",
    standings: [
      { rank: 1, team: "Loop", members: ["Anaya R.", "Kabir S."], school: "Cathedral & John Connon", score: 92, status: "champion" },
      { rank: 2, team: "Verse", members: ["Meher S.", "Aditya N."], school: "La Martiniere", score: 90, status: "advanced" },
      { rank: 3, team: "Quorum", members: ["Riya K.", "Ishaan V."], school: "Mayo College", score: 87, status: "advanced" },
      { rank: 4, team: "Margin", members: ["Tara P.", "Veer M."], school: "Welham Boys", score: 84, status: "advanced" },
    ],
    judgeNotes: [
      {
        by: "ORVOX Adjudication Panel",
        role: "Grand Final · 7 judges",
        points: [
          "A 5–2 split decision after the closest weighing of the season.",
          "Loop won on the comparative: who is harmed first, and how badly.",
          "Verse's framing was the cleaner setup; it lost on impact, not logic.",
        ],
      },
    ],
  },
];
