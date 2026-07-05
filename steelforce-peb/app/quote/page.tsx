import type { Metadata } from "next";
import QuotePage from "./QuoteClient";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Submit your technical drawings and project specifications for a comprehensive engineering assessment and competitive structural steel quote from SteelForce Fabrication.",
};

export default function QuotePageWrapper() {
  return <QuotePage />;
}
