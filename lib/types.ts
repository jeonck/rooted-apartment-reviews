// Core domain types for Rooted — resident-verified apartment reviews.

export type CategoryKey =
  | "management"
  | "maintenance"
  | "noise"
  | "safety"
  | "value";

export const CATEGORIES: { key: CategoryKey; label: string; hint: string }[] = [
  { key: "management", label: "Management", hint: "Responsiveness & fairness of the office" },
  { key: "maintenance", label: "Maintenance", hint: "Speed & quality of repairs" },
  { key: "noise", label: "Noise", hint: "Walls, neighbors, street" },
  { key: "safety", label: "Safety", hint: "Building & neighborhood security" },
  { key: "value", label: "Value", hint: "Rent vs. what you actually get" },
];

export type CategoryRatings = Record<CategoryKey, number>; // 1..5 each

export interface Apartment {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  units: number;
  imageHue: number; // for the generated cover gradient
}

export interface Review {
  id: string;
  apartmentId: string;
  authorId: string;
  authorHandle: string;
  createdAt: number;
  ratings: CategoryRatings;
  body: string;
  // Residency verification captured at submit time.
  verified: boolean; // passed on-site location check
  distanceMeters: number; // how far from the building at submit time
  // Peer signals from other residents of the SAME building.
  accuracyUp: string[]; // userIds who marked "accurate"
  accuracyDown: string[]; // userIds who marked "inaccurate"
  helpfulUp: string[]; // userIds who marked "helpful"
}

export interface User {
  id: string;
  handle: string;
  credits: number; // spendable — 1 credit unlocks 1 out-of-building review
  reputation: number; // earned trust, not spendable
  reviewCount: number;
  // apartmentIds this user has verified residency for (via a verified review)
  residentOf: string[];
  unlockedReviewIds: string[]; // reviews this user has spent credits to read
}

export interface AppState {
  apartments: Apartment[];
  reviews: Review[];
  user: User;
  seededVersion: number;
}
