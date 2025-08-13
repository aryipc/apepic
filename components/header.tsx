"use client"

import { useState, useEffect } from "react"
import { Zap, Clock, Menu, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface ApePowerData {
  power: number
  lastReset: number
  timeUntilReset: number
  remainingCooldown?: number
  cooldownDuration?: number
}

export default function Header() {
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [showGalleryModal, setShowGalleryModal] = useState(false)
  const [showApePowerModal, setShowApePowerModal] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [apePower, setApePower] = useState<ApePowerData>({
    power: 100,
    lastReset: Date.now(),
    timeUntilReset: 0,
    remainingCooldown: 0,
  })

  // 确保组件已挂载
  useEffect(() => {
    setMounted(true)
  }, [])

  // 获取Ape Power数据
  const fetchApePower = async () => {
    if (!mounted) return

    try {
      const res = await fetch("/api/ape-power")
      if (res.ok) {
        const data = await res.json()
        setApePower(data)
      }
    } catch (error) {
      console.error("Failed to fetch Ape Power:", error)
      // 设置默认值以防API失败
      setApePower((prev) => ({ ...prev, power: 100, remainingCooldown: 0 }))
    }
  }

  // 格式化剩余时间
  const formatTimeUntilReset = (milliseconds: number) => {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60))
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60))
    return `${hours}h ${minutes}m`
  }

  // 格式化冷却时间
  const formatCooldown = (milliseconds: number) => {
    const minutes = Math.floor(milliseconds / (1000 * 60))
    const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000)
    return `${minutes}m ${seconds}s`
  }

  useEffect(() => {
    if (!mounted) return

    fetchApePower()

    // 减少轮询频率，避免状态冲突
    const interval = setInterval(fetchApePower, 2000) // 改为2秒一次
    return () => clearInterval(interval)
  }, [mounted])

  // 如果还没挂载，显示简化版本
  if (!mounted) {
    return (
      <header className="flex justify-between items-center p-4 md:p-6 backdrop-blur-sm bg-black/30 sticky top-0 z-50">
        <div className="flex items-center gap-4 md:gap-6">
          <div className="flex items-center">
            <Link href="/">
              <Image
                src="/logo-new.png"
                alt="apepic"
                width={32}
                height={32}
                className="w-6 h-6 md:w-8 md:h-8 mr-2 md:mr-3"
              />
            </Link>
            <div>
              <span className="text-sm md:text-lg font-bold text-white">ape your apepic</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg px-3 py-1.5">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-semibold text-yellow-400">Ape Power: 100</span>
          </div>
        </div>
        <nav className="hidden md:flex gap-8">
          <Link href="/" className="text-sm hover:text-orange-400 transition-colors font-medium">
            Home
          </Link>
          <Link href="/about" className="text-sm hover:text-orange-400 transition-colors font-medium">
            About
          </Link>
          <button
            onClick={() => {
              // TODO: 添加跳转链接
              console.log("$apepic clicked")
            }}
            className="text-sm hover:text-green-300 transition-colors font-medium text-green-400"
          >
            $apepic
          </button>
        </nav>
      </header>
    )
  }

  return (
    <>
      {/* Header */}
      <header className="flex justify-between items-center p-4 md:p-6 backdrop-blur-sm bg-black/30 sticky top-0 z-50">
        <div className="flex items-center gap-4 md:gap-6">
          <div className="flex items-center">
            <Link href="/">
              <Image
                src="/logo-new.png"
                alt="apepic"
                width={32}
                height={32}
                className="w-6 h-6 md:w-8 md:h-8 mr-2 md:mr-3"
              />
            </Link>
            <div>
              <span className="text-sm md:text-lg font-bold text-white">ape your apepic</span>
            </div>
          </div>

          {/* Ape Power Display */}
          <div
            className="flex items-center gap-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg px-3 py-1.5 cursor-pointer hover:from-yellow-500/30 hover:to-orange-500/30 transition-all"
            onClick={() => setShowApePowerModal(true)}
          >
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-semibold text-yellow-400">Ape Power: {apePower.power}</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8">
          <Link href="/" className="text-sm hover:text-orange-400 transition-colors font-medium">
            Home
          </Link>
          <button
            onClick={() => setShowGalleryModal(true)}
            className="text-sm hover:text-orange-400 transition-colors font-medium"
          >
            Gallery
          </button>
          <Link href="/about" className="text-sm hover:text-orange-400 transition-colors font-medium">
            About
          </Link>
          <button
            onClick={() => {
              // TODO: 添加跳转链接
              console.log("$apepic clicked")
            }}
            className="text-sm hover:text-green-300 transition-colors font-medium text-green-400"
          >
            $apepic
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="md:hidden text-white hover:text-orange-400 transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="md:hidden bg-black/90 backdrop-blur-sm border-b border-gray-700">
          <nav className="flex flex-col p-4 space-y-4">
            <Link href="/" className="text-sm hover:text-orange-400 transition-colors font-medium">
              Home
            </Link>
            <button
              onClick={() => {
                setShowGalleryModal(true)
                setShowMobileMenu(false)
              }}
              className="text-sm hover:text-orange-400 transition-colors font-medium text-left"
            >
              Gallery
            </button>
            <Link href="/about" className="text-sm hover:text-orange-400 transition-colors font-medium">
              About
            </Link>
            <button
              onClick={() => {
                // TODO: 添加跳转链接
                console.log("$apepic clicked")
                setShowMobileMenu(false)
              }}
              className="text-sm hover:text-green-300 transition-colors font-medium text-green-400 text-left"
            >
              $apepic
            </button>
          </nav>
        </div>
      )}

      {/* Ape Power Modal */}
      {showApePowerModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 md:p-8 max-w-md w-full text-center relative">
            <button
              onClick={() => setShowApePowerModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-600 flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">Ape Power ⚡</h3>
            <div className="space-y-4 text-left">
              <div className="bg-gray-700/50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-300">Current Power:</span>
                  <span className="text-yellow-400 font-bold">{apePower.power}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Resets in:</span>
                  <span className="text-blue-400 font-medium flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {formatTimeUntilReset(apePower.timeUntilReset)}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-300">Cooldown:</span>
                  <span className="text-orange-400 font-medium flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {apePower.remainingCooldown ? formatCooldown(apePower.remainingCooldown) : "0m 0s"}
                  </span>
                </div>
              </div>
              <div className="text-sm text-gray-400 space-y-2">
                <p>• Each generation costs 33 Ape Power</p>
                <p>• You can generate 3 images per day</p>
                <p>• Power resets to 100 every 24 hours</p>
                {apePower.power < 33 && <p className="text-red-400 font-medium">⚠️ Insufficient power for generation</p>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Modal */}
      {showGalleryModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 md:p-8 max-w-md w-full text-center relative">
            <button
              onClick={() => setShowGalleryModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-pink-600 flex items-center justify-center mx-auto mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-8 h-8 text-white"
              >
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">Gallery</h3>
            <p className="text-gray-300 mb-6">Coming Soon!</p>
            <p className="text-gray-400 text-sm">
              We're working hard to bring you an amazing gallery of user-created monkey characters. Stay tuned!
            </p>
          </div>
        </div>
      )}
    </>
  )
}
