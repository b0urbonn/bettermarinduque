import { useEffect, useState } from 'react';

// Open-Meteo model forecasts (CC BY 4.0). They are not official warnings.
const boac = 'latitude=13.45&longitude=121.84';
const crossing = 'latitude=13.72&longitude=121.74';
const days = 'timezone=Asia%2FManila&forecast_days=4';

const weatherUrl =
  `https://api.open-meteo.com/v1/forecast?${boac}&${days}` +
  '&current=temperature_2m,weather_code,wind_speed_10m,is_day' +
  '&daily=weather_code,temperature_2m_max,precipitation_probability_max';
const marineUrl =
  `https://marine-api.open-meteo.com/v1/marine?${crossing}&${days}` +
  '&current=wave_height&daily=wave_height_max';

export type Sky = 'clear' | 'cloudy' | 'fog' | 'rain' | 'storm';

export interface IslandWeather {
  temperature: number;
  wind: number;
  sky: Sky;
  isDay: boolean;
  /** Metres, halfway between Lucena and Balanacan. */
  waves: number | null;
  wavesTomorrow: number | null;
  days: { date: string; sky: Sky; high: number; rain: number }[];
}

/** Groups WMO weather codes into the few kinds the page shows. */
function skyFrom(code: number): Sky {
  if (code <= 1) return 'clear';
  if (code <= 3) return 'cloudy';
  if (code <= 48) return 'fog';
  return code >= 95 ? 'storm' : 'rain';
}

async function getJson(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Forecast: ${response.status}`);
  return response.json();
}

async function load(): Promise<IslandWeather> {
  const [weather, marine] = await Promise.all([
    getJson(weatherUrl),
    getJson(marineUrl).catch(() => null),
  ]);
  return {
    temperature: Math.round(weather.current.temperature_2m),
    wind: Math.round(weather.current.wind_speed_10m),
    sky: skyFrom(weather.current.weather_code),
    isDay: weather.current.is_day === 1,
    waves: marine?.current.wave_height ?? null,
    wavesTomorrow: marine?.daily.wave_height_max[1] ?? null,
    days: (weather.daily.time as string[]).slice(1).map((date, index) => ({
      date,
      sky: skyFrom(weather.daily.weather_code[index + 1]),
      high: Math.round(weather.daily.temperature_2m_max[index + 1]),
      rain: weather.daily.precipitation_probability_max[index + 1] ?? 0,
    })),
  };
}

let cached: { at: number; result: Promise<IslandWeather> } | undefined;

/** The forecast, `undefined` while loading, or `null` if it is unavailable. */
export function useIslandWeather() {
  const [weather, setWeather] = useState<IslandWeather | null>();

  useEffect(() => {
    let current = true;
    if (!cached || Date.now() - cached.at > 15 * 60_000) {
      cached = { at: Date.now(), result: load() };
    }
    cached.result.then(
      result => current && setWeather(result),
      () => {
        cached = undefined;
        if (current) setWeather(null);
      }
    );
    return () => {
      current = false;
    };
  }, []);

  return weather;
}
