"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2, ArrowLeft, ArrowRight } from "lucide-react"
import { breedsData } from "@/lib/breeds-data"
import axios from "axios"

interface PetProfile {
  petExperience?: string
  petType?: string
  petName?: string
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

const healthConditions = [
  "Allergies",
  "Arthritis",
  "Diabetes",
  "Heart Disease",
  "Kidney Disease",
  "Dental Issues",
  "Skin Conditions",
  "Eye Problems",
  "Digestive Issues",
  "None",
]

const carePriorities = [
  "Regular Exercise",
  "Healthy Diet",
  "Preventive Care",
  "Mental Stimulation",
  "Socialization",
  "Grooming",
  "Training",
  "Weight Management",
]

const dailyRoutines = [
  "Morning Walk",
  "Feeding Schedule",
  "Playtime",
  "Training Sessions",
  "Grooming",
  "Medication",
  "Evening Walk",
  "Bedtime Routine",
]

export default function PetProfileWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [profile, setProfile] = useState<PetProfile>({})
  const [breedSearch, setBreedSearch] = useState("")
  const router = useRouter()
  const { user } = useAuth()

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  // Load existing profile data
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
      }
    }

    loadProfile()
  }, [user])

  const getProgressPercentage = () => {
    return 60 + (currentStep - 1) * (40 / 11) // 60% base + increments to 100%
  }

  const saveStepData = async (endpoint: string, data: any) => {
    if (!user) return false

    setLoading(true)
    setError("")

    try {
      const token = await user.getIdToken()
      await axios.post(endpoint, data, {
        headers: { Authorization: `Bearer ${token}` },
      })
      return true
    } catch (error: any) {
      setError(error.response?.data?.error || "Failed to save data")
      return false
    } finally {
      setLoading(false)
    }
  }

  const handleNext = async () => {
    let success = true

    switch (currentStep) {
      case 1:
        if (profile.petExperience) {
          success = await saveStepData("/api/auth/pet-experience", { petExperience: profile.petExperience })
        }
        break
      case 2:
        if (profile.petType) {
          success = await saveStepData("/api/auth/pet-basics", { petType: profile.petType })
        }
        break
      case 3:
        if (profile.petName) {
          success = await saveStepData("/api/auth/pet-name", { petName: profile.petName })
        }
        break
      case 4:
        if (profile.petBreed) {
          success = await saveStepData("/api/auth/pet-breed", { petBreed: profile.petBreed })
        }
        break
      case 5:
        if (profile.petGender) {
          success = await saveStepData("/api/auth/pet-gender", { petGender: profile.petGender })
        }
        break
      case 6:
        if (profile.petDOB) {
          success = await saveStepData("/api/auth/pet-dob", { petDOB: profile.petDOB })
        }
        break
      case 7:
        if (profile.petWeight) {
          success = await saveStepData("/api/auth/pet-weight", { petWeight: profile.petWeight })
        }
        break
      case 8:
        if (profile.petNeutered) {
          success = await saveStepData("/api/auth/pet-neutered", { petNeutered: profile.petNeutered })
        }
        break
      case 9:
        if (profile.petActivity) {
          success = await saveStepData("/api/auth/pet-activity", { petActivity: profile.petActivity })
        }
        break
      case 10:
        if (profile.petConditions) {
          success = await saveStepData("/api/auth/pet-health", { petConditions: profile.petConditions })
        }
        break
      case 11:
        if (profile.petPriorities) {
          success = await saveStepData("/api/auth/pet-priorities", { petPriorities: profile.petPriorities })
        }
        break
      case 12:
        if (profile.petRoutines) {
          success = await saveStepData("/api/auth/pet-routines", { petRoutines: profile.petRoutines })
          if (success) {
            router.push("/profile/dashboard-setup")
            return
          }
        }
        break
    }

    if (success && currentStep < 12) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const filteredBreeds =
    profile.petType && breedsData[profile.petType as keyof typeof breedsData]
      ? breedsData[profile.petType as keyof typeof breedsData].filter((breed) =>
          breed.toLowerCase().includes(breedSearch.toLowerCase()),
        )
      : []

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Pet Experience</h2>
              <p className="text-gray-600">Are you a first-time pet owner or experienced?</p>
            </div>
            <div className="space-y-3">
              <Button
                variant={profile.petExperience === "firstTime" ? "default" : "outline"}
                className={`w-full p-6 ${profile.petExperience === "firstTime" ? "bg-orange-500 hover:bg-orange-600" : ""}`}
                onClick={() => setProfile({ ...profile, petExperience: "firstTime" })}
              >
                First-time pet owner
              </Button>
              <Button
                variant={profile.petExperience === "experienced" ? "default" : "outline"}
                className={`w-full p-6 ${profile.petExperience === "experienced" ? "bg-orange-500 hover:bg-orange-600" : ""}`}
                onClick={() => setProfile({ ...profile, petExperience: "experienced" })}
              >
                Experienced pet owner
              </Button>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Pet Type</h2>
              <p className="text-gray-600">What type of pet do you have?</p>
            </div>
            <div className="space-y-3">
              <Button
                variant={profile.petType === "Dog" ? "default" : "outline"}
                className={`w-full p-6 ${profile.petType === "Dog" ? "bg-orange-500 hover:bg-orange-600" : ""}`}
                onClick={() => setProfile({ ...profile, petType: "Dog" })}
              >
                Dog
              </Button>
              <Button
                variant={profile.petType === "Cat" ? "default" : "outline"}
                className={`w-full p-6 ${profile.petType === "Cat" ? "bg-orange-500 hover:bg-orange-600" : ""}`}
                onClick={() => setProfile({ ...profile, petType: "Cat" })}
              >
                Cat
              </Button>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Pet Name</h2>
              <p className="text-gray-600">What's your pet's name?</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="petName">Pet Name</Label>
              <Input
                id="petName"
                value={profile.petName || ""}
                onChange={(e) => setProfile({ ...profile, petName: e.target.value })}
                placeholder="Enter your pet's name"
              />
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Pet Breed</h2>
              <p className="text-gray-600">What breed is your {profile.petType?.toLowerCase()}?</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="breedSearch">Search Breed</Label>
              <Input
                id="breedSearch"
                value={breedSearch}
                onChange={(e) => setBreedSearch(e.target.value)}
                placeholder="Type to search breeds..."
              />
            </div>
            <div className="max-h-60 overflow-y-auto space-y-2">
              {filteredBreeds.map((breed) => (
                <Button
                  key={breed}
                  variant={profile.petBreed === breed ? "default" : "outline"}
                  className={`w-full justify-start ${profile.petBreed === breed ? "bg-orange-500 hover:bg-orange-600" : ""}`}
                  onClick={() => setProfile({ ...profile, petBreed: breed })}
                >
                  {breed}
                </Button>
              ))}
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Pet Gender</h2>
              <p className="text-gray-600">What's your pet's gender?</p>
            </div>
            <div className="space-y-3">
              {["Male", "Female", "Unknown"].map((gender) => (
                <Button
                  key={gender}
                  variant={profile.petGender === gender ? "default" : "outline"}
                  className={`w-full p-6 ${profile.petGender === gender ? "bg-orange-500 hover:bg-orange-600" : ""}`}
                  onClick={() => setProfile({ ...profile, petGender: gender })}
                >
                  {gender}
                </Button>
              ))}
            </div>
          </div>
        )

      case 6:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Date of Birth</h2>
              <p className="text-gray-600">When was your pet born?</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="petDOB">Date of Birth</Label>
              <Input
                id="petDOB"
                type="date"
                value={profile.petDOB || ""}
                onChange={(e) => setProfile({ ...profile, petDOB: e.target.value })}
              />
            </div>
          </div>
        )

      case 7:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Pet Weight</h2>
              <p className="text-gray-600">How much does your pet weigh? (in pounds)</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="petWeight">Weight (lbs)</Label>
              <Input
                id="petWeight"
                type="number"
                step="0.1"
                value={profile.petWeight || ""}
                onChange={(e) => setProfile({ ...profile, petWeight: Number.parseFloat(e.target.value) })}
                placeholder="Enter weight in pounds"
              />
            </div>
          </div>
        )

      case 8:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Spayed/Neutered</h2>
              <p className="text-gray-600">Is your pet spayed or neutered?</p>
            </div>
            <div className="space-y-3">
              {["Yes", "No", "Unknown"].map((status) => (
                <Button
                  key={status}
                  variant={profile.petNeutered === status ? "default" : "outline"}
                  className={`w-full p-6 ${profile.petNeutered === status ? "bg-orange-500 hover:bg-orange-600" : ""}`}
                  onClick={() => setProfile({ ...profile, petNeutered: status })}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        )

      case 9:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Activity Level</h2>
              <p className="text-gray-600">How active is your pet?</p>
            </div>
            <div className="space-y-3">
              {["Low", "Moderate", "High"].map((level) => (
                <Button
                  key={level}
                  variant={profile.petActivity === level ? "default" : "outline"}
                  className={`w-full p-6 ${profile.petActivity === level ? "bg-orange-500 hover:bg-orange-600" : ""}`}
                  onClick={() => setProfile({ ...profile, petActivity: level })}
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>
        )

      case 10:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Health Conditions</h2>
              <p className="text-gray-600">Select any health conditions your pet has</p>
            </div>
            <div className="space-y-3">
              {healthConditions.map((condition) => (
                <div key={condition} className="flex items-center space-x-2">
                  <Checkbox
                    id={condition}
                    checked={profile.petConditions?.includes(condition) || false}
                    onCheckedChange={(checked) => {
                      const conditions = profile.petConditions || []
                      if (checked) {
                        setProfile({ ...profile, petConditions: [...conditions, condition] })
                      } else {
                        setProfile({ ...profile, petConditions: conditions.filter((c) => c !== condition) })
                      }
                    }}
                  />
                  <Label htmlFor={condition}>{condition}</Label>
                </div>
              ))}
            </div>
          </div>
        )

      case 11:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Care Priorities</h2>
              <p className="text-gray-600">What are your top care priorities?</p>
            </div>
            <div className="space-y-3">
              {carePriorities.map((priority) => (
                <div key={priority} className="flex items-center space-x-2">
                  <Checkbox
                    id={priority}
                    checked={profile.petPriorities?.includes(priority) || false}
                    onCheckedChange={(checked) => {
                      const priorities = profile.petPriorities || []
                      if (checked) {
                        setProfile({ ...profile, petPriorities: [...priorities, priority] })
                      } else {
                        setProfile({ ...profile, petPriorities: priorities.filter((p) => p !== priority) })
                      }
                    }}
                  />
                  <Label htmlFor={priority}>{priority}</Label>
                </div>
              ))}
            </div>
          </div>
        )

      case 12:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Daily Routines</h2>
              <p className="text-gray-600">Select your pet's daily routines</p>
            </div>
            <div className="space-y-3">
              {dailyRoutines.map((routine) => (
                <div key={routine} className="flex items-center space-x-2">
                  <Checkbox
                    id={routine}
                    checked={profile.petRoutines?.includes(routine) || false}
                    onCheckedChange={(checked) => {
                      const routines = profile.petRoutines || []
                      if (checked) {
                        setProfile({ ...profile, petRoutines: [...routines, routine] })
                      } else {
                        setProfile({ ...profile, petRoutines: routines.filter((r) => r !== routine) })
                      }
                    }}
                  />
                  <Label htmlFor={routine}>{routine}</Label>
                </div>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">Pet Profile Setup</h1>
            <span className="text-sm text-gray-600">Step {currentStep} of 12</span>
          </div>
          <Progress value={getProgressPercentage()} className="h-2">
            <div
              className="h-full bg-orange-500 transition-all duration-300 ease-in-out rounded-full"
              style={{ width: `${getProgressPercentage()}%` }}
            />
          </Progress>
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-8">
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {renderStep()}

            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1 || loading}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>

              <Button onClick={handleNext} disabled={loading} className="bg-orange-500 hover:bg-orange-600">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : currentStep === 12 ? (
                  "Complete Setup"
                ) : (
                  <>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
