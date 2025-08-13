"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <Header />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-16">
        <div className="text-center mb-8 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">Privacy Policy</h1>
          <p className="text-gray-400 text-lg md:text-xl">Last updated: January 2025</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 p-6 md:p-8 space-y-6 md:space-y-8">
          <section>
            <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">1. Information We Collect</h2>
            <p className="text-gray-300 leading-relaxed mb-4 text-sm md:text-base">
              ApePic is committed to protecting your privacy. We collect minimal information necessary to provide our
              service:
            </p>
            <ul className="text-gray-300 space-y-2 ml-6">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">
                  <strong>Photos:</strong> Images you upload for processing (temporarily stored during generation only
                  and never shared or reused)
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">
                  <strong>Usage Data:</strong> Basic analytics to improve our service (anonymized)
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">
                  <strong>Technical Data:</strong> IP address, browser type, and device information
                </span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">2. How We Use Your Information</h2>
            <p className="text-gray-300 leading-relaxed mb-4 text-sm md:text-base">
              We use the collected information for:
            </p>
            <ul className="text-gray-300 space-y-2 ml-6">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">Processing your photos to generate monkey character images</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">Improving our AI models and service quality</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">Analyzing usage patterns to enhance user experience</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">Preventing abuse and ensuring service security</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">3. Data Storage and Security</h2>
            <div className="space-y-4">
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                <strong>Photo Storage:</strong> Your original photos are processed in real-time and are{" "}
                <strong>NOT permanently stored</strong> on our servers. Photos are automatically deleted after
                processing is complete.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                <strong>Generated Images:</strong> The monkey character images we generate may be temporarily cached for
                performance reasons but are not permanently associated with your identity.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                <strong>Security:</strong> We implement industry-standard security measures including encryption in
                transit and at rest, secure API endpoints, and regular security audits.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">4. Third-Party Services</h2>
            <p className="text-gray-300 leading-relaxed mb-4 text-sm md:text-base">
              ApePic uses the following third-party services:
            </p>
            <ul className="text-gray-300 space-y-2 ml-6">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">
                  <strong>OpenAI:</strong> For image analysis and generation (subject to OpenAI's privacy policy)
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">
                  <strong>Vercel:</strong> For hosting and deployment (subject to Vercel's privacy policy)
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">
                  <strong>Analytics:</strong> Anonymous usage analytics to improve our service
                </span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">5. Your Rights</h2>
            <p className="text-gray-300 leading-relaxed mb-4 text-sm md:text-base">You have the right to:</p>
            <ul className="text-gray-300 space-y-2 ml-6">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">
                  Know what personal information we collect and how it's used
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">
                  Request deletion of your data (though photos are automatically deleted)
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">Opt out of promotional use of generated images</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-400 rounded-full mr-3 mt-2"></span>
                <span className="text-sm md:text-base">Contact us with privacy concerns or questions</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">6. Children's Privacy</h2>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
              ApePic is not intended for children under 13 years of age. We do not knowingly collect personal
              information from children under 13. If you are a parent or guardian and believe your child has provided us
              with personal information, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">7. Changes to This Policy</h2>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new
              Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy
              Policy periodically for any changes.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">8. No Email or Spam Activity</h2>
            <div className="space-y-3">
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                ApePic does not send any emails, newsletters, marketing campaigns, or promotional messages.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                We do not collect email addresses, nor do we engage in any unsolicited outreach.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                Our platform is purely web-based and intended for user-initiated use only.
              </p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
