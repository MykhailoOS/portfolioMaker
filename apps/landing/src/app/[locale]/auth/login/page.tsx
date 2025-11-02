import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  redirect(process.env.NEXT_PUBLIC_APP_URL + "/auth/login" || "http://localhost:3000/auth/login");
}
