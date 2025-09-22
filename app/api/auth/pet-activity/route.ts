import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petActivity } = await request.json()

    if (!petActivity) {
      return NextResponse.json({ error: "Pet activity level is required" }, { status: 400 })
    }

    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petActivity },
      create: {
        userId: uid,
        petActivity,
      },
    })

    return NextResponse.json({ message: "Pet activity level saved", petProfile })
  } catch (error) {
    console.error("Error saving pet activity level:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
