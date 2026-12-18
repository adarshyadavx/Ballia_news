"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { UserRound } from "lucide-react";
import { inApp } from "@/components/ads/in-app";

// "My account" icon for the top bar. Only inside the Android app; the website has no sign-in.
export function AccountLink() {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(inApp()), []);
  if (!show) return null;
  return (
    <Link href="/account" aria-label="मेरा खाता / My account" title="मेरा खाता / My account"
      className="inline-flex size-9 items-center justify-center rounded-full border text-foreground/80 transition-colors hover:border-foreground/25 hover:bg-muted hover:text-foreground active:scale-95">
      <UserRound size={17} strokeWidth={1.75} />
    </Link>
  );
}
