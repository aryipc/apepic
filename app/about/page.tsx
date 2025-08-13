"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <Header />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-16">
        <div className="text-center mb-8 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">About ApePic</h1>
          <p className="text-gray-400 text-lg md:text-xl">Transform yourself into amazing monkey characters with AI</p>
        </div>

        <div className="space-y-8 md:space-y-12">
          {/* What is ApePic */}
          <section className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white">What is ApePic?</h2>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
              ApePic is an innovative AI-powered platform that transforms your photos into unique monkey character
              illustrations. Using advanced computer vision and image generation technology, we analyze your facial
              features, clothing, and style to create personalized manga-style monkey avatars.
            </p>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              Whether you want to create fun profile pictures, unique avatars for gaming, or just explore your creative
              side, ApePic makes it easy and entertaining to see yourself as a cool monkey character.
            </p>
          </section>

          {/* How it Works */}
          <section className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-gradient-to-br from-orange-400 to-pink-600 flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg md:text-2xl font-bold text-white">1</span>
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-white">Upload Your Photo</h3>
                <p className="text-gray-400 text-sm md:text-base">
                  Simply drag and drop or upload a clear photo of yourself
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg md:text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-white">AI Analysis</h3>
                <p className="text-gray-400 text-sm md:text-base">
                  Our AI analyzes your features, clothing, and style details
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-gradient-to-br from-green-400 to-blue-600 flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg md:text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-white">Get Your Monkey</h3>
                <p className="text-gray-400 text-sm md:text-base">
                  Receive your unique manga-style monkey character in seconds
                </p>
              </div>
            </div>
          </section>

          {/* Technology */}
          <section className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white">Our Technology</h2>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
              ApePic leverages well-known and secure AI tools for high-quality image generation, including:
            </p>
            <ul className="text-gray-300 text-base md:text-lg space-y-2 ml-6">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-400 rounded-full mr-3"></span>
                Advanced computer vision for facial feature detection
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-400 rounded-full mr-3"></span>
                Custom prompt engineering for consistent manga-style results
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-400 rounded-full mr-3"></span>
                Real-time image processing with performance optimization
              </li>
            </ul>
          </section>

          {/* Data Safety & Privacy */}
          <section className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white">Data Safety & Privacy</h2>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
              Your privacy is important to us. ApePic <strong>does not collect or store your uploaded photos</strong>,
              and we <strong>do not require email addresses, logins, or any personal information</strong>.
            </p>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
              All image processing happens securely on trusted platforms, and no data is shared with any third parties.
            </p>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
              We do not send newsletters, marketing emails, or any form of unsolicited communication.
            </p>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              ApePic is built purely for fun and personal entertainment, with no intent to misuse user data.
            </p>
          </section>

          {/* Mission */}
          <section className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-white">Our Mission</h2>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              We believe in making AI accessible and fun for everyone. Our mission is to democratize creative AI tools
              and help people express themselves in new and exciting ways. ApePic is just the beginning of our journey
              to bring joy and creativity to the world through artificial intelligence.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
