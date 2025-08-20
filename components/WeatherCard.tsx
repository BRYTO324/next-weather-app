"use client";

interface WeatherCardProps {
  city: string;
  temp: number;
  condition: string;
  description: string;
  humidity: number;
  wind: number;
  icon: string;
}

export default function WeatherCard({
  city,
  temp,
  condition,
  description,
  humidity,
  wind,
  icon,
}: WeatherCardProps) {
  return (
    <div className="max-w-sm w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center">
      {/* City Name */}
      <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">{city}</h2>

      {/* Weather Icon */}
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={description}
        className="mx-auto mb-2"
      />

      {/* Condition & Description */}
      <p className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300">
        {condition} - {description}
      </p>

      {/* Temperature */}
      <p className="text-3xl font-bold mb-2 text-gray-900 dark:text-gray-100">
        {temp}°C
      </p>

      {/* Humidity & Wind */}
      <div className="flex justify-around text-gray-700 dark:text-gray-300 mt-4">
        <p>💧 {humidity}%</p>
        <p>💨 {wind} m/s</p>
      </div>
    </div>
  );
}
