export function TrustRing({ value }: { value: number }) {
  return (
    <div className="trust">
      <div className="ring" style={{ ["--v" as string]: value }}>
        <span>{value}</span>
      </div>
      <div>
        <small>Trust</small>
        <small style={{ color: "var(--text)", fontWeight: 700, fontSize: 12 }}>
          {value >= 75 ? "High" : value >= 50 ? "Solid" : "Building"}
        </small>
      </div>
    </div>
  );
}
