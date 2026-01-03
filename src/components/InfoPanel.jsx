function InfoPanel({ info }) {
  if (!info) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 50,
        left: 20,
        width: "320px",
        background: "rgba(0, 0, 0, 0.75)",
        color: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.5)",
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        backdropFilter: "blur(5px)",
        transition: "all 0.3s ease",
      }}
    >
      <h3 style={{ marginBottom: "10px", fontSize: "1.3em", color: "#ff4d4d" }}>
        {info.name}
      </h3>
      <p style={{ lineHeight: "1.5", fontSize: "0.95em" }}>{info.description}</p>
    </div>
  );
}

export default InfoPanel;
