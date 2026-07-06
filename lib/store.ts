"use client";

import { useSyncExternalStore } from "react";
import { AppState, Review, CategoryRatings, CategoryKey, User } from "./types";
import { SEED_APARTMENTS, SEED_REVIEWS } from "./seed";

const STORAGE_KEY = "rooted:v1";
const SEED_VERSION = 1;

// Reward tuning
export const REWARD_CREDITS_PER_REVIEW = 3;
export const REWARD_REP_PER_REVIEW = 10;
export const UNLOCK_COST = 1;
export const REP_PER_ACCURATE_VOTE = 4;
export const REP_PER_HELPFUL_VOTE = 1;

function buildSeedState(): AppState {
  return {
    apartments: SEED_APARTMENTS,
    reviews: SEED_REVIEWS.map((r) => ({ ...r })),
    user: {
      id: "u-you",
      handle: "you",
      credits: 0,
      reputation: 0,
      reviewCount: 0,
      residentOf: [],
      unlockedReviewIds: [],
    },
    seededVersion: SEED_VERSION,
  };
}

let state: AppState = buildSeedState();
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore quota / private mode */
  }
}

function setState(next: AppState) {
  state = next;
  persist();
  emit();
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed && parsed.seededVersion === SEED_VERSION) {
        state = parsed;
      } else {
        persist(); // stale schema -> reset
      }
    } else {
      persist();
    }
  } catch {
    /* ignore */
  }
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!hydrated) hydrate();
  return () => listeners.delete(cb);
}

function getSnapshot() {
  return state;
}

export function useStore(): AppState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

// ---------- Actions ----------

export function submitReview(input: {
  apartmentId: string;
  ratings: CategoryRatings;
  body: string;
  verified: boolean;
  distanceMeters: number;
}) {
  const id = `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const review: Review = {
    id,
    apartmentId: input.apartmentId,
    authorId: state.user.id,
    authorHandle: state.user.handle,
    createdAt: Date.now(),
    ratings: input.ratings,
    body: input.body.trim(),
    verified: input.verified,
    distanceMeters: input.distanceMeters,
    accuracyUp: [],
    accuracyDown: [],
    helpfulUp: [],
  };

  const user: User = { ...state.user };
  user.reviewCount += 1;
  if (input.verified) {
    user.credits += REWARD_CREDITS_PER_REVIEW;
    user.reputation += REWARD_REP_PER_REVIEW;
    if (!user.residentOf.includes(input.apartmentId)) {
      user.residentOf = [...user.residentOf, input.apartmentId];
    }
  }

  setState({ ...state, reviews: [review, ...state.reviews], user });
  return review;
}

export function unlockReview(reviewId: string) {
  if (state.user.unlockedReviewIds.includes(reviewId)) return true;
  if (state.user.credits < UNLOCK_COST) return false;
  const user: User = {
    ...state.user,
    credits: state.user.credits - UNLOCK_COST,
    unlockedReviewIds: [...state.user.unlockedReviewIds, reviewId],
  };
  setState({ ...state, user });
  return true;
}

type VoteKind = "accurate" | "inaccurate" | "helpful";

export function rateReview(reviewId: string, kind: VoteKind) {
  const uid = state.user.id;
  let repDelta = 0;
  const reviews = state.reviews.map((r) => {
    if (r.id !== reviewId) return r;
    const next = { ...r, accuracyUp: [...r.accuracyUp], accuracyDown: [...r.accuracyDown], helpfulUp: [...r.helpfulUp] };
    const toggle = (arr: string[]) => {
      const i = arr.indexOf(uid);
      if (i >= 0) {
        arr.splice(i, 1);
        return -1;
      }
      arr.push(uid);
      return 1;
    };
    if (kind === "accurate") {
      // ensure exclusivity with inaccurate
      const di = next.accuracyDown.indexOf(uid);
      if (di >= 0) next.accuracyDown.splice(di, 1);
      repDelta += toggle(next.accuracyUp) * REP_PER_ACCURATE_VOTE;
    } else if (kind === "inaccurate") {
      const ui = next.accuracyUp.indexOf(uid);
      if (ui >= 0) {
        next.accuracyUp.splice(ui, 1);
        repDelta -= REP_PER_ACCURATE_VOTE;
      }
      toggle(next.accuracyDown);
    } else {
      repDelta += toggle(next.helpfulUp) * REP_PER_HELPFUL_VOTE;
    }
    return next;
  });

  // Reputation on the author is tracked globally only for the demo user's own reviews.
  let user = state.user;
  const target = state.reviews.find((r) => r.id === reviewId);
  if (target && target.authorId === state.user.id && repDelta !== 0) {
    user = { ...state.user, reputation: Math.max(0, state.user.reputation + repDelta) };
  }
  setState({ ...state, reviews, user });
}

export function resetDemo() {
  setState(buildSeedState());
}

// ---------- Selectors / derived ----------

export function canRead(state: AppState, review: Review): boolean {
  if (review.authorId === state.user.id) return true;
  if (state.user.residentOf.includes(review.apartmentId)) return true; // you live there
  return state.user.unlockedReviewIds.includes(review.id);
}

export function isResident(state: AppState, apartmentId: string): boolean {
  return state.user.residentOf.includes(apartmentId);
}

export interface ApartmentSummary {
  reviewCount: number;
  verifiedCount: number;
  overall: number; // 1..5
  categories: CategoryRatings;
  trust: number; // 0..100
}

export function summarize(reviews: Review[]): ApartmentSummary | null {
  if (reviews.length === 0) return null;
  const cats: CategoryKey[] = ["management", "maintenance", "noise", "safety", "value"];
  const sums: CategoryRatings = { management: 0, maintenance: 0, noise: 0, safety: 0, value: 0 };
  let verified = 0;
  let peerAccuracy = 0;
  for (const r of reviews) {
    for (const c of cats) sums[c] += r.ratings[c];
    if (r.verified) verified += 1;
    const votes = r.accuracyUp.length + r.accuracyDown.length;
    if (votes > 0) peerAccuracy += r.accuracyUp.length / votes;
  }
  const categories = { ...sums };
  for (const c of cats) categories[c] = round1(sums[c] / reviews.length);
  const overall = round1(
    cats.reduce((a, c) => a + categories[c], 0) / cats.length
  );

  // Trust score blends: sample size, verification rate, and peer-rated accuracy.
  const verifyRate = verified / reviews.length;
  const ratedReviews = reviews.filter((r) => r.accuracyUp.length + r.accuracyDown.length > 0).length;
  const accuracyRate = ratedReviews > 0 ? peerAccuracy / ratedReviews : 0.65; // neutral prior
  const volume = Math.min(1, reviews.length / 8); // saturates at 8 reviews
  const trust = Math.round(100 * (0.45 * verifyRate + 0.35 * accuracyRate + 0.2 * volume));

  return { reviewCount: reviews.length, verifiedCount: verified, overall, categories, trust };
}

export function reviewsFor(state: AppState, apartmentId: string): Review[] {
  return state.reviews
    .filter((r) => r.apartmentId === apartmentId)
    .sort((a, b) => b.createdAt - a.createdAt);
}

function round1(n: number) {
  return Math.round(n * 10) / 10;
}
