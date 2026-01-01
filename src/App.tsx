import { Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import Contact from "./pages/Contact"
import GetStarted from "./pages/GetStarted"
import Universities from "./pages/Universities"

import Countries from "./pages/Countries"
import NotFound from "./pages/NotFound"

// Country pages
import USA from "./pages/countries/USA"
import UK from "./pages/countries/UK"
import Canada from "./pages/countries/Canada"
import Australia from "./pages/countries/Australia"
import Germany from "./pages/countries/Germany"

// Background image
import bg from "./assets/bg.jpg"

export default function App() {
  return (
    /* 🔹 BACKGROUND IMAGE */
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* 🔹 DARK OVERLAY */}
      <div className="min-h-screen flex flex-col bg-black/50">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            {/* Core pages */}
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/get-started" element={<GetStarted />} />
            <Route path="/universities" element={<Universities />} />

            {/* Countries */}
            <Route path="/countries" element={<Countries />} />
            <Route path="/countries/usa" element={<USA />} />
            <Route path="/countries/uk" element={<UK />} />
            <Route path="/countries/canada" element={<Canada />} />
            <Route path="/countries/australia" element={<Australia />} />
            <Route path="/countries/germany" element={<Germany />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  )
}
