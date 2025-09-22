"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function DashboardSetupPage() {
  const router = useRouter()

  useEffect(() => {
    // Auto-redirect to dashboard after 3 seconds
    const timer = setTimeout(() => {
      router.push("/profile/dashboard")
    }, 3000)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900">Setup Complete!</h1>
          <p className="text-gray-600 mt-2">Your pet profile has been successfully created</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Welcome to Hooman!</CardTitle>
            <CardDescription>
              Your pet care journey starts now. We're redirecting you to your dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-orange-50 p-4 rounded-lg">
              <h3 className="font-semibold text-orange-800 mb-2">What's Next?</h3>
              <ul className="text-sm text-orange-700 space-y-1">
                <li>• View your pet's complete profile</li>
                <li>• Track health and care routines</li>
                <li>• Get personalized recommendations</li>
                <li>• Connect with pet care professionals</li>
              </ul>
            </div>

            <Button asChild className="w-full bg-orange-500 hover:bg-orange-600">
              <Link href="/profile/dashboard">
                Go to Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <p className="text-center text-sm text-gray-500">Redirecting automatically in 3 seconds...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
