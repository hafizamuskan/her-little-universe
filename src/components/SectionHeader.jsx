export default function SectionHeader({ title, sub, color }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
      <h2
        className="section-title"
        style={color ? { color } : undefined}
      >
        {title}
      </h2>
      <p className="section-sub">{sub}</p>
    </div>
  );
}
