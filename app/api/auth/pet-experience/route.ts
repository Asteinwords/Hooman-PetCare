import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petExperience } = await request.json()

    if (!petExperience) {
      return NextResponse.json({ error: "Pet experience is required" }, { status: 400 })
    }

    // Find or create pet profile
    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petExperience },
      create: {
        userId: uid,
        petExperience,
      },
    })

    return NextResponse.json({ message: "Pet experience saved", petProfile })
  } catch (error) {
    console.error("Error saving pet experience:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
