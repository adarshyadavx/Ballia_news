import { Suspense } from "react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { AccountView } from "./account-view";

export const metadata: Metadata = { ...pageMeta("मेरा खाता", "बलिया न्यूज़ खाता और सहेजी गई खबरें", "/account"), robots: { index: false } };

export default function AccountPage() {
  return <Suspense fallback={null}><AccountView /></Suspense>;
}
