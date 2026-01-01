import { Link } from "react-router-dom"
import { useState } from "react"

export default function Universities() {
  const [search, setSearch] = useState("")

  const universities = [
    { country: "United Kingdom", flag: "🇬🇧", path: "/countries/uk" },
    { country: "United States", flag: "🇺🇸", path: "/countries/usa" },
    { country: "Canada", flag: "🇨🇦", path: "/countries/canada" },
    { country: "Australia", flag: "🇦🇺", path: "/countries/australia" },
    { country: "Germany", flag: "🇩🇪", path: "/countries/germany" },
  ]

  const filtered = universities.filter((u) =>
    u.country.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen px-6 py-24">
      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
        Explore Universities
      </h1>

      {/* Search */}
      <div className="max-w-md mx-auto mb-16">
        <input
          type="text"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-5 py-3 rounded-xl border shadow focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, index) => (
          <Link
            key={item.country}
            to={item.path}
            tabIndex={0}
            aria-label={`Explore universities in ${item.country}`}
            className="group focus:outline-none"
          >
            <div
              className="relative bg-white/90 backdrop-blur rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center cursor-pointer animate-fadeIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Flag */}
              <div className="text-6xl mb-6 transition-transform duration-300 group-hover:scale-110">
                {item.flag}
              </div>

              {/* Country */}
              <h3 className="text-2xl font-bold mb-2 group-hover:text-indigo-600 transition">
                {item.country}
              </h3>

              <p className="text-slate-600 text-lg">
                View top universities & programs
              </p>

              {/* Hover Overlay */}
              <div className="absolute inset-0 rounded-3xl bg-indigo-600/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <span className="text-xl font-semibold">
                  View Details →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
