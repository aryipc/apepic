"use client"

import { useState, useEffect } from "react"

export default function BackgroundEffect() {
  const [mounted, setMounted] = useState(false)
  const [positions, setPositions] = useState<
    Array<{
      id: number
      image: string
      top?: string
      bottom?: string
      left?: string
      right?: string
      animationClass: string
      delay: number
    }>
  >([])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    // 定义可能的位置和动画组合
    const possiblePositions = [
      { top: "5%", left: "5%", animationClass: "animate-fadeZoomLeft" },
      { top: "5%", right: "5%", animationClass: "animate-fadeZoomRight" },
      { top: "20%", left: "15%", animationClass: "animate-fadeZoomUp" },
      { top: "20%", right: "15%", animationClass: "animate-fadeZoomDown" },
      { bottom: "5%", left: "5%", animationClass: "animate-fadeZoomRight" },
      { bottom: "5%", right: "5%", animationClass: "animate-fadeZoomLeft" },
      { bottom: "20%", left: "15%", animationClass: "animate-fadeZoomUp" },
      { bottom: "20%", right: "15%", animationClass: "animate-fadeZoomDown" },
      { top: "50%", left: "2%", animationClass: "animate-fadeZoomLeft" },
      { top: "50%", right: "2%", animationClass: "animate-fadeZoomRight" },
    ]

    const images = ["/monkey-sad.png", "/monkey-happy.png"]

    // 生成随机位置
    const generateRandomPositions = () => {
      const shuffledPositions = [...possiblePositions].sort(() => Math.random() - 0.5)
      const selectedPositions = shuffledPositions.slice(0, 4 + Math.floor(Math.random() * 3)) // 4-6个位置

      return selectedPositions.map((pos, index) => ({
        id: index,
        image: images[Math.floor(Math.random() * images.length)],
        ...pos,
        delay: index * 3 + Math.random() * 2, // 随机延迟
      }))
    }

    setPositions(generateRandomPositions())

    // 每30秒重新生成位置
    const interval = setInterval(() => {
      setPositions(generateRandomPositions())
    }, 30000)

    return () => clearInterval(interval)
  }, [mounted])

  // Don't render anything during SSR
  if (!mounted) {
    return null
  }

  return (
    <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
      {positions.map((pos) => (
        <img
          key={pos.id}
          src={pos.image || "/placeholder.svg"}
          alt=""
          className={`absolute opacity-0 ${pos.animationClass}`}
          style={{
            top: pos.top,
            bottom: pos.bottom,
            left: pos.left,
            right: pos.right,
            width: "200px",
            animationDelay: `${pos.delay}s`,
          }}
          loading="lazy"
        />
      ))}
    </div>
  )
}
