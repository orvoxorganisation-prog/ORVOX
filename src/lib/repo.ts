/**
 * Repository layer. Callers depend on these async functions, never on the
 * seed modules directly. Today they resolve in-memory seed data; swapping to
 * Neon means changing only this file (see src/lib/db/client.ts + schema.sql).
 */
import { events } from "./data/events";
import { resources } from "./data/resources";
import { resultSets } from "./data/results";
import { account } from "./data/account";
import { judgeProfile } from "./data/judge";
import type {
  OrvoxEvent,
  Resource,
  ResultSet,
  Account,
  JudgeProfile,
  JudgeRound,
  Track,
  ResourceType,
} from "./data/types";

export async function getEvents(): Promise<OrvoxEvent[]> {
  return events;
}

export async function getUpcomingEvents(limit?: number): Promise<OrvoxEvent[]> {
  const list = events
    .filter((e) => e.status !== "closed")
    .sort((a, b) => +new Date(a.startDate) - +new Date(b.startDate));
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export async function getEventBySlug(slug: string): Promise<OrvoxEvent | null> {
  return events.find((e) => e.slug === slug) ?? null;
}

export async function getEventsByTrack(track: Track): Promise<OrvoxEvent[]> {
  return events.filter((e) => e.track === track);
}

export async function getEventSlugs(): Promise<string[]> {
  return events.map((e) => e.slug);
}

export async function getResources(filter?: {
  type?: ResourceType;
  track?: Track;
}): Promise<Resource[]> {
  let list = resources;
  if (filter?.type) list = list.filter((r) => r.type === filter.type);
  if (filter?.track) list = list.filter((r) => r.track === filter.track);
  return list;
}

export async function getFeaturedResource(): Promise<Resource | null> {
  return resources.find((r) => r.featured) ?? resources[0] ?? null;
}

export async function getResultSets(): Promise<ResultSet[]> {
  return [...resultSets].sort((a, b) => +new Date(b.decidedAt) - +new Date(a.decidedAt));
}

export async function getResultBySlug(slug: string): Promise<ResultSet | null> {
  return resultSets.find((r) => r.eventSlug === slug) ?? null;
}

export async function getAccount(): Promise<Account> {
  return account;
}

export async function getJudgeProfile(): Promise<JudgeProfile> {
  return judgeProfile;
}

export async function getJudgeRound(id: string): Promise<JudgeRound | null> {
  return judgeProfile.rounds.find((r) => r.id === id) ?? null;
}
