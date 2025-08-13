import { type NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

export async function POST(req: NextRequest) {
  const { prompt } = await req.json()
  if (!prompt) {
    return NextResponse.json({ error: "Missing prompt" }, { status: 400 })
  }

  // Check for API key at request time, not build time
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "OpenAI API key is not configured" }, { status: 500 })
  }

  try {
    // Create the OpenAI client only when handling the request
    const openai = new OpenAI({ apiKey })

    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt,
      size: "1024x1024",
      quality: "standard",
      n: 1,
    })

    const imageUrl = response.data[0]?.url
    if (!imageUrl) {
      return NextResponse.json({ error: "Failed to generate image" }, { status: 500 })
    }

    return NextResponse.json({ imageUrl })
  } catch (err) {
    console.error("DALL·E error:", err)
    return NextResponse.json({ error: "Image generation failed" }, { status: 500 })
  }
}
