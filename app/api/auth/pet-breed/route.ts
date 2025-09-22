import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petBreed } = await request.json()

    if (!petBreed) {
      return NextResponse.json({ error: "Pet breed is required" }, { status: 400 })
    }

    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petBreed },
      create: {
        userId: uid,
        petBreed,
      },
    })

    return NextResponse.json({ message: "Pet breed saved", petProfile })
  } catch (error) {
    console.error("Error saving pet breed:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
