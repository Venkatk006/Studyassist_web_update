import useSEO from "../../hooks/useSEO"
import CountryTimeline from "../../components/CountryTimeline"
import CountryCard from "../../components/CountryCard"

export default function UK() {
  useSEO({
    title: "Study in UK | SOP & LOR Writing Services",
    description: "SOP and LOR assistance for UK universities.",
    keywords: "Study in UK, SOP for UK, LOR for UK",
  })

  const universities = [
    {
      name: "University of Oxford",
      description: "World’s oldest English-speaking university.",
      image: "https://source.unsplash.com/600x400/?oxford,university",
      link: "https://www.ox.ac.uk",
    },
    {
      name: "University of Cambridge",
      description: "Top-ranked global research university.",
      image: "https://source.unsplash.com/600x400/?cambridge,university",
      link: "https://www.cam.ac.uk",
    },
    {
      name: "Imperial College London",
      description: "Leading STEM-focused university.",
      image: "https://source.unsplash.com/600x400/?london,university",
      link: "https://www.imperial.ac.uk",
    },
  ]

  const steps = [
    { title: "Choose Course", description: "1-year master’s programs available." },
    { title: "Prepare SOP", description: "Academic-focused SOP required." },
    { title: "English Test", description: "IELTS mandatory." },
    { title: "Apply via UCAS", description: "Centralized application system." },
    { title: "Student Visa", description: "Apply for UK Tier 4 visa." },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6 text-center">
        Study in UK 🇬🇧
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
        {universities.map((uni) => (
          <CountryCard key={uni.name} {...uni} />
        ))}
      </div>

      <CountryTimeline steps={steps} />
    </div>
  )
}
