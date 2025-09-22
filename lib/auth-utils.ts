import { adminAuth } from "./firebase-admin"
import type { NextRequest } from "next/server"

export async function verifyAuthToken(request: NextRequest): Promise<string | null> {
  try {
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return null
    }

    const token = authHeader.split("Bearer ")[1]
    const decodedToken = await adminAuth.verifyIdToken(token)
    return decodedToken.uid
  } catch (error) {
    console.error("Error verifying auth token:", error)
    return null
  }
}

export async function getAuthenticatedUser(request: NextRequest) {
  const uid = await verifyAuthToken(request)
  if (!uid) {
    return null
  }

  try {
    const userRecord = await adminAuth.getUser(uid)
    return userRecord
  } catch (error) {
    console.error("Error getting user:", error)
    return null
  }
}
