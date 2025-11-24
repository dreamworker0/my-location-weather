import { WeatherDashboardData, WeatherCondition, DayPartForecast, DailyForecast } from "../types";

// Open-Meteo WMO Weather interpretation codes
const getWeatherCondition = (code: number): WeatherCondition => {
  if (code === 0) return WeatherCondition.Clear;
  if (code === 1 || code === 2 || code === 3) return WeatherCondition.Cloudy;
  if (code === 45 || code === 48) return WeatherCondition.Foggy;
  if (code >= 51 && code <= 67) return WeatherCondition.Rainy; // Drizzle & Rain
  if (code >= 71 && code <= 77) return WeatherCondition.Snowy; // Snow
  if (code >= 80 && code <= 82) return WeatherCondition.Rainy; // Rain showers
  if (code >= 85 && code <= 86) return WeatherCondition.Snowy; // Snow showers
  if (code >= 95 && code <= 99) return WeatherCondition.Stormy; // Thunderstorm
  return WeatherCondition.Sunny; // Default fallback
};

const getKoreanDescription = (code: number): string => {
  switch (code) {
    case 0: return "하늘이 아주 맑고 쾌청합니다.";
    case 1: return "대체로 맑은 날씨입니다.";
    case 2: return "구름이 조금 낀 날씨입니다.";
    case 3: return "구름이 많고 흐립니다.";
    case 45: case 48: return "안개가 짙게 끼어 시야가 흐립니다.";
    case 51: case 53: case 55: return "가벼운 이슬비가 내리고 있습니다.";
    case 56: case 57: return "진눈깨비가 내릴 수 있습니다.";
    case 61: case 63: case 65: return "비가 내리고 있습니다. 우산을 챙기세요.";
    case 66: case 67: return "비가 얼어 내리는 궂은 날씨입니다.";
    case 71: case 73: case 75: return "눈이 내리고 있습니다.";
    case 77: return "싸락눈이 내립니다.";
    case 80: case 81: case 82: return "갑작스러운 소나기가 내릴 수 있습니다.";
    case 85: case 86: return "눈보라가 치고 있습니다.";
    case 95: case 96: case 99: return "천둥 번개를 동반한 폭풍우가 칩니다.";
    default: return "평범한 날씨입니다.";
  }
};

export const fetchWeatherForLocation = async (lat: number, lon: number): Promise<WeatherDashboardData> => {
  try {
    // 1. Get Location Name (Reverse Geocoding using BigDataCloud Free API)
    let locationName = "알 수 없는 위치";
    try {
        const geoResponse = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=ko`);
        const geoData = await geoResponse.json();
        // Construct a readable address: City + District (Locality)
        const city = geoData.city || geoData.principalSubdivision || "";
        const locality = geoData.locality || "";
        locationName = locality && city && locality !== city ? `${city} ${locality}` : (city || locality || "현재 위치");
    } catch (e) {
        console.error("Reverse geocoding failed", e);
        locationName = `위도 ${lat.toFixed(2)}, 경도 ${lon.toFixed(2)}`;
    }

    // 2. Get Weather Data from Open-Meteo
    const params = new URLSearchParams({
      latitude: lat.toString(),
      longitude: lon.toString(),
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,wind_speed_10m',
      hourly: 'temperature_2m,weather_code,is_day', // For today's breakdown
      daily: 'weather_code,temperature_2m_max,temperature_2m_min',
      timezone: 'auto',
      forecast_days: '8' // Today + 7 days
    });

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    const response = await fetch(weatherUrl);
    
    if (!response.ok) {
      throw new Error("Weather API call failed");
    }
    
    const data = await response.json();

    // Transform Data
    const current = data.current;
    
    // Calculate Today's Breakdown (Morning 09:00, Lunch 12:00, Evening 18:00)
    // Open-Meteo hourly data starts at 00:00 of the current day (due to timezone=auto matching the location)
    const getForecastPart = (hour: number, periodName: string): DayPartForecast => {
        // Simple index mapping: index 9 = 09:00
        const idx = hour; 
        const code = data.hourly.weather_code[idx];
        return {
            period: periodName,
            temp: data.hourly.temperature_2m[idx],
            condition: getWeatherCondition(code),
            description: getKoreanDescription(code)
        };
    };

    const todayForecast: DayPartForecast[] = [
        getForecastPart(9, '아침'),
        getForecastPart(12, '점심'),
        getForecastPart(18, '저녁')
    ];

    // Weekly Forecast
    const weeklyForecast: DailyForecast[] = [];
    const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
    
    // Start from index 1 (Tomorrow) to 7
    for (let i = 1; i < data.daily.time.length; i++) {
        const dateObj = new Date(data.daily.time[i]);
        weeklyForecast.push({
            dayName: days[dateObj.getDay()],
            date: `${dateObj.getMonth() + 1}월 ${dateObj.getDate()}일`,
            maxTemp: data.daily.temperature_2m_max[i],
            minTemp: data.daily.temperature_2m_min[i],
            condition: getWeatherCondition(data.daily.weather_code[i])
        });
    }

    return {
      current: {
        locationName: locationName,
        temp: current.temperature_2m,
        condition: getWeatherCondition(current.weather_code),
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        description: getKoreanDescription(current.weather_code),
        feelsLike: current.apparent_temperature
      },
      todayForecast,
      weeklyForecast,
      sources: [
        { uri: "https://open-meteo.com/", title: "Open-Meteo Weather API" },
        { uri: "https://www.bigdatacloud.com/", title: "BigDataCloud Geocoding" }
      ]
    };

  } catch (error) {
    console.error("Error fetching weather:", error);
    throw new Error("날씨 정보를 가져오는 중 오류가 발생했습니다.");
  }
};