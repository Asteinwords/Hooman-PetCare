import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petRoutines } = await request.json()

    if (!Array.isArray(petRoutines)) {
      return NextResponse.json({ error: "Pet routines must be an array" }, { status: 400 })
    }

    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petRoutines },
      create: {
        userId: uid,
        petRoutines,
      },
    })

    return NextResponse.json({ message: "Pet routines saved", petProfile })
  } catch (error) {
    console.error("Error saving pet routines:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
