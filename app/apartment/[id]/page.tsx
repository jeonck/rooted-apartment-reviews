"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  useStore,
  summarize,
  reviewsFor,
  isResident,
  canRead,
  unlockReview,
  rateReview,
} from "@/lib/store";
import { CATEGORIES } from "@/lib/types";
import { ReviewCard } from "@/components/ReviewCard";
import { SubmitReviewModal } from "@/components/SubmitReviewModal";
import { Stars } from "@/components/Stars";
import { TrustRing } from "@/components/TrustRing";

export default function ApartmentPage() {
  const params = useParams<{ id: string }>();
  const state = useStore();
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const apt = state.apartments.find((a) => a.id === params.id);
  const reviews = useMemo(
    () => (apt ? reviewsFor(state, apt.id) : []),
    [state, apt]
  );
  const summary = useMemo(() => summarize(reviews), [reviews]);

  if (!apt) {
    return (
      <div className="empty" style={{ marginTop: 40 }}>
        Building not found. <Link href="/" style={{ color: "var(--brand)" }}>Back to list</Link>
      </div>
    );
  }

  const resident = isResident(state, apt.id);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  return (
    <>
      <div
        className="detail-cover"
        style={{
          background: `linear-gradient(135deg, hsl(${apt.imageHue} 55% 30%), hsl(${
            (apt.imageHue + 40) % 360
          } 60% 20%))`,
        }}
      />
      <div className="detail-head">
        <div>
          <h1>{apt.name}</h1>
          <div className="addr">
            {apt.address} · {apt.city} · {apt.units} units
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {resident && <span className="resident-badge">✓ Verified resident</span>}
          <button className="btn primary" onClick={() => setShowModal(true)}>
            + Write a verified review
          </button>
        </div>
      </div>

      {summary ? (
        <>
          <div
            className="cat-grid"
            style={{ marginTop: 20, display: "grid" }}
          >
            <div
              style={{
                gridColumn: "1 / -1",
                display: "flex",
                alignItems: "center",
                gap: 22,
                flexWrap: "wrap",
                borderBottom: "1px solid var(--border)",
                paddingBottom: 14,
                marginBottom: 4,
              }}
            >
              <TrustRing value={summary.trust} />
              <div>
                <Stars value={summary.overall} />
                <div className="meta-mini">
                  {summary.reviewCount} reviews · {summary.verifiedCount} location-verified
                </div>
              </div>
            </div>
            {CATEGORIES.map((c) => {
              const v = summary.categories[c.key];
              return (
                <div className="cat-row" key={c.key}>
                  <div className="cat-top">
                    <span>{c.label}</span>
                    <b>{v.toFixed(1)}</b>
                  </div>
                  <div className="cat-bar">
                    <i style={{ width: `${(v / 5) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="empty" style={{ marginTop: 20 }}>
          No reviews yet. If you live here, be the first verified voice.
        </div>
      )}

      <div className="section-head">
        <h2>Resident reviews</h2>
        {!resident && (
          <span className="count">
            🔓 Unlock costs 1 credit each · you have {state.user.credits}
          </span>
        )}
      </div>

      <div className="reviews">
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            readable={canRead(state, review)}
            canVote={resident && review.authorId !== state.user.id}
            userId={state.user.id}
            credits={state.user.credits}
            onUnlock={() => {
              const ok = unlockReview(review.id);
              flash(ok ? "Unlocked — 1 credit spent" : "Not enough credits");
            }}
            onVote={(kind) => rateReview(review.id, kind)}
          />
        ))}
      </div>

      <Link href="/" className="back-link">
        ← All buildings
      </Link>

      {showModal && (
        <SubmitReviewModal
          apt={apt}
          onClose={() => setShowModal(false)}
          onDone={() => {
            setShowModal(false);
            flash("Review posted · +3 credits, +10 rep");
          }}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
