import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petPriorities } = await request.json()

    if (!Array.isArray(petPriorities)) {
      return NextResponse.json({ error: "Pet priorities must be an array" }, { status: 400 })
    }

    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petPriorities },
      create: {
        userId: uid,
        petPriorities,
      },
    })

    return NextResponse.json({ message: "Pet priorities saved", petProfile })
  } catch (error) {
    console.error("Error saving pet priorities:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
