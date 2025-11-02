import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function RegisterPage() {
  redirect(process.env.NEXT_PUBLIC_APP_URL + "/auth/register" || "http://localhost:3000/auth/register");
}
