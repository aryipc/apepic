import { type NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file")

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json({ error: "Invalid file upload" }, { status: 400 })
    }

    // Check for API key at request time, not build time
    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "OpenAI API key is not configured" }, { status: 500 })
    }

    // Create the OpenAI client only when handling the request
    const openai = new OpenAI({ apiKey })

    const buffer = await file.arrayBuffer()
    const base64 = Buffer.from(buffer).toString("base64")

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are a vision assistant. Extract visual traits of the cartoon character from the image and return valid PromptFields JSON in English.",
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Extract and return all the following fields: furColor, hairColor, eyeColor, faceTraits, beardType, clothing, clothingText, clothingExposureLevel, poseDescription, background, moodOrVibe, accessoriesHead, accessoriesHeadText, accessoriesNeck, accessoriesHand, accessoriesFace, tattoos. Return a JSON object with these fields.",
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/png;base64,${base64}`,
              },
            },
          ],
        },
      ],
    })

    const content = response.choices[0].message?.content
    return NextResponse.json({ result: content })
  } catch (error) {
    console.error("[debug-vision] Error:", error)
    return NextResponse.json({ error: "Vision analysis failed" }, { status: 500 })
  }
}
