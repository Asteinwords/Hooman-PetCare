import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyAuthToken } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    const uid = await verifyAuthToken(request)
    if (!uid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { email, username } = await request.json()

    if (!email || !username) {
      return NextResponse.json({ error: "Email and username are required" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { id: uid },
    })

    if (existingUser) {
      return NextResponse.json({ message: "User already exists", user: existingUser })
    }

    // Check if username is taken
    const existingUsername = await prisma.user.findUnique({
      where: { username },
    })

    if (existingUsername) {
      return NextResponse.json({ error: "Username already taken" }, { status: 400 })
    }

    // Create new user
    const user = await prisma.user.create({
      data: {
        id: uid,
        email,
        username,
      },
    })

    return NextResponse.json({ message: "User created successfully", user })
  } catch (error) {
    console.error("Error creating user:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
