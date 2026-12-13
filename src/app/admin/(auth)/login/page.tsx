import { LoginForm } from "@/components/admin/LoginForm";
import { Monogram } from "@/components/Monogram";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-cream px-4">
      <div className="w-full max-w-sm bg-ivory px-6 py-8 shadow-sm sm:p-8">
        <Monogram className="mx-auto mb-4 h-16 w-16 text-2xl" />
        <p className="text-center font-serif text-2xl tracking-[0.2em] uppercase">
          RECY<span className="text-gold-dark">MUKK</span>
        </p>
        <p className="mt-1 text-center text-xs uppercase tracking-[0.2em] text-muted">Admin</p>
        <LoginForm />
      </div>
    </div>
  );
}
