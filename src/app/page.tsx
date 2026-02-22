import { redirect } from "next/navigation";

export default function Home() {
  // Middleware should catch the root path '/' and redirect before reaching here,
  // but just in case, we do a fallback redirect to the login page.
  redirect("/login");
}
