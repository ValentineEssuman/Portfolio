import { NextResponse, type NextRequest } from "next/server"

/**
 * Proxy handler – forwards requests from the Next.js frontend
 * to the Django backend.  This keeps NEXT_PUBLIC_DJANGO_API_URL
 * on the server only and avoids CORS issues during development.
 *
 * Usage from the client:
 *   fetch("/api/proxy/research-projects/")
 *
 * The [...path] segment captures the rest of the URL and appends it
 * to the Django base URL.
 */

const DJANGO_URL =
  process.env.NEXT_PUBLIC_DJANGO_API_URL ?? "http://localhost:8000/api"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params
  const target = `${DJANGO_URL}/${path.join("/")}`

  try {
    const djangoRes = await fetch(target, {
      headers: {
        "Content-Type": "application/json",
      },
      next: { revalidate: 60 },
    })

    const data = await djangoRes.json()
    return NextResponse.json(data, { status: djangoRes.status })
  } catch {
    return NextResponse.json(
      { error: "Failed to reach Django backend" },
      { status: 502 }
    )
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params
  const target = `${DJANGO_URL}/${path.join("/")}`
  const body = await request.json()

  try {
    const djangoRes = await fetch(target, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    const data = await djangoRes.json()
    return NextResponse.json(data, { status: djangoRes.status })
  } catch {
    return NextResponse.json(
      { error: "Failed to reach Django backend" },
      { status: 502 }
    )
  }
}
