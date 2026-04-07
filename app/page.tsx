import Image from "next/image"

export default function InProgressPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
      {/* Chicco Logo */}
      <div className="mb-10">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GnopUi0j4LGAejDt6mbTJdPci8jmHM.png"
          alt="Chicco Logo"
          width={180}
          height={100}
          className="h-auto"
          priority
        />
      </div>

      {/* Main Content */}
      <div className="max-w-3xl space-y-6">
        {/* Big Tinyway.eu Title */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-[#003366] tracking-tight">
          Tinyway.eu
        </h1>

        {/* Marketplace Subtitle */}
        <p className="text-xl md:text-2xl text-[#003366]/60 font-medium tracking-wide">
          Online Baltics Marketplace
        </p>

        {/* Website Building Message */}
        <p className="text-2xl md:text-3xl lg:text-4xl text-[#003366]/70 font-light">
          Website is under construction
        </p>

        {/* Divider */}
        <div className="w-24 h-1 bg-[#003366]/30 mx-auto my-8" />

        {/* Partner Info */}
        <p className="text-xl md:text-2xl text-[#003366]/80 font-medium">
          Official Chicco Partner in the Baltics
        </p>

        {/* Contact */}
        <div className="mt-8 space-y-2">
          <p className="text-[#003366]/50 text-sm uppercase tracking-widest">
            Get in touch
          </p>
          <a
            href="mailto:info@tinyway.eu"
            className="text-[#003366]/70 text-lg md:text-xl hover:text-[#003366] transition-colors"
          >
            info@tinyway.eu
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-4 left-4 text-[#003366]/40 text-sm">
        @2026 TinyWay. All rights reserved.
      </div>
    </main>
  )
}
