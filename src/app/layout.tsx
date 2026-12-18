import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
export const metadata: Metadata = {
  title: "8i 3D Market | 3D Printable Designs",
  description: "Discover, buy and sell original 3D printable STL and 3MF designs.",
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><Script src="https://sdk.minepi.com/pi-sdk.js" strategy="beforeInteractive" />{children}</body></html>;
}
