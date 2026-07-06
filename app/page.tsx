"use client";

import { useMemo } from "react";
import { useStore, summarize, reviewsFor, isResident } from "@/lib/store";
import { ApartmentCard } from "@/components/ApartmentCard";

export default function HomePage() {
  const state = useStore();

  const cards = useMemo(
    () =>
      state.apartments.map((apt) => ({
        apt,
        summary: summarize(reviewsFor(state, apt.id)),
        resident: isResident(state, apt.id),
      })),
    [state]
  );

  const totalReviews = state.reviews.length;

  return (
    <>
      <section className="hero">
        <div className="pills">
          <span className="pill">📍 Location-verified authors</span>
          <span className="pill">🏘️ Rated by fellow residents</span>
          <span className="pill">🔓 Give-to-get access</span>
        </div>
        <h1>
          Apartment reviews from people who <span className="hl">actually live there</span>.
        </h1>
        <p className="sub">
          Every review on Rooted is written on-site by a GPS-verified resident and
          fact-checked by their neighbors. Write one verified review to earn credits,
          then unlock the honest inside story on any building. Starting in Austin, TX.
        </p>
      </section>

      <div className="section-head">
        <h2>Browse buildings</h2>
        <span className="count">
          {state.apartments.length} buildings · {totalReviews} reviews
        </span>
      </div>
      <div className="grid">
        {cards.map(({ apt, summary, resident }) => (
          <ApartmentCard key={apt.id} apt={apt} summary={summary} resident={resident} />
        ))}
      </div>

      <div className="section-head">
        <h2>How the trust loop works</h2>
      </div>
      <div className="how">
        <div className="how-card">
          <div className="num">1</div>
          <h4>Verify on-site</h4>
          <p>
            Open a building you live in and post a review. Your phone&apos;s GPS
            confirms you&apos;re physically there — no drive-by ratings, no bots.
          </p>
        </div>
        <div className="how-card">
          <div className="num">2</div>
          <h4>Earn credits</h4>
          <p>
            Each verified review pays you 3 read-credits and reputation. Reviews
            for your own building are always free to read.
          </p>
        </div>
        <div className="how-card">
          <div className="num">3</div>
          <h4>Unlock others</h4>
          <p>
            Spend 1 credit to read a review of any other building. Contributors
            get access; lurkers don&apos;t. That&apos;s what keeps the data flowing.
          </p>
        </div>
        <div className="how-card">
          <div className="num">4</div>
          <h4>Neighbors fact-check</h4>
          <p>
            Only verified residents of a building can mark its reviews accurate or
            off-base — so the trust score reflects ground truth, not outrage.
          </p>
        </div>
      </div>
    </>
  );
}
