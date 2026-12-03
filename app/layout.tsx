import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Atelis Vintage — Mystery Box vintage",
  description: "Mystery box vintage 100% originali. Valore garantito.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="it"><body>{children}</body></html>;
}