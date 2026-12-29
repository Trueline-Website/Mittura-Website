import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-black flex items-center justify-center px-6 py-36 font-sans antialiased">
      <div className="max-w-lg w-full text-center">
        <span className="font-editorial text-7xl sm:text-8xl text-[#8b2626] block mb-4">
          404
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl font-normal text-black mb-4">
          Page Not Found
        </h1>
        <p className="text-sm text-black/65 mb-8 leading-relaxed">
          Sorry, we couldn&apos;t find that page. It may have been moved or removed.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#8b2626] hover:bg-[#40181A] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="px-6 py-3 border border-black text-black hover:bg-[#8b2626] hover:border-[#8b2626] hover:text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
