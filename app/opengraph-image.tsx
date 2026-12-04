import { ImageResponse } from "next/og";

export const alt = "Mystic Icons Great Minds Play School & Day Care — Dwarka Mor, Delhi";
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
          justifyContent: "center",
          padding: "70px 80px",
          background: "#FFEFD2",
          color: "#171717",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", right: -80, top: -80, width: 380, height: 380, borderRadius: 999, background: "#6AB0AF", display: "flex" }} />
        <div style={{ position: "absolute", right: 140, bottom: -120, width: 300, height: 300, borderRadius: 999, background: "#FA699E", display: "flex" }} />
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 24px",
            borderRadius: 999,
            border: "4px solid #171717",
            background: "#fff",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          Play School &amp; Day Care · Dwarka Mor, Delhi
        </div>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, marginTop: 36, color: "#2b6968" }}>Mystic Icons</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, lineHeight: 1 }}>Great Minds</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 28, color: "#444444" }}>
          Little Steps. Big Dreams.
        </div>
        <div style={{ display: "flex", marginTop: 40, gap: 16 }}>
          <div style={{ display: "flex", padding: "14px 28px", borderRadius: 999, background: "#4ADD82", border: "4px solid #171717", fontSize: 28, fontWeight: 800 }}>
            Admissions Open for Enquiry
          </div>
          <div style={{ display: "flex", padding: "14px 28px", borderRadius: 999, background: "#fff", border: "4px solid #171717", fontSize: 28, fontWeight: 700 }}>
            4.9/5 Google Rating · 42 Reviews
          </div>
        </div>
      </div>
    ),
    size,
  );
}
