// import { Link } from "react-router-dom";
import { TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f7f7f7] flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Background Stripes */}
      <div className="absolute top-0 left-0 w-full h-20 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#f0c019_10px,#f0c019_20px)] opacity-20" />
      <div className="absolute bottom-0 left-0 w-full h-20 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#f0c019_10px,#f0c019_20px)] opacity-20" />

      {/* Icon */}
      <TriangleAlert className="w-20 h-20 text-yellow-500 mb-4 animate-pulse" />

      {/* Main Text */}
      <h1 className="text-7xl font-extrabold text-gray-900 tracking-wide">
        404
      </h1>

      <p className="text-xl text-gray-700 mt-2 text-center max-w-md">
        Siz izlayotgan sahifa hozircha qurilish jarayonida.
        {/* <span className="font-semibold">under construction</span>. Looks like
        the crew hasn't finished building this part of the site yet! */}
      </p>

      {/* Button */}
      <Link
        to="/"
        className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-white cursor-pointer  font-semibold px-6 py-3 rounded-md shadow-lg transition"
      >
        Asosiy sahifaga qaytish
      </Link>

      {/* Floating Construction Elements */}
      <div className="absolute rotate-12 top-28 right-8 text-5xl opacity-10 select-none">
        🚧
      </div>
      <div className="absolute -rotate-12 bottom-28 left-8 text-5xl opacity-10 select-none">
        🛠️
      </div>
    </div>
  );
}
