interface HeroSectionProps {
  title: string
  subtitle: string
  backgroundImage: string
}

export default function HeroSection({ title, subtitle }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-blue-600 to-purple-600 bg-[length:300%_300%] animate-gradient" />

      {/* Soft blobs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-400/40 rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-blue-400/40 rounded-full blur-3xl" />
      <div className="absolute bottom-[-200px] left-1/3 w-[400px] h-[400px] bg-indigo-400/40 rounded-full blur-3xl" />

      {/* Subtle texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] bg-[size:24px_24px]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
          {title}
        </h1>
        <p className="text-xl md:text-2xl text-white/90 max-w-2xl">
          {subtitle}
        </p>
      </div>

    </section>
  )
}
