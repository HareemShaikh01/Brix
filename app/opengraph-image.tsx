import { ImageResponse } from "next/og";

export const alt =
  "BRIX — Construction Management. Without the Complexity.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#202B35",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", color: "#FFFFFF", fontSize: "52px", fontWeight: 700 }}>
            <div>BR</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", margin: "0 10px" }}>
              <div style={{ width: "26px", height: "16px", backgroundColor: "#C47745" }} />
              <div style={{ width: "26px", height: "16px", backgroundColor: "#C47745" }} />
              <div style={{ width: "26px", height: "16px", backgroundColor: "#C47745" }} />
            </div>
            <div>X</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              width: "120px",
              height: "8px",
              backgroundColor: "#C47745",
              borderRadius: "4px",
              marginBottom: "32px",
            }}
          />
          <div
            style={{
              color: "#FFFFFF",
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: "900px",
            }}
          >
            Construction Management.
          </div>
          <div
            style={{
              color: "#D8CEC3",
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.15,
            }}
          >
            Without the Complexity.
          </div>
        </div>

        <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "26px" }}>
          AI-powered construction site intelligence · In development
        </div>
      </div>
    ),
    size,
  );
}
