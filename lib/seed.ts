import { Apartment, Review, CategoryRatings } from "./types";

// Beachhead city for the MVP: Austin, TX. Coordinates are approximate,
// real building locations so the on-site verification loop is demonstrable.
export const SEED_APARTMENTS: Apartment[] = [
  {
    id: "apt-northgate",
    name: "Northgate Lofts",
    address: "1801 E 6th St",
    city: "Austin, TX",
    lat: 30.2632,
    lng: -97.7223,
    units: 220,
    imageHue: 205,
  },
  {
    id: "apt-barton",
    name: "Barton Springs Residences",
    address: "1500 Barton Springs Rd",
    city: "Austin, TX",
    lat: 30.2637,
    lng: -97.7699,
    units: 340,
    imageHue: 150,
  },
  {
    id: "apt-mueller",
    name: "The Mueller Collective",
    address: "4550 Mueller Blvd",
    city: "Austin, TX",
    lat: 30.2967,
    lng: -97.7051,
    units: 410,
    imageHue: 25,
  },
  {
    id: "apt-domain",
    name: "Domain Skyline",
    address: "11500 Domain Dr",
    city: "Austin, TX",
    lat: 30.4009,
    lng: -97.7211,
    units: 285,
    imageHue: 270,
  },
  {
    id: "apt-southcongress",
    name: "SoCo Terrace",
    address: "1200 S Congress Ave",
    city: "Austin, TX",
    lat: 30.2489,
    lng: -97.7501,
    units: 160,
    imageHue: 340,
  },
];

const r = (
  management: number,
  maintenance: number,
  noise: number,
  safety: number,
  value: number
): CategoryRatings => ({ management, maintenance, noise, safety, value });

let n = 0;
const rid = () => `seed-rev-${++n}`;
const daysAgo = (d: number) => Date.now() - d * 86400000;

export const SEED_REVIEWS: Review[] = [
  {
    id: rid(),
    apartmentId: "apt-northgate",
    authorId: "u-seed-1",
    authorHandle: "sixth_st_dweller",
    createdAt: daysAgo(12),
    ratings: r(4, 3, 2, 4, 3),
    body:
      "Location is unbeatable if you want to walk everywhere, but the East 6th nightlife means Thursday–Saturday are loud until 2am. Office is responsive during business hours. Package theft was an issue until they added lockers.",
    verified: true,
    distanceMeters: 34,
    accuracyUp: ["u-seed-2", "u-seed-3"],
    accuracyDown: [],
    helpfulUp: ["u-seed-2", "u-seed-3", "u-seed-4"],
  },
  {
    id: rid(),
    apartmentId: "apt-northgate",
    authorId: "u-seed-2",
    authorHandle: "quietfloor7",
    createdAt: daysAgo(40),
    ratings: r(3, 2, 2, 4, 3),
    body:
      "Maintenance tickets take 4–5 days even for AC in July, which is rough here. If you can get a unit facing the courtyard the noise is manageable. Rent went up 9% at renewal.",
    verified: true,
    distanceMeters: 12,
    accuracyUp: ["u-seed-1"],
    accuracyDown: [],
    helpfulUp: ["u-seed-1", "u-seed-5"],
  },
  {
    id: rid(),
    apartmentId: "apt-barton",
    authorId: "u-seed-3",
    authorHandle: "greenbelt_runner",
    createdAt: daysAgo(6),
    ratings: r(5, 4, 4, 4, 3),
    body:
      "Steps from the greenbelt and Barton Springs pool. Management here actually follows up — I had a leak fixed same day. You pay a premium for the location but the quiet is real once you're off the road-facing units.",
    verified: true,
    distanceMeters: 51,
    accuracyUp: ["u-seed-6"],
    accuracyDown: [],
    helpfulUp: ["u-seed-6", "u-seed-1", "u-seed-2"],
  },
  {
    id: rid(),
    apartmentId: "apt-mueller",
    authorId: "u-seed-4",
    authorHandle: "mueller_mom",
    createdAt: daysAgo(20),
    ratings: r(4, 4, 5, 5, 4),
    body:
      "Best pick if you have kids. Walkable parks, farmers market on Sundays, very safe feeling at night. Walls are thick — I never hear neighbors. Only gripe is guest parking is a nightmare.",
    verified: true,
    distanceMeters: 22,
    accuracyUp: ["u-seed-5", "u-seed-6"],
    accuracyDown: [],
    helpfulUp: ["u-seed-5", "u-seed-6", "u-seed-1"],
  },
  {
    id: rid(),
    apartmentId: "apt-mueller",
    authorId: "u-seed-5",
    authorHandle: "wfh_dad",
    createdAt: daysAgo(3),
    ratings: r(3, 3, 5, 5, 3),
    body:
      "Quiet and safe, great for working from home. But the management company changed in the spring and communication got noticeably worse — expect slow email replies now.",
    verified: true,
    distanceMeters: 8,
    accuracyUp: ["u-seed-4"],
    accuracyDown: ["u-seed-6"],
    helpfulUp: ["u-seed-4"],
  },
  {
    id: rid(),
    apartmentId: "apt-domain",
    authorId: "u-seed-6",
    authorHandle: "north_commuter",
    createdAt: daysAgo(15),
    ratings: r(4, 4, 3, 4, 3),
    body:
      "Everything is new and the amenities (gym, pool, coworking) are genuinely nice. It's a shopping-mall lifestyle, not a neighborhood. Great if you commute north, painful if you work downtown.",
    verified: true,
    distanceMeters: 40,
    accuracyUp: ["u-seed-4"],
    accuracyDown: [],
    helpfulUp: ["u-seed-4", "u-seed-3"],
  },
  {
    id: rid(),
    apartmentId: "apt-southcongress",
    authorId: "u-seed-1",
    authorHandle: "sixth_st_dweller",
    createdAt: daysAgo(9),
    ratings: r(3, 3, 2, 3, 2),
    body:
      "You're paying for the SoCo address. Charm is real, but it's an older building — thin walls, street noise from tourists, and parking is tight. Management is friendly but stretched thin.",
    verified: true,
    distanceMeters: 63,
    accuracyUp: [],
    accuracyDown: [],
    helpfulUp: ["u-seed-3"],
  },
];
