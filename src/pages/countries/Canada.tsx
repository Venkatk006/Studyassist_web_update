import useSEO from "../../hooks/useSEO"
import CountryTimeline from "../../components/CountryTimeline"
import CountryCard from "../../components/CountryCard"

export default function Germany() {
  useSEO({
    title: "Study in Germany | SOP & LOR Writing Services",
    description:
      "Expert SOP and LOR assistance for students planning to study in Germany.",
    keywords: "Study in Germany, SOP for Germany, LOR for Germany",
  })

  const universities = [
    {
      name: "Technical University of Munich",
      description: "Top university for engineering, AI, and innovation.",
      image: "https://source.unsplash.com/600x400/?germany,university",
      link: "https://www.tum.de",
    },
    {
      name: "Heidelberg University",
      description: "Germany’s oldest university with strong research focus.",
      image: "https://source.unsplash.com/600x400/?heidelberg,university",
      link: "https://www.uni-heidelberg.de",
    },
    {
      name: "RWTH Aachen University",
      description: "Renowned for applied sciences and engineering.",
      image: "https://source.unsplash.com/600x400/?aachen,university",
      link: "https://www.rwth-aachen.de",
    },
  ]

  const steps = [
    { title: "Choose Public or Private University", description: "Public universities offer low or no tuition fees." },
    { title: "Prepare SOP", description: "German SOPs focus on academic intent and research interest." },
    { title: "Language Requirements", description: "IELTS/TestDaF depending on course language." },
    { title: "Apply via Uni-Assist", description: "Most applications go through Uni-Assist." },
    { title: "Student Visa", description: "Apply for German student visa with blocked account." },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6 text-center">
        Study in Germany 🇩🇪
      </h1>

      {/* Universities */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
        {universities.map((uni) => (
          <CountryCard key={uni.name} {...uni} />
        ))}
      </div>

      {/* Timeline */}
      <CountryTimeline steps={steps} />
    </div>
  )
}
