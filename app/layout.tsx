import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Rooted — Resident-verified apartment reviews",
  description:
    "Reviews only from people who actually live there. Location-verified, peer-rated, and gated by give-to-get so the honest signal wins.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container">
            <span>Rooted · MVP demo</span>
            <span className="footer-note">
              Data lives in your browser. Location checks use your device GPS.
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
