"use client";

import { Review, CATEGORIES } from "@/lib/types";

function timeAgo(ts: number) {
  const d = Math.floor((Date.now() - ts) / 86400000);
  if (d <= 0) return "today";
  if (d === 1) return "yesterday";
  if (d < 30) return `${d}d ago`;
  return `${Math.floor(d / 30)}mo ago`;
}

export function ReviewCard({
  review,
  readable,
  canVote,
  userId,
  credits,
  onUnlock,
  onVote,
}: {
  review: Review;
  readable: boolean;
  canVote: boolean; // resident of this building & not the author
  userId: string;
  credits: number;
  onUnlock: () => void;
  onVote: (kind: "accurate" | "inaccurate" | "helpful") => void;
}) {
  const isAuthor = review.authorId === userId;
  const accUp = review.accuracyUp.includes(userId);
  const accDown = review.accuracyDown.includes(userId);
  const helpful = review.helpfulUp.includes(userId);
  const accScore = review.accuracyUp.length - review.accuracyDown.length;

  return (
    <div className={`review ${readable ? "" : "locked"}`}>
      <div className="review-top">
        <div className="review-author">
          <span className="avatar">
            {review.authorHandle.slice(0, 1).toUpperCase()}
          </span>
          <span>
            {isAuthor ? "You" : review.authorHandle}
            {review.verified && (
              <span className="verified-tag" style={{ marginLeft: 8 }}>
                📍 Verified on-site · {review.distanceMeters}m
              </span>
            )}
          </span>
        </div>
        <span className="review-date">{timeAgo(review.createdAt)}</span>
      </div>

      {readable && (
        <div className="review-cats">
          {CATEGORIES.map((c) => (
            <span className="mini-cat" key={c.key}>
              {c.label} <b>{review.ratings[c.key]}</b>
            </span>
          ))}
        </div>
      )}

      <p className={`review-body ${readable ? "" : "blur"}`}>
        {readable
          ? review.body
          : "This resident's full review is hidden. Unlock it with a read credit — or write a verified review of your own building to earn more."}
      </p>

      {!readable && (
        <div className="lock-overlay">
          <span className="lk-text">
            🔒 <b>Locked</b> · costs 1 credit to read
          </span>
          <button
            className="btn primary sm"
            disabled={credits < 1}
            onClick={onUnlock}
          >
            {credits < 1 ? "Need 1 credit" : "Unlock · 1 credit"}
          </button>
        </div>
      )}

      {readable && (
        <div className="review-foot">
          {isAuthor ? (
            <span className="vote-hint">
              Your review · residents of this building rate its accuracy
            </span>
          ) : canVote ? (
            <>
              <button
                className={`vote-btn ${accUp ? "active" : ""}`}
                onClick={() => onVote("accurate")}
                title="This matches my experience living here"
              >
                ✓ Accurate
              </button>
              <button
                className={`vote-btn down ${accDown ? "active down" : ""}`}
                onClick={() => onVote("inaccurate")}
                title="This does not match reality here"
              >
                ✕ Off-base
              </button>
              <button
                className={`vote-btn ${helpful ? "active" : ""}`}
                onClick={() => onVote("helpful")}
                title="Useful to prospective renters"
              >
                👍 Helpful ({review.helpfulUp.length})
              </button>
              <span className="vote-hint">
                Accuracy score: {accScore >= 0 ? "+" : ""}
                {accScore}
              </span>
            </>
          ) : (
            <span className="vote-hint">
              {review.helpfulUp.length} found this helpful · accuracy{" "}
              {accScore >= 0 ? "+" : ""}
              {accScore} from residents
            </span>
          )}
        </div>
      )}
    </div>
  );
}
