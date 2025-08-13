import type { PromptFields } from "./promptUtils"
import OpenAI from "openai"

export async function analyzeImage(file: Blob): Promise<PromptFields> {
  // Check for API key at runtime, not build time
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new Error("OpenAI API key is not configured")
  }

  // Create the OpenAI client only when the function is called
  const openai = new OpenAI({ apiKey })

  const arrayBuffer = await file.arrayBuffer()
  const base64 = Buffer.from(arrayBuffer).toString("base64")

  const response = await openai.chat.completions.create({
    model: "o4-mini",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "You are a visual assistant. Extract visual traits of the character in the image, including clothing type, exposure level (e.g. modest, high), visible accessories, pose, mood, and facial traits. Return valid English JSON matching PromptFields.",
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Extract the following fields: furColor, hairColor, eyeColor, faceTraits, beardType, clothing, clothingText, clothingExposureLevel, poseDescription, background, moodOrVibe, accessoriesHead, accessoriesHeadText, accessoriesNeck, accessoriesHand, accessoriesFace, tattoos. Respond with valid JSON only.",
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

  const raw = response.choices[0]?.message?.content
  try {
    return JSON.parse(raw || "{}") as PromptFields
  } catch (e) {
    console.error("Failed to parse Vision response:", raw)
    throw new Error("Vision returned invalid JSON")
  }
}
