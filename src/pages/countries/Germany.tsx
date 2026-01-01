import useSEO from "../../hooks/useSEO"
import CountryTimeline from "../../components/CountryTimeline"

export default function Germany() {
  useSEO({
    title: "Study in Germany | SOP & LOR Writing Services",
    description:
      "Expert SOP and LOR assistance for students planning to study in Germany.",
    keywords: "Study in Germany, SOP for Germany, LOR for Germany",
  })

  const steps = [
    { title: "Choose Public or Private University", description: "Public universities offer low or no tuition fees." },
    { title: "Prepare SOP", description: "German SOPs focus on academic intent and research interest." },
    { title: "Language Requirements", description: "IELTS/TestDaF depending on course language." },
    { title: "Apply via Uni-Assist", description: "Most applications go through Uni-Assist." },
    { title: "Student Visa", description: "Apply for German student visa with blocked account." },
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-4">Study in Germany 🇩🇪</h1>
      <CountryTimeline steps={steps} />
    </div>
  )
}
