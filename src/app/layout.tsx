import React from "react";

import "./globals.css";

// Pass-through root layout: `[locale]/layout.tsx` and `playground/layout.tsx`
// each render their own <html>, so nesting a second <html> here caused a
// hydration mismatch on `lang`.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
