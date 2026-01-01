import { Link } from "react-router-dom"

type Props = {
  name: string
  description: string
  image: string
  link: string
}

export default function CountryCard({
  name,
  description,
  image,
  link,
}: Props) {
  return (
    <Link
      to={link}
      className="
        block bg-white rounded-xl shadow-lg overflow-hidden
        transition duration-300 transform
        hover:-translate-y-2 hover:shadow-2xl
      "
    >
      <img
        src={image}
        alt={name}
        className="h-44 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2">
          {name}
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </Link>
  )
}
