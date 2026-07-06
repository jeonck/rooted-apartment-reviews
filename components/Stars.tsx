export function Stars({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {"★".repeat(full)}
      <span style={{ color: "#3a4757" }}>{"★".repeat(5 - full)}</span>
      <span className="val">{value.toFixed(1)}</span>
    </span>
  );
}
