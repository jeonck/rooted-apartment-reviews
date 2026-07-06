"use client";

import { useState } from "react";
import { Apartment, CATEGORIES, CategoryRatings } from "@/lib/types";
import { distanceMeters, ONSITE_RADIUS_METERS } from "@/lib/geo";
import { submitReview } from "@/lib/store";

type GeoState =
  | { kind: "idle" }
  | { kind: "checking" }
  | { kind: "ok"; distance: number }
  | { kind: "too-far"; distance: number }
  | { kind: "error"; message: string };

const DEFAULT_RATINGS: CategoryRatings = {
  management: 4,
  maintenance: 4,
  noise: 3,
  safety: 4,
  value: 3,
};

export function SubmitReviewModal({
  apt,
  onClose,
  onDone,
}: {
  apt: Apartment;
  onClose: () => void;
  onDone: () => void;
}) {
  const [geo, setGeo] = useState<GeoState>({ kind: "idle" });
  const [demo, setDemo] = useState(false);
  const [ratings, setRatings] = useState<CategoryRatings>(DEFAULT_RATINGS);
  const [body, setBody] = useState("");

  const verified = geo.kind === "ok" || demo;
  const distance = geo.kind === "ok" ? geo.distance : demo ? 12 : -1;
  const canSubmit = verified && body.trim().length >= 20;

  function checkLocation() {
    if (!("geolocation" in navigator)) {
      setGeo({ kind: "error", message: "This device has no geolocation." });
      return;
    }
    setGeo({ kind: "checking" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const d = distanceMeters(
          pos.coords.latitude,
          pos.coords.longitude,
          apt.lat,
          apt.lng
        );
        if (d <= ONSITE_RADIUS_METERS) setGeo({ kind: "ok", distance: d });
        else setGeo({ kind: "too-far", distance: d });
      },
      (err) => setGeo({ kind: "error", message: err.message }),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  function handleSubmit() {
    if (!canSubmit) return;
    submitReview({
      apartmentId: apt.id,
      ratings,
      body,
      verified,
      distanceMeters: distance < 0 ? 0 : distance,
    });
    onDone();
  }

  const dotClass =
    geo.kind === "ok" || demo
      ? "ok"
      : geo.kind === "checking"
      ? "pending"
      : geo.kind === "too-far" || geo.kind === "error"
      ? "bad"
      : "";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Review {apt.name}</h2>
        <p className="modal-sub">
          Only verified residents can post. We confirm you&apos;re physically at{" "}
          {apt.address} right now.
        </p>

        <div className="geo-box">
          <div className="geo-status">
            <span className={`dot ${dotClass}`} />
            <span>
              {demo
                ? "Demo mode — simulating on-site presence (12m)"
                : geo.kind === "idle"
                ? "Location not verified yet"
                : geo.kind === "checking"
                ? "Checking your location…"
                : geo.kind === "ok"
                ? `Verified on-site · ${geo.distance}m from the building`
                : geo.kind === "too-far"
                ? `Too far — you're ${geo.distance}m away (need ≤ ${ONSITE_RADIUS_METERS}m)`
                : `Location error: ${geo.message}`}
            </span>
          </div>
          <div className="geo-actions">
            <button className="btn sm" onClick={checkLocation} disabled={geo.kind === "checking"}>
              📍 Use my location
            </button>
          </div>
          <label className="demo-toggle">
            <input
              type="checkbox"
              checked={demo}
              onChange={(e) => setDemo(e.target.checked)}
            />
            Demo override — simulate being on-site (this apartment is in Austin, TX)
          </label>
        </div>

        <div className="field">
          <label>Rate what actually matters</label>
          {CATEGORIES.map((c) => (
            <div className="rate-row" key={c.key}>
              <span className="rl">
                {c.label}
                <small>{c.hint}</small>
              </span>
              <StarPicker
                value={ratings[c.key]}
                onChange={(v) =>
                  setRatings((r) => ({ ...r, [c.key]: v } as CategoryRatings))
                }
              />
            </div>
          ))}
        </div>

        <div className="field">
          <label>Your honest take (min 20 chars)</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="What would you tell a friend before they sign a lease here?"
          />
        </div>

        <div className="modal-actions">
          <button className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn primary" disabled={!canSubmit} onClick={handleSubmit}>
            {verified
              ? "Post review · +3 credits"
              : "Verify location to post"}
          </button>
        </div>
      </div>
    </div>
  );
}

function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <span className="star-pick">
      {[1, 2, 3, 4, 5].map((n) => (
        <i
          key={n}
          className={n <= value ? "on" : ""}
          onClick={() => onChange(n)}
          role="button"
          aria-label={`${n} stars`}
        >
          ★
        </i>
      ))}
    </span>
  );
}
