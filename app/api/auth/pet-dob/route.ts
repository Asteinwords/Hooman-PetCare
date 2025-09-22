import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { petDOB } = await request.json()

    if (!petDOB) {
      return NextResponse.json({ error: "Pet date of birth is required" }, { status: 400 })
    }

    const petProfile = await prisma.petProfile.upsert({
      where: { userId: uid },
      update: { petDOB: new Date(petDOB) },
      create: {
        userId: uid,
        petDOB: new Date(petDOB),
      },
    })

    return NextResponse.json({ message: "Pet date of birth saved", petProfile })
  } catch (error) {
    console.error("Error saving pet date of birth:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
