import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
        paddingRight: "2px",
        paddingBottom: "2px",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#729EA1",
          borderRadius: "8px",
          border: "2px solid #334155",
          boxShadow: "2px 2px 0px 0px #334155",
          fontSize: "17px",
        }}
      >
        🎓
      </div>
    </div>,
    {
      ...size,
    },
  );
}
