import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petConditions } = await request.json()

    if (!Array.isArray(petConditions)) {
      return NextResponse.json({ error: "Pet conditions must be an array" }, { status: 400 })
    }

    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petConditions },
      create: {
        userId: uid,
        petConditions,
      },
    })

    return NextResponse.json({ message: "Pet health conditions saved", petProfile })
  } catch (error) {
    console.error("Error saving pet health conditions:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
