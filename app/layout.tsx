import "./style.css";
import localFont from "next/font/local";
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--inter",
});
const noto = localFont({
  src: "../node_modules/@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--noto",
});

import { base } from "../data";
export const metadata = {
  metadataBase: new URL(base),
  title: { default: "SevaSetu", template: "%s | SevaSetu" },
  description:
    "Explore Central and Uttar Pradesh online services in Hindi and English. Find official applications, document downloads and tracking portals.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable + " " + noto.variable}>{children}</body>
    </html>
  );
}
