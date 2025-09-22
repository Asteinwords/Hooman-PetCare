import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petWeight } = await request.json()

    if (petWeight === undefined || petWeight === null) {
      return NextResponse.json({ error: "Pet weight is required" }, { status: 400 })
    }

    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petWeight: Number.parseFloat(petWeight) },
      create: {
        userId: uid,
        petWeight: Number.parseFloat(petWeight),
      },
    })

    return NextResponse.json({ message: "Pet weight saved", petProfile })
  } catch (error) {
    console.error("Error saving pet weight:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
