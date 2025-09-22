import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petName } = await request.json()

    if (!petName) {
      return NextResponse.json({ error: "Pet name is required" }, { status: 400 })
    }

    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petName },
      create: {
        userId: uid,
        petName,
      },
    })

    return NextResponse.json({ message: "Pet name saved", petProfile })
  } catch (error) {
    console.error("Error saving pet name:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
