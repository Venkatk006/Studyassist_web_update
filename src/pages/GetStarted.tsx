import { useState } from "react";

const GetStarted = () => {
  const [status, setStatus] = useState<"IDLE" | "SUCCESS" | "ERROR">("IDLE");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    try {
      const response = await fetch("https://formspree.io/f/xanrkydz", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (response.ok) {
        setStatus("SUCCESS");
        form.reset();
      } else {
        setStatus("ERROR");
      }
    } catch {
      setStatus("ERROR");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-slate-100">
      <div className="max-w-xl w-full rounded-2xl shadow-xl min-h-screen px-6 py-16 bg-slate-100">
        <h1 className="text-3xl font-bold text-center mb-6">
          Get Started with StudyAssist 🚀
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            className="w-full p-3 border rounded-lg"
          />

          <select
            name="preferred_country"
            required
            className="w-full p-3 border rounded-lg"
          >
            <option value="">Preferred Country</option>
            <option>UK</option>
            <option>USA</option>
            <option>Canada</option>
            <option>Australia</option>
          </select>

          <select
            name="intake"
            required
            className="w-full p-3 border rounded-lg"
          >
            <option value="">Preferred Intake</option>
            <option>Fall</option>
            <option>Spring</option>
            <option>Summer</option>
          </select>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Submit
          </button>
        </form>

        {status === "SUCCESS" && (
          <p className="text-green-600 text-center mt-4 font-semibold">
            ✅ Thank you! We’ll contact you soon.
          </p>
        )}

        {status === "ERROR" && (
          <p className="text-red-600 text-center mt-4 font-semibold">
            ❌ Submission failed. Please try again.
          </p>
        )}
      </div>
    </div>
  );
};

export default GetStarted;
