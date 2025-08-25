import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-[min(100%,1000px)]">
        <LoginForm />
      </div>
    </div>
  )
}
