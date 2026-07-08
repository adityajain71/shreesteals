import { redirect } from "next/navigation";

// Redirect the old /quote route to /contact
export default function QuoteRedirect() {
  redirect("/contact");
}
