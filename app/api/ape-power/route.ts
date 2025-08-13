import { type NextRequest, NextResponse } from "next/server"

interface ApePowerData {
  power: number
  lastReset: number
  lastGenerateTime: number
  ip: string
}

// 简单的内存存储，实际应用中应该使用数据库
const apePowerStore = new Map<string, ApePowerData>()

function getClientIP(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for")
  const realIP = req.headers.get("x-real-ip")

  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }

  if (realIP) {
    return realIP
  }

  return "unknown"
}

function shouldReset(lastReset: number): boolean {
  const now = Date.now()
  const twentyFourHours = 24 * 60 * 60 * 1000
  return now - lastReset >= twentyFourHours
}

function getCooldownTime(power: number): number {
  if (power < 40) return 120000 // 120秒
  if (power < 70) return 60000 // 60秒
  return 0 // 无冷却
}

function getRemainingCooldown(lastGenerateTime: number, power: number): number {
  if (lastGenerateTime === 0) return 0 // 如果从未生成过，没有冷却

  const cooldownDuration = getCooldownTime(power)
  if (cooldownDuration === 0) return 0

  const elapsed = Date.now() - lastGenerateTime
  return Math.max(0, cooldownDuration - elapsed)
}

export async function GET(req: NextRequest) {
  try {
    const ip = getClientIP(req)
    const now = Date.now()

    let userData = apePowerStore.get(ip)

    if (!userData) {
      // 新用户，初始化
      userData = {
        power: 100,
        lastReset: now,
        lastGenerateTime: 0,
        ip,
      }
      apePowerStore.set(ip, userData)
    } else if (shouldReset(userData.lastReset)) {
      // 24小时已过，重置
      userData.power = 100
      userData.lastReset = now
      userData.lastGenerateTime = 0
      apePowerStore.set(ip, userData)
    }

    const remainingCooldown = getRemainingCooldown(userData.lastGenerateTime, userData.power)

    return NextResponse.json({
      power: userData.power,
      lastReset: userData.lastReset,
      timeUntilReset: Math.max(0, 24 * 60 * 60 * 1000 - (now - userData.lastReset)),
      remainingCooldown,
      cooldownDuration: getCooldownTime(userData.power),
    })
  } catch (error) {
    console.error("[ape-power] GET Error:", error)
    return NextResponse.json({ error: "Failed to get Ape Power" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { action } = await req.json()
    const ip = getClientIP(req)
    const now = Date.now()

    let userData = apePowerStore.get(ip)

    if (!userData) {
      userData = {
        power: 100,
        lastReset: now,
        lastGenerateTime: 0,
        ip,
      }
      apePowerStore.set(ip, userData)
    } else if (shouldReset(userData.lastReset)) {
      userData.power = 100
      userData.lastReset = now
      userData.lastGenerateTime = 0
      apePowerStore.set(ip, userData)
    }

    if (action === "consume") {
      if (userData.power < 33) {
        return NextResponse.json(
          {
            error: "Insufficient Ape Power",
            power: userData.power,
            timeUntilReset: Math.max(0, 24 * 60 * 60 * 1000 - (now - userData.lastReset)),
            remainingCooldown: getRemainingCooldown(userData.lastGenerateTime, userData.power),
          },
          { status: 400 },
        )
      }

      // 检查冷却时间
      const remainingCooldown = getRemainingCooldown(userData.lastGenerateTime, userData.power)
      if (remainingCooldown > 0) {
        return NextResponse.json(
          {
            error: "Generation on cooldown",
            power: userData.power,
            timeUntilReset: Math.max(0, 24 * 60 * 60 * 1000 - (now - userData.lastReset)),
            remainingCooldown,
          },
          { status: 400 },
        )
      }

      // 只消耗power，不设置lastGenerateTime
      userData.power -= 33
      apePowerStore.set(ip, userData)
    } else if (action === "startCooldown") {
      // 图片生成成功后调用，开始冷却计时
      userData.lastGenerateTime = now
      apePowerStore.set(ip, userData)
    }

    return NextResponse.json({
      power: userData.power,
      lastReset: userData.lastReset,
      timeUntilReset: Math.max(0, 24 * 60 * 60 * 1000 - (now - userData.lastReset)),
      remainingCooldown: getRemainingCooldown(userData.lastGenerateTime, userData.power),
      cooldownDuration: getCooldownTime(userData.power),
    })
  } catch (error) {
    console.error("[ape-power] POST Error:", error)
    return NextResponse.json({ error: "Failed to update Ape Power" }, { status: 500 })
  }
}
