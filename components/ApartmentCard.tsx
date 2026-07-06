"use client";

import Link from "next/link";
import { Apartment } from "@/lib/types";
import { ApartmentSummary } from "@/lib/store";
import { TrustRing } from "./TrustRing";
import { Stars } from "./Stars";

export function ApartmentCard({
  apt,
  summary,
  resident,
}: {
  apt: Apartment;
  summary: ApartmentSummary | null;
  resident: boolean;
}) {
  return (
    <Link href={`/apartment/${apt.id}`} className="card">
      <div
        className="card-cover"
        style={{
          background: `linear-gradient(135deg, hsl(${apt.imageHue} 55% 32%), hsl(${
            (apt.imageHue + 40) % 360
          } 60% 22%))`,
        }}
      />
      <div className="card-body">
        <h3>
          {apt.name}
          {resident && (
            <span className="resident-badge" style={{ marginLeft: 8, fontSize: 10 }}>
              You live here
            </span>
          )}
        </h3>
        <div className="addr">
          {apt.address} · {apt.city}
        </div>
        {summary ? (
          <div className="card-metrics">
            <TrustRing value={summary.trust} />
            <div>
              <Stars value={summary.overall} />
              <div className="meta-mini">
                {summary.reviewCount} review{summary.reviewCount !== 1 && "s"} ·{" "}
                {summary.verifiedCount} verified
              </div>
            </div>
          </div>
        ) : (
          <div className="meta-mini">No reviews yet — be the first resident.</div>
        )}
      </div>
    </Link>
  );
}
