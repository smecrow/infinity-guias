import { ImageResponse } from "next/og";

export const alt = "InfinityGO Guias";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#ffffff",
          color: "#0f172a",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: "72px",
          width: "100%",
        }}
      >
        <div style={{ borderLeft: "18px solid #c2410c", display: "flex", flexDirection: "column", paddingLeft: "48px" }}>
          <div style={{ color: "#c2410c", fontSize: 42, fontWeight: 800 }}>INFINITYGO</div>
          <div style={{ fontSize: 76, fontWeight: 800, marginTop: 20 }}>Guias e tutoriais</div>
          <div style={{ color: "#475569", fontSize: 34, marginTop: 24 }}>Aplicativos e serviços em passos simples.</div>
        </div>
      </div>
    ),
    size,
  );
}
