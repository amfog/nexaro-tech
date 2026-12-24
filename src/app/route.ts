// The bare domain goes to the English site. A route file, not a page: a page here needs a root layout, and the
// layout of this site lives in [locale] (24 Dec 2026, Next.js 16.5.3 security update).
import { redirect } from "next/navigation";

export function GET() {
  redirect("/en");
}
