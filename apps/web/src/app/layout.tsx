import type { ReactNode } from "react";

export const metadata = {
  title: "Agent Platform",
  description: "Self-hosted agent + workflow orchestration",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, -apple-system, sans-serif",
          margin: 0,
          padding: 0,
          background: "#0b0d10",
          color: "#e7eaee",
        }}
      >
        {children}
      </body>
    </html>
  );
}
