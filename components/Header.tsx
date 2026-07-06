"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";

export function Header() {
  const state = useStore();
  const { credits, reputation } = state.user;
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark">R</span>
          Rooted
        </Link>
        <div className="wallet">
          <span className="chip" title="Read credits — earn by reviewing, spend to unlock reviews outside your building">
            🔓 <b>{credits}</b> credits
          </span>
          <span className="chip rep" title="Reputation — earned trust from verified reviews and peer accuracy votes">
            ★ <b>{reputation}</b> rep
          </span>
        </div>
      </div>
    </header>
  );
}
