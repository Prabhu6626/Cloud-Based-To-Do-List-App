import Link from "next/link"
import { SignUpForm } from "@/components/auth/sign-up-form"
import { CheckCircle2 } from "lucide-react"

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-balance">Create an account</h1>
            <p className="text-muted-foreground">Get started with your cloud to-do list</p>
          </div>

          <SignUpForm />

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/sign-in" className="font-medium text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Right side - Feature showcase */}
      <div className="hidden lg:flex flex-1 bg-muted items-center justify-center p-8">
        <div className="max-w-md space-y-6">
          <h2 className="text-2xl font-bold text-balance">Start organizing today</h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
              <div>
                <p className="font-medium">Free to Start</p>
                <p className="text-sm text-muted-foreground">No credit card required to get started</p>
              </div>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
              <div>
                <p className="font-medium">Easy to Use</p>
                <p className="text-sm text-muted-foreground">Simple interface designed for productivity</p>
              </div>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
              <div>
                <p className="font-medium">Always Available</p>
                <p className="text-sm text-muted-foreground">Access your tasks on any device, anywhere</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
