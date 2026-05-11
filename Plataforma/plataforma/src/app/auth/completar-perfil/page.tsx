import Link from "next/link";
import CompleteProfileForm from "@/components/auth/CompleteProfileForm";

export default function CompletarPerfilPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-slate-50 px-4 py-16 sm:px-6">
      {/* Decorative ambient background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-green-200/30 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/30 blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-2xl">
        <CompleteProfileForm />
        <div className="mt-6 flex justify-center items-center gap-6 text-sm font-medium">
          <Link href="/auth/login" className="text-green-600 hover:text-green-700 hover:underline transition-all">
            Voltar para login
          </Link>
          <div className="w-1 h-1 rounded-full bg-slate-300" />
          <Link href="/auth" className="text-slate-500 hover:text-slate-700 hover:underline transition-all">
            Início
          </Link>
        </div>
      </div>
    </main>
  );
}
