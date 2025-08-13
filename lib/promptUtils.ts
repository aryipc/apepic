export interface PromptFields {
  furColor?: string
  hairColor?: string
  eyeColor?: string
  faceTraits: string[] | string
  beardType?: string
  clothing: string
  clothingText?: string
  clothingExposureLevel?: string
  poseDescription?: string
  background?: string
  moodOrVibe?: string
  accessoriesHead?: string[] | string
  accessoriesHeadText?: string
  accessoriesNeck?: string[] | string
  accessoriesHand?: string[] | string
  accessoriesFace?: string[] | string
  tattoos?: string[] | string
}

function safeArray(value: any): string[] {
  if (Array.isArray(value)) return value.filter((v) => typeof v === "string" && v.length > 1)
  if (typeof value === "string" && value.length > 1) return [value]
  return []
}

export function buildMangaPrompt(fields: PromptFields): string {
  const {
    furColor,
    hairColor,
    eyeColor,
    beardType,
    clothing,
    clothingText,
    clothingExposureLevel,
    poseDescription,
    background,
    moodOrVibe,
    accessoriesHead,
    accessoriesHeadText,
    accessoriesNeck,
    accessoriesHand,
    accessoriesFace,
    tattoos,
  } = fields

  const traits = safeArray(fields.faceTraits)
  if (beardType) traits.push(beardType)

  const traitParts = [
    furColor && furColor.toLowerCase() !== "null" && furColor.toLowerCase() !== "n/a" ? `${furColor} fur` : null,
    hairColor ? `${hairColor} hair` : null,
    eyeColor ? `${eyeColor} eyes` : null,
    ...traits,
  ].filter(Boolean)

  // 加 full-color，减少黑白图
  const characterLine = `A Japanese manga-style full-color illustration of an anthropomorphic monkey character${traitParts.length ? " with " + traitParts.join(", ") : ""}.`

  const exposureText = clothingExposureLevel ? clothingExposureLevel + " " : ""
  const clothingTextPart =
    clothingText && clothingText.toLowerCase() !== "none" ? ` with the text "${clothingText}"` : ""
  const poseText = poseDescription ? `, ${poseDescription}` : ""
  const backgroundText = background ? `, in front of ${background}` : ""

  const accessoryList: string[] = []
  const headItems = safeArray(accessoriesHead)
  if (headItems.length) {
    const headText = accessoriesHeadText ? ` labeled "${accessoriesHeadText}"` : ""
    accessoryList.push(...headItems.map((item) => item + headText))
  }
  accessoryList.push(...safeArray(accessoriesNeck))
  accessoryList.push(...safeArray(accessoriesHand))
  accessoryList.push(...safeArray(accessoriesFace))
  accessoryList.push(...safeArray(tattoos))

  const accessoriesText = accessoryList.length ? ` with ${accessoryList.join(", ")}` : ""
  const moodText = moodOrVibe ? ` In a ${moodOrVibe} vibe.` : ""

  const basePrompt = `${characterLine}
The monkey is wearing ${[exposureText, clothing, clothingTextPart, poseText, backgroundText].filter(Boolean).join(" ")}.
Drawn with inked outlines, expressive manga proportions, dynamic shading, high quality, vibrant colors${accessoriesText}.${moodText}`.trim()

  // 保留安全过滤
  return sanitizePrompt(basePrompt)
}

export function sanitizePrompt(prompt: string): string {
  const blockedWords = ["nude", "naked", "explicit", "nsfw"]
  let sanitized = prompt
  blockedWords.forEach(word => {
    sanitized = sanitized.replace(new RegExp(word, "gi"), "")
  })
  return sanitized.trim()
}
