import { Link } from "react-router-dom"

import HeroSection from "../components/HeroSection"
import CTASection from "../components/CTASection"

import ukHero from "../assets/backgrounds/uk-hero.webp"
import ctaBg from "../assets/backgrounds/uk-cta.webp"

const countries = [
  { name: "USA", path: "/countries/usa", flag: "🇺🇸" },
  { name: "UK", path: "/countries/uk", flag: "🇬🇧" },
  { name: "Canada", path: "/countries/canada", flag: "🇨🇦" },
  { name: "Australia", path: "/countries/australia", flag: "🇦🇺" },
  { name: "Germany", path: "/countries/germany", flag: "🇩🇪" },
]

const Countries = () => {
  return (
    <main className="bg-white">
      {/* HERO SECTION */}
      <HeroSection
        title="Study in the UK 🇬🇧"
        subtitle="Expert SOPs for Russell Group universities."
        backgroundImage={ukHero}
      />

      {/* COUNTRIES GRID */}
      <section className="min-h-screen">
        <h1 className="text-4xl font-bold text-center mb-12">
          Study Abroad Destinations 🌍
        </h1>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {countries.map((country) => (
            <Link
              key={country.name}
              to={country.path}
              className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition text-center"
            >
              <div className="text-5xl mb-4">{country.flag}</div>
              <h2 className="text-2xl font-semibold">{country.name}</h2>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <CTASection
        title="Ready to Study Abroad?"
        subtitle="Get expert SOP & LOR guidance tailored to your dream university."
        backgroundImage={ctaBg}
      />
    </main>
  )
}

export default Countries
