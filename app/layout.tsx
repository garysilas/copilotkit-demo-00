import type { Metadata } from "next";
import { Suspense } from "react";
import "@copilotkit/react-core/v2/styles.css";
import "./globals.css";
import { Providers } from "./providers";
export const metadata: Metadata = { title: "CopilotKit Demo", description: "A built-in CopilotKit agent with Next.js." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Suspense fallback={<p>Loading your workspace…</p>}><Providers>{children}</Providers></Suspense></body></html>;
}
