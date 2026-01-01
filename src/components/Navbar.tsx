import { Link } from "react-router-dom"
import Button from "./Button"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold text-brand-primary">
          StudyAssist
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/countries" className="text-gray-600 hover:text-brand-primary">
            Countries
          </Link>
          <Link to="/contact" className="text-gray-600 hover:text-brand-primary">
            Contact
          </Link>
          <Button to="/contact" size="sm">
            Get Started
          </Button>
        </nav>
      </div>
    </header>
  )
}
