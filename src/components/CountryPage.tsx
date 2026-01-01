type University = {
  name: string
  city: string
  rank: string
  website: string
}

type Props = {
  title: string
  description: string
  universities: University[]
}

export default function CountryPage({
  title,
  description,
  universities,
}: Props) {
  return (
    <div className="min-h-screen px-6 py-24">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
          {title}
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          {description}
        </p>
      </div>

      {/* Universities */}
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2">
        {universities.map((uni) => (
          <div
            key={uni.name}
            className="bg-white/90 backdrop-blur rounded-2xl p-8 shadow-lg hover:shadow-xl transition"
          >
            <h3 className="text-2xl font-bold mb-2">
              {uni.name}
            </h3>
            <p className="text-slate-600 mb-1">📍 {uni.city}</p>
            <p className="text-slate-600 mb-4">🏆 {uni.rank}</p>

            <a
              href={uni.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
            >
              Visit Website
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
