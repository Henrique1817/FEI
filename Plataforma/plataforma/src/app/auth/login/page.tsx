import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-slate-50 px-4 py-16 sm:px-6">
      {/* Decorative ambient background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-green-200/30 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/30 blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        <LoginForm />
        <div className="mt-6 flex flex-col sm:flex-row justify-center items-center gap-4 text-sm font-medium">
          <Link href="/auth/cadastro/empresa" className="text-green-600 hover:text-green-700 hover:underline transition-all">
            Criar conta Instituição
          </Link>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300" />
          <Link href="/auth/cadastro/voluntario" className="text-blue-600 hover:text-blue-700 hover:underline transition-all">
            Criar conta Voluntário
          </Link>
        </div>
      </div>
    </main>
  );
}
