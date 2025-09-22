import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function GET(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const petProfile = await prisma.petProfile.findUnique({
      where: { userId: uid },
    })

    if (!petProfile) {
      return NextResponse.json({ petProfile: null })
    }

    return NextResponse.json({ petProfile })
  } catch (error) {
    console.error("Error fetching pet profile:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
