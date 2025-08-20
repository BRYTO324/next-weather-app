import SearchBar from "@/components/SearchBar"; 
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 dark:from-gray-800 dark:via-gray-900 dark:to-black p-6">
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-2xl rounded-2xl p-10 max-w-lg w-full text-center">
        
        {/* Title */}
        <h1 className="text-5xl font-extrabold mb-4 text-gray-900 dark:text-white drop-shadow-lg">
          Bryto Weather App🌤️
        </h1>

        {/* Subtitle */}
        <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg">
          Get real-time weather updates and 7-day forecasts 🌍
        </p>

        {/* Search bar */}
        <div className="mb-6">
          <SearchBar />
        </div>

        {/* Navigation */}
        <div className="mt-6 space-x-4">
          <Link 
            href="/about" 
            className="px-6 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            About
          </Link>
          <Link 
            href="/forecast" 
            className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
          >
            Forecast
          </Link>
        </div>

        {/* Footer */}
        <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
          Made with ❤️ by Bryto
        </p>
      </div>
    </main>
  );
}
