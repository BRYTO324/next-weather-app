"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import WeatherCard from "@/components/WeatherCard";


export default function CityPage() {
  const params = useParams();
  const slug = params?.slug as string | undefined; // get city name from URL
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`/api/weather?city=${slug}`);
        const data = await res.json();

        if (data.error) {
          setError(data.error);
          setWeather(null);
        } else {
          setWeather(data);
        }
      } catch (err) {
        setError("Failed to fetch weather");
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [slug]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

 return (
  <div className="flex flex-col items-center mt-10">
    <WeatherCard
      city={weather.name}
      temp={weather.main.temp}
      condition={weather.weather[0].main}
      description={weather.weather[0].description}
      humidity={weather.main.humidity}
      wind={weather.wind.speed}
      icon={weather.weather[0].icon}
    />
  </div>
);

}
