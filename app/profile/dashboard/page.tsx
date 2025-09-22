"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Calendar, Weight, Activity, Stethoscope, Target, Clock } from "lucide-react"
import Link from "next/link"
import axios from "axios"

interface PetProfile {
  petName?: string
  petType?: string
  petBreed?: string
  petGender?: string
  petDOB?: string
  petWeight?: number
  petNeutered?: string
  petActivity?: string
  petConditions?: string[]
  petPriorities?: string[]
  petRoutines?: string[]
}

export default function DashboardPage() {
  const [profile, setProfile] = useState<PetProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return

      try {
        const token = await user.getIdToken()
        const response = await axios.get("/api/auth/pet-profile", {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.data.petProfile) {
          setProfile(response.data.petProfile)
        }
      } catch (error) {
        console.error("Error loading profile:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [user])

  const calculateAge = (dob: string) => {
    const birthDate = new Date(dob)
    const today = new Date()
    const age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      return age - 1
    }
    return age
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Pet Profile Found</h2>
          <p className="text-gray-600 mb-6">Complete your pet profile to get started with Hooman.</p>
          <Button asChild className="bg-orange-500 hover:bg-orange-600">
            <Link href="/profile/pet-profile-wizard">Complete Pet Profile</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back! 👋</h1>
        <p className="text-gray-600">Here's an overview of {profile.petName || "your pet"}'s profile</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Pet Basic Info */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pet Information</CardTitle>
            <Heart className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{profile.petName || "Unnamed Pet"}</div>
            <p className="text-xs text-muted-foreground">
              {profile.petBreed} • {profile.petGender}
            </p>
          </CardContent>
        </Card>

        {/* Age */}
        {profile.petDOB && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Age</CardTitle>
              <Calendar className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{calculateAge(profile.petDOB)} years</div>
              <p className="text-xs text-muted-foreground">Born {new Date(profile.petDOB).toLocaleDateString()}</p>
            </CardContent>
          </Card>
        )}

        {/* Weight */}
        {profile.petWeight && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Weight</CardTitle>
              <Weight className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile.petWeight} lbs</div>
              <p className="text-xs text-muted-foreground">Current weight</p>
            </CardContent>
          </Card>
        )}

        {/* Activity Level */}
        {profile.petActivity && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Activity Level</CardTitle>
              <Activity className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile.petActivity}</div>
              <p className="text-xs text-muted-foreground">Energy level</p>
            </CardContent>
          </Card>
        )}

        {/* Spay/Neuter Status */}
        {profile.petNeutered && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Spayed/Neutered</CardTitle>
              <Stethoscope className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile.petNeutered}</div>
              <p className="text-xs text-muted-foreground">Status</p>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Health Conditions */}
        {profile.petConditions && profile.petConditions.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-orange-500" />
                Health Conditions
              </CardTitle>
              <CardDescription>Current health conditions to monitor</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.petConditions.map((condition, index) => (
                  <Badge key={index} variant="secondary">
                    {condition}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Care Priorities */}
        {profile.petPriorities && profile.petPriorities.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-orange-500" />
                Care Priorities
              </CardTitle>
              <CardDescription>Your top care priorities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.petPriorities.map((priority, index) => (
                  <Badge key={index} variant="outline" className="border-orange-200 text-orange-700">
                    {priority}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Daily Routines */}
        {profile.petRoutines && profile.petRoutines.length > 0 && (
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-orange-500" />
                Daily Routines
              </CardTitle>
              <CardDescription>Your pet's daily care routine</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.petRoutines.map((routine, index) => (
                  <Badge key={index} variant="default" className="bg-orange-100 text-orange-800 hover:bg-orange-200">
                    {routine}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="mt-8 text-center">
        <Button asChild variant="outline">
          <Link href="/profile/pet-profile-wizard">Update Pet Profile</Link>
        </Button>
      </div>
    </div>
  )
}
