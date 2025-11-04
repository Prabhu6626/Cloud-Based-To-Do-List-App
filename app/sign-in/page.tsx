import Link from "next/link"
import { SignInForm } from "@/components/auth/sign-in-form"
import { CheckCircle2 } from "lucide-react"

export default function SignInPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-balance">Welcome back</h1>
            <p className="text-muted-foreground">Sign in to your account to continue</p>
          </div>

          <SignInForm />

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/sign-up" className="font-medium text-primary hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Right side - Feature showcase */}
      <div className="hidden lg:flex flex-1 bg-muted items-center justify-center p-8">
        <div className="max-w-md space-y-6">
          <h2 className="text-2xl font-bold text-balance">Organize your tasks in the cloud</h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
              <div>
                <p className="font-medium">Cloud Sync</p>
                <p className="text-sm text-muted-foreground">Access your tasks from anywhere, anytime</p>
              </div>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
              <div>
                <p className="font-medium">Real-time Updates</p>
                <p className="text-sm text-muted-foreground">Changes sync instantly across all devices</p>
              </div>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
              <div>
                <p className="font-medium">Secure & Private</p>
                <p className="text-sm text-muted-foreground">Your data is encrypted and protected</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
