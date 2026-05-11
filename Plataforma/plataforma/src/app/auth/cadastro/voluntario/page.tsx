import Link from "next/link";
import RegisterForm from "@/components/auth/RegisterForm";

export default function CadastroVoluntarioPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-4 py-16 md:px-6">
      <RegisterForm role="voluntario" />
      <div className="mt-6 flex items-center gap-4 text-sm">
        <Link href="/auth/login" className="text-brand hover:underline">
          Já tenho conta
        </Link>
        <Link href="/auth" className="text-slate-600 hover:underline">
          Voltar
        </Link>
      </div>
    </main>
  );
}
