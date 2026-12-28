import type { Metadata } from "next";
import GauRungPrivacyPage from "./page-client";

export const metadata: Metadata = {
  title: "Gau Rung privacy policy",
  description: "How the Gau Rung Android game handles your data.",
  alternates: { canonical: "/gaurung/privacy" },
};

export default function Page() {
  return <GauRungPrivacyPage />;
}
