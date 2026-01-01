import useSEO from "../../hooks/useSEO"
import CountryTimeline from "../../components/CountryTimeline"
import CountryCard from "../../components/CountryCard"

export default function Australia() {
  useSEO({
    title: "Study in Australia | SOP & LOR Writing Services",
    description: "Professional SOP and LOR help for Australian universities.",
    keywords: "Study in Australia, SOP for Australia, LOR for Australia",
  })

  const universities = [
    {
      name: "University of Melbourne",
      description: "Australia’s top-ranked university.",
      image: "https://source.unsplash.com/600x400/?melbourne,university",
      link: "https://www.unimelb.edu.au",
    },
    {
      name: "Australian National University",
      description: "Research-focused university in Canberra.",
      image: "https://source.unsplash.com/600x400/?australia,university",
      link: "https://www.anu.edu.au",
    },
    {
      name: "University of Sydney",
      description: "Global university with strong employability.",
      image: "https://source.unsplash.com/600x400/?sydney,university",
      link: "https://www.sydney.edu.au",
    },
  ]

  const steps = [
    { title: "Choose Course", description: "High employability-focused programs." },
    { title: "Prepare SOP", description: "Clear career-oriented SOP." },
    { title: "English Test", description: "IELTS or PTE accepted." },
    { title: "Apply Online", description: "Direct university applications." },
    { title: "Student Visa", description: "Apply for subclass 500 visa." },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6 text-center">
        Study in Australia 🇦🇺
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
