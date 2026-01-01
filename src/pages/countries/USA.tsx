import useSEO from "../../hooks/useSEO"
import CountryTimeline from "../../components/CountryTimeline"
import CountryCard from "../../components/CountryCard"

export default function USA() {
  useSEO({
    title: "Study in USA | SOP & LOR Writing Services",
    description: "Professional SOP and LOR guidance for studying in the USA.",
    keywords: "Study in USA, SOP for USA, LOR for USA",
  })

  const universities = [
    {
      name: "Harvard University",
      description: "World-leading university in academics and research.",
      image: "https://source.unsplash.com/600x400/?harvard,university",
      link: "https://www.harvard.edu",
    },
    {
      name: "Stanford University",
      description: "Innovation hub in Silicon Valley.",
      image: "https://source.unsplash.com/600x400/?stanford,university",
      link: "https://www.stanford.edu",
    },
    {
      name: "MIT",
      description: "Top-ranked university for technology and engineering.",
      image: "https://source.unsplash.com/600x400/?mit,university",
      link: "https://www.mit.edu",
    },
  ]

  const steps = [
    { title: "Shortlist Universities", description: "Select based on rankings and budget." },
    { title: "Prepare SOP & LORs", description: "Strong focus on achievements and goals." },
    { title: "Standardized Tests", description: "GRE/GMAT + IELTS/TOEFL." },
    { title: "Apply Online", description: "Submit applications via university portals." },
    { title: "F1 Visa", description: "Apply for US student visa." },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6 text-center">
        Study in USA 🇺🇸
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
