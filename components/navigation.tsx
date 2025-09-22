"use client"

import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { LogOut, User, Home } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  const { user, signOut } = useAuth()

  if (!user) {
    return null
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/profile/dashboard" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-orange-500">Hooman</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/profile/dashboard">
              <Button variant="ghost" size="sm">
                <Home className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>

            <Link href="/profile/pet-profile-wizard">
              <Button variant="ghost" size="sm">
                <User className="h-4 w-4 mr-2" />
                Pet Profile
              </Button>
            </Link>

            <Button variant="ghost" size="sm" onClick={signOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
