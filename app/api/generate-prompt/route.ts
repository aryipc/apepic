import { type NextRequest, NextResponse } from "next/server"
import { buildMangaPrompt } from "@/lib/promptUtils"
import { analyzeImage } from "@/lib/analyzeImage"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file")

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json({ error: "Invalid file upload" }, { status: 400 })
    }

    const fields = await analyzeImage(file)

    // accept faceTraits as string or array
    const hasTraits = Array.isArray(fields.faceTraits)
      ? fields.faceTraits.length > 0
      : typeof fields.faceTraits === "string" && fields.faceTraits.length > 1

    if (!fields.clothing || !hasTraits) {
      return NextResponse.json({ error: "Incomplete visual fields" }, { status: 422 })
    }

    const prompt = buildMangaPrompt(fields)
    return NextResponse.json({ prompt })
  } catch (err) {
    console.error("[generate-prompt] Error:", err)
    return NextResponse.json({ error: "Failed to generate prompt." }, { status: 500 })
  }
}
