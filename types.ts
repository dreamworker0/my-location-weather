export enum WeatherCondition {
  Sunny = 'Sunny',
  Cloudy = 'Cloudy',
  Rainy = 'Rainy',
  Snowy = 'Snowy',
  Stormy = 'Stormy',
  Foggy = 'Foggy',
  Windy = 'Windy',
  Clear = 'Clear'
}

export const WeatherConditionKorean: Record<string, string> = {
  [WeatherCondition.Sunny]: '맑음',
  [WeatherCondition.Cloudy]: '흐림',
  [WeatherCondition.Rainy]: '비',
  [WeatherCondition.Snowy]: '눈',
  [WeatherCondition.Stormy]: '폭풍우',
  [WeatherCondition.Foggy]: '안개',
  [WeatherCondition.Windy]: '바람 강함',
  [WeatherCondition.Clear]: '맑음'
};

export interface DayPartForecast {
  period: string; // '아침', '점심', '저녁'
  temp: number;
  condition: WeatherCondition;
  description: string;
}

export interface DailyForecast {
  dayName: string; // e.g., "월요일"
  date: string; // e.g., "10월 24일"
  maxTemp: number;
  minTemp: number;
  condition: WeatherCondition;
}

export interface CurrentWeather {
  locationName: string;
  temp: number;
  condition: WeatherCondition;
  humidity: number;
  windSpeed: number; // in km/h or m/s
  description: string;
  feelsLike: number;
}

export interface WeatherDashboardData {
  current: CurrentWeather;
  todayForecast: DayPartForecast[];
  weeklyForecast: DailyForecast[];
  sources?: { uri: string; title: string }[];
}