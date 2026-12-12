import { LoginForm } from "@/components/admin/LoginForm";
import { site } from "@/lib/site";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-mist px-4">
      <div className="w-full max-w-sm bg-paper px-6 py-8 shadow-sm sm:p-8">
        <p className="text-center font-display text-2xl">
          {site.name}
        </p>
        <p className="mt-1 text-center text-xs font-medium text-muted">Admin</p>
        <LoginForm />
      </div>
    </div>
  );
}
