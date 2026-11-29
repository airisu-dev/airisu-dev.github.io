import type { ReactNode } from "react";
import { apps } from "@/lib/site";

export const dynamicParams = false;

// Applies to /<lang>/<app>/, /<lang>/<app>/privacy/ and /<lang>/<app>/report/.
export function generateStaticParams() {
  return apps.map((app) => ({ app }));
}

export default function AppLayout({ children }: { children: ReactNode }) {
  return children;
}
