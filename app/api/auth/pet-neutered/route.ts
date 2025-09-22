import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petNeutered } = await request.json()

    if (!petNeutered) {
      return NextResponse.json({ error: "Pet neutered status is required" }, { status: 400 })
    }

    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petNeutered },
      create: {
        userId: uid,
        petNeutered,
      },
    })

    return NextResponse.json({ message: "Pet neutered status saved", petProfile })
  } catch (error) {
    console.error("Error saving pet neutered status:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
