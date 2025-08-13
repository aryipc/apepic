import Link from "next/link"

export default function Footer() {
  return (
    <footer className="flex flex-wrap justify-center gap-4 md:gap-8 p-4 md:p-6 mt-8 md:mt-16 border-t border-gray-800/50 backdrop-blur-sm bg-black/30">
      <Link href="/terms" className="text-xs md:text-sm text-gray-400 hover:text-orange-400 transition-colors">
        Terms
      </Link>
      <Link href="/privacy" className="text-xs md:text-sm text-gray-400 hover:text-orange-400 transition-colors">
        Privacy
      </Link>
      <a href="#" className="text-xs md:text-sm text-gray-400 hover:text-orange-400 transition-colors">
        Twitter
      </a>
      <a href="#" className="text-xs md:text-sm text-gray-400 hover:text-orange-400 transition-colors">
        Communities
      </a>
    </footer>
  )
}
