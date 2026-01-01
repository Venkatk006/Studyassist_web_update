import Container from "./Container"

interface CTASectionProps {
  title: string
  subtitle: string
  backgroundImage: string
}

export default function CTASection({
  title,
  subtitle,
  backgroundImage,
}: CTASectionProps) {
  return (
    <section className="relative h-[50vh] max-h-[450px] overflow-hidden bg-white">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-white">
        <Container>
          <div className="max-w-2xl text-center mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              {title}
            </h2>

            <p className="text-lg text-gray-200 mb-8">
              {subtitle}
            </p>

            <a
              href="/contact"
              className="inline-block bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Talk to an Expert
            </a>
          </div>
        </Container>
      </div>
    </section>
  )
}
