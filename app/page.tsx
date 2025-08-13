"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Upload, Clock, Eye } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import dynamic from "next/dynamic"

// Dynamically import BackgroundEffect to prevent SSR issues
const BackgroundEffect = dynamic(() => import("@/components/background-effect"), {
  ssr: false,
})

const imageCache = new Map<string, string>() // base64 → prompt 缓存

interface ApePowerData {
  power: number
  lastReset: number
  timeUntilReset: number
  remainingCooldown?: number
  cooldownDuration?: number
}

export default function HomePage() {
  const [image, setImage] = useState<File | null>(null)
  const [prompt, setPrompt] = useState("")
  const [previewUrl, setPreviewUrl] = useState("")
  const [resultImage, setResultImage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [promptReady, setPromptReady] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showRevealEffect, setShowRevealEffect] = useState(false)
  const [generateError, setGenerateError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [apePower, setApePower] = useState<ApePowerData>({
    power: 100,
    lastReset: Date.now(),
    timeUntilReset: 0,
    remainingCooldown: 0,
  })

  // 添加文件输入框的引用
  const fileInputRef = useRef<HTMLInputElement>(null)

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

  // 消耗Ape Power
  const consumeApePower = async () => {
    try {
      const res = await fetch("/api/ape-power", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "consume" }),
      })

      if (res.ok) {
        const data = await res.json()
        setApePower(data)
        return true
      } else {
        const errorData = await res.json()
        setApePower({
          power: errorData.power || 0,
          lastReset: Date.now(),
          timeUntilReset: errorData.timeUntilReset || 0,
          remainingCooldown: errorData.remainingCooldown || 0,
        })
        return false
      }
    } catch (error) {
      console.error("Failed to consume Ape Power:", error)
      return false
    }
  }

  // 开始冷却计时
  const startCooldown = async () => {
    try {
      const res = await fetch("/api/ape-power", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "startCooldown" }),
      })

      if (res.ok) {
        const data = await res.json()
        setApePower(data)
      }
    } catch (error) {
      console.error("Failed to start cooldown:", error)
    }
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

  // 如果组件还没挂载，显示加载状态
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white relative">
        <Header />
        <main className="flex items-center justify-center min-h-[50vh] relative z-10">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-orange-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-400">Loading...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  async function compressImage(file: File): Promise<Blob> {
    try {
      const img = await createImageBitmap(file)
      const canvas = document.createElement("canvas")
      const scale = 512 / img.width
      canvas.width = 512
      canvas.height = img.height * scale
      const ctx = canvas.getContext("2d")
      if (!ctx) throw new Error("Could not get canvas context")
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      return await new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob)
          else reject(new Error("Failed to compress image"))
        }, "image/png")
      })
    } catch (error) {
      console.error("Image compression failed:", error)
      throw error
    }
  }

  async function fileToBase64(blob: Blob): Promise<string> {
    return await new Promise((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(reader.result as string)
      reader.readAsDataURL(blob)
    })
  }

  // 处理文件上传的通用函数
  const handleFileUpload = async (file: File) => {
    try {
      const compressed = await compressImage(file)
      const base64 = await fileToBase64(compressed)

      setImage(file)
      setPreviewUrl(URL.createObjectURL(file))
      setResultImage("")
      setImageLoaded(false)
      setPrompt("")
      setPromptReady(false)
      setProgress(0)
      setShowRevealEffect(false)
      setGenerateError(false)
      setIsAnalyzing(false)

      if (imageCache.has(base64)) {
        setPrompt(imageCache.get(base64)!)
        setPromptReady(true)
        return
      }

      // 开始分析动画
      setIsAnalyzing(true)

      const formData = new FormData()
      formData.append("file", new File([compressed], file.name, { type: "image/png" }))

      try {
        const res = await fetch("/api/generate-prompt", { method: "POST", body: formData })

        if (!res.ok) {
          setPrompt("⚠️ Image processing error. Contact dev team.")
          setPromptReady(true)
          setIsAnalyzing(false)
          return
        }

        const data = await res.json()
        if (data.prompt) {
          imageCache.set(base64, data.prompt)
          setPrompt(data.prompt)
          setPromptReady(true)
          setIsAnalyzing(false)
        } else {
          setPrompt("⚠️ Recognition error - please try another image.")
          setPromptReady(true)
          setIsAnalyzing(false)
        }
      } catch (error) {
        console.error("API call failed:", error)
        setPrompt("⚠️ Image processing error. Contact dev team.")
        setPromptReady(true)
        setIsAnalyzing(false)
      }
    } catch (error) {
      console.error("Image processing failed:", error)
      setPrompt("Unknown error [Code: 0414]. Contact support if problem persists.")
      setPromptReady(true)
      setIsAnalyzing(false)
    }
  }

  // 处理拖拽上传
  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (!file) return
    await handleFileUpload(file)
  }

  // 处理点击上传
  const handleClick = () => {
    fileInputRef.current?.click()
  }

  // 处理文件选择
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    await handleFileUpload(file)
  }

  // 处理图片加载成功
  const handleImageLoad = () => {
    setImageLoaded(true)
    setShowRevealEffect(true)
    // 图片加载成功后开始冷却计时
    startCooldown()
  }

  // 处理图片加载失败
  const handleImageError = () => {
    setGenerateError(true)
    setResultImage("")
    setImageLoaded(false)
    setPrompt("⚠️ Image generation failed. Please try again.")
    setPromptReady(true)
  }

  const handleGenerate = async () => {
    if (!prompt || isLoading || resultImage) return

    // 检查并消耗Ape Power
    const canGenerate = await consumeApePower()
    if (!canGenerate) {
      return
    }

    setIsLoading(true)
    setProgress(0)
    setShowRevealEffect(false)
    setGenerateError(false)
    setImageLoaded(false)

    let apiImageUrl = ""
    let apiCompleted = false

    // 启动API调用
    const apiCall = fetch("/api/generate-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    })
      .then((res) => res.json())
      .then((data) => {
        apiImageUrl = data.imageUrl
        apiCompleted = true
      })
      .catch((error) => {
        console.error("Image generation failed:", error)
        apiCompleted = true
      })

    // 30秒进度条计时器 - 非匀速增长
    let currentProgress = 0
    const startTime = Date.now()
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const timeRatio = elapsed / 30000 // 30秒的比例

      // 使用缓动函数实现非匀速增长
      // 这里使用 easeInOutCubic 函数：开始慢，中间快，结束慢
      const easeInOutCubic = (t) => {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      }

      currentProgress = Math.min(100, easeInOutCubic(timeRatio) * 100)
      setProgress(currentProgress)

      if (elapsed >= 30000) {
        clearInterval(progressInterval)
        setProgress(100)
      }
    }, 100)

    // 30秒超时检查
    const timeoutCheck = setTimeout(() => {
      clearInterval(progressInterval)
      setProgress(100)

      if (apiCompleted && apiImageUrl) {
        // API成功完成，设置图片URL（图片加载成功会在onLoad中处理）
        setResultImage(apiImageUrl)
      } else {
        // API未完成或失败，显示错误
        setGenerateError(true)
        setPrompt("⚠️ Image generate error. Contact dev team.")
        setPromptReady(true)
      }

      setIsLoading(false)
    }, 30000) // 30秒

    // 等待API完成（但不超过30秒）
    await apiCall

    // 如果30秒还没到，继续等待直到30秒
    // 超时检查会处理最终的显示逻辑
  }

  const getAnalysisText = () => {
    if (!image) return "Waiting for image upload..."
    if (isAnalyzing) return "Analyzing image, please wait..."
    if (!promptReady) return "Processing..."
    if (prompt.startsWith("⚠️")) return prompt
    return "Your image has been successfully analyzed!"
  }

  const isOnCooldown = apePower.remainingCooldown && apePower.remainingCooldown > 0
  const canGenerate = apePower.power >= 33 && !isOnCooldown

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white relative">
      <BackgroundEffect />
      <Header />

      {/* Main Content */}
      <main className="flex flex-col items-center px-4 md:px-6 py-8 md:py-16 relative z-20">
        {/* Title */}
        <div className="w-full max-w-6xl mb-8 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white text-left">
            Upload your photo,
            <br />
            get your ApePic
          </h1>
          <p className="text-gray-400 text-left text-sm md:text-base">
            Transform your photos into amazing monkey characters with our AI-powered image generator
          </p>
        </div>

        {/* Three Panels - Mobile: Stack vertically, Desktop: Side by side */}
        <div className="flex flex-col lg:flex-row gap-4 md:gap-8 w-full max-w-6xl">
          {/* Upload Panel */}
          <div
            className="flex-1 lg:flex-[2.5] bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 md:p-8 flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px] cursor-pointer hover:border-orange-500/50 transition-all shadow-lg"
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={handleClick}
          >
            {/* 隐藏的文件输入框 */}
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

            {previewUrl ? (
              <img
                src={previewUrl || "/placeholder.svg"}
                alt="Uploaded"
                className="max-h-48 md:max-h-64 rounded-lg shadow-xl"
              />
            ) : (
              <div className="text-center">
                <div className="w-16 md:w-20 h-16 md:h-20 rounded-full bg-gradient-to-br from-orange-400 to-pink-600 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Upload className="w-8 md:w-10 h-8 md:h-10 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-2">Upload Image</h3>
                <p className="text-gray-400 text-sm md:text-base">Click to upload or drag and drop</p>
              </div>
            )}
          </div>

          {/* AI Vision Analysis Panel */}
          <div className="flex-1 lg:flex-[1.2] bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-4 md:p-4 flex flex-col justify-center min-h-[250px] md:min-h-[400px] shadow-lg">
            <div className="text-center">
              <div className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center mx-auto mb-3 md:mb-4">
                {isAnalyzing ? (
                  <Eye className={`w-5 md:w-6 h-5 md:h-6 text-white animate-pulse`} />
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 md:w-6 h-5 md:h-6 text-white"
                  >
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </div>
              <h3 className="text-base md:text-lg font-semibold mb-2 md:mb-3">AI Vision Analysis</h3>
              <div className="mb-3 md:mb-4">
                {isAnalyzing ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                ) : null}
                <p className={`text-gray-300 text-xs md:text-sm ${isAnalyzing ? "mt-2" : ""}`}>{getAnalysisText()}</p>
              </div>

              {/* 显示冷却时间 - 始终显示，但值为0时显示为0m 0s */}
              <div className="mb-3 md:mb-4 p-2 bg-orange-500/20 border border-orange-500/30 rounded-lg">
                <div className="flex items-center justify-center gap-2 text-orange-400">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-medium">
                    Cooldown: {apePower.remainingCooldown ? formatCooldown(apePower.remainingCooldown) : "0m 0s"}
                  </span>
                </div>
              </div>

              {isLoading && (
                <div className="mb-3 md:mb-4">
                  <p className="text-xs font-medium mb-2 md:mb-3">Generating your image... (Estimated time: 30s)</p>
                  <div className="w-full bg-gray-700 rounded-full h-1.5 mb-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-400 to-purple-600 h-1.5 rounded-full transition-all duration-100 ease-out"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-400">{Math.round(progress)}% complete</p>
                </div>
              )}

              {promptReady && !prompt.startsWith("⚠️") && !generateError && !isAnalyzing && (
                <button
                  onClick={handleGenerate}
                  disabled={isLoading || (resultImage !== "" && imageLoaded) || !canGenerate}
                  className={`px-4 md:px-6 py-2 rounded-lg font-semibold transition-all text-xs md:text-sm ${
                    isLoading || (resultImage && imageLoaded) || !canGenerate
                      ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-blue-500/20"
                  }`}
                >
                  {isLoading
                    ? "Generating..."
                    : resultImage && imageLoaded
                      ? "Generated"
                      : apePower.power < 33
                        ? "Insufficient Power"
                        : isOnCooldown
                          ? "On Cooldown"
                          : "Generate Image (-33 ⚡)"}
                </button>
              )}
            </div>
          </div>

          {/* Result Panel */}
          <div className="flex-1 lg:flex-[2.5] bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 md:p-8 flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px] shadow-lg">
            {generateError ? (
              <div className="text-4xl md:text-6xl text-red-500">⚠️</div>
            ) : resultImage ? (
              <div className="text-center">
                <div className="relative mb-4 md:mb-6 overflow-hidden rounded-lg shadow-2xl">
                  <img
                    src={resultImage || "/placeholder.svg"}
                    alt="Result"
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                    className={`max-h-48 md:max-h-64 transition-all duration-5000 ${showRevealEffect ? "filter-none" : "filter blur-md"}`}
                    style={{
                      clipPath: showRevealEffect ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
                      transition: showRevealEffect ? "clip-path 5s ease-out, filter 5s ease-out" : "none",
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-gradient-to-br from-orange-400 to-pink-600 flex items-center justify-center mx-auto mb-4 md:mb-6 opacity-30">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 md:w-8 h-6 md:h-8 text-white"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                </div>
                <p className="text-gray-400 text-sm md:text-base">Result image will appear here</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
