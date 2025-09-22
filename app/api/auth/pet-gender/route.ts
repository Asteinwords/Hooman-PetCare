import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petGender } = await request.json()

    if (!petGender) {
      return NextResponse.json({ error: "Pet gender is required" }, { status: 400 })
    }

    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petGender },
      create: {
        userId: uid,
        petGender,
      },
    })

    return NextResponse.json({ message: "Pet gender saved", petProfile })
  } catch (error) {
    console.error("Error saving pet gender:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
