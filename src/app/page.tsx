"use client"
import Link from "next/link";
import { useState } from "react";

export default function UrlShortener() {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch("/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data);
      } else {
        const errorData = await response.json();
        setError(errorData.error || "Something went wrong");
      }
    } catch (error: any) {
      console.error(error);
      setError(error.message || "Network error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          🔗 URL Shortener
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="url"
            placeholder="Enter your URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
          />

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 rounded-xl text-white font-medium transition-all ${
              isLoading
                ? "bg-purple-400 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700"
            }`}
          >
            {isLoading ? "Shortening..." : "Shorten URL"}
          </button>

          {error && (
            <p className="text-red-600 text-sm font-medium mt-2">{error}</p>
          )}
        </form>

        {result?.result && (
          <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-xl">
            <p className="text-gray-700 font-medium mb-1">Your short link:</p>
            <Link
              href={`/api/${result.result.shortUrl.split("/")[1]}`}
              target="_blank"
              className="text-purple-600 font-semibold hover:underline break-all"
            >
              {result.result.shortUrl}
            </Link>
          </div>
        )}
      </div>

      <p className="text-white/80 mt-6 text-sm">
        Built with ❤️ using <span className="font-semibold">Next.js + Tailwind</span>
      </p>
    </div>
  );
}
