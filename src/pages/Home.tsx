import { useNavigate } from "react-router-dom"

import CTASection from "../components/CTASection"
import CountriesSection from "./Countries"

import ctaBg from "../assets/backgrounds/home-cta.webp"

/* ================= FEATURE CARD ================= */
const Feature = ({
  title,
  desc,
}: {
  title: string
  desc: string
}) => (
  <div className="p-8 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 shadow hover:shadow-lg transition">
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-slate-600">{desc}</p>
  </div>
)

export default function Home() {
  const navigate = useNavigate()

  return (
    <main className="min-h-screen bg-transparent overflow-x-hidden">

      {/* ================= HERO SECTION ================= */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-28 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Your Path to{" "}
            <span className="text-yellow-300">Top Universities</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Get expert guidance for SOPs, LORs, and admissions to study abroad programs.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <button
              onClick={() => navigate("/get-started")}
              className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
            >
              Get Started
            </button>

            <button
              onClick={() => navigate("/universities")}
              className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-indigo-600 transition"
            >
              Explore Universities
            </button>
          </div>
        </div>
      </section>

      {/* ================= STUDY ABROAD DESTINATIONS ================= */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Study Abroad Destinations
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { country: "United Kingdom", flag: "🇬🇧" },
              { country: "United States", flag: "🇺🇸" },
              { country: "Canada", flag: "🇨🇦" },
              { country: "Australia", flag: "🇦🇺" },
              { country: "Germany", flag: "🇩🇪" },
            ].map((item) => (
              <div
                key={item.country}
                className="bg-white rounded-2xl p-8 shadow hover:shadow-xl hover:-translate-y-1 transition text-center"
              >
                <div className="text-5xl mb-4">{item.flag}</div>
                <h3 className="text-xl font-semibold">
                  Study in {item.country}
                </h3>
                <p className="text-slate-600 mt-2">
                  Top universities, scholarships & visa guidance.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE STUDYASSIST ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose StudyAssist?
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <Feature
              title="AI SOP Builder"
              desc="Create strong SOPs tailored to universities."
            />
            <Feature
              title="LOR Guidance"
              desc="Step-by-step professional LOR support."
            />
            <Feature
              title="Admission Roadmap"
              desc="Track applications and deadlines easily."
            />
          </div>
        </div>
      </section>

      {/* ================= COUNTRIES SECTION ================= */}
      <section className="relative py-20 bg-gray-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#e5e7eb_1px,transparent_0)] bg-[size:24px_24px] opacity-40" />
        <div className="relative z-10">
          <CountriesSection />
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="relative overflow-hidden">
        <CTASection
          title="Ready to Study Abroad?"
          subtitle="Get expert SOP & LOR guidance tailored to your dream university."
          backgroundImage={ctaBg}
        />
      </section>

    </main>
  )
}
