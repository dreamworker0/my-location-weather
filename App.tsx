import React, { useState, useEffect } from 'react';
import { WeatherDashboardData } from './types';
import { fetchWeatherForLocation } from './services/weatherService';
import CurrentWeather from './components/CurrentWeather';
import TodayForecast from './components/TodayForecast';
import WeeklyForecast from './components/WeeklyForecast';
import { Loader2, AlertCircle, MapPinOff, Moon, Sun } from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<WeatherDashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  useEffect(() => {
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }

    if (!navigator.geolocation) {
      setError("브라우저가 위치 정보를 지원하지 않습니다.");
      setLoading(false);
      return;
    }

    const handleSuccess = async (position: GeolocationPosition) => {
      try {
        setLoading(true);
        const { latitude, longitude } = position.coords;
        const weatherData = await fetchWeatherForLocation(latitude, longitude);
        setData(weatherData);
      } catch (err) {
        setError("날씨 정보를 가져오지 못했습니다. 잠시 후 다시 시도해주세요.");
      } finally {
        setLoading(false);
      }
    };

    const handleError = () => {
      setError("위치 정보를 가져올 수 없습니다. 위치 권한을 허용해주세요.");
      setLoading(false);
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, []);

  // Toggle Dark Mode Class on HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-neo-offwhite dark:bg-neo-dark text-black dark:text-white transition-colors">
        <div className="border-4 border-black dark:border-white p-8 bg-neo-blue dark:bg-neo-purple shadow-neo dark:shadow-neo-dark">
            <Loader2 className="w-16 h-16 animate-spin text-black dark:text-white mb-4 mx-auto" strokeWidth={3} />
            <p className="text-xl font-black uppercase tracking-widest">Loading Weather...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-neo-offwhite dark:bg-neo-dark p-4 transition-colors">
        <div className="bg-white dark:bg-black p-8 border-4 border-black dark:border-white shadow-neo-lg dark:shadow-neo-lg-dark max-w-md w-full text-center">
          {error?.includes("위치") ? (
            <MapPinOff className="w-16 h-16 text-neo-pink mx-auto mb-4" strokeWidth={2.5} />
          ) : (
            <AlertCircle className="w-16 h-16 text-neo-pink mx-auto mb-4" strokeWidth={2.5} />
          )}
          <h2 className="text-3xl font-black mb-4 text-black dark:text-white uppercase">ERROR</h2>
          <p className="text-black dark:text-white font-bold mb-8 text-lg">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-neo-green hover:bg-green-400 border-2 border-black text-black px-8 py-3 rounded-none font-black text-lg shadow-neo hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
          >
            RETRY
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8 transition-colors duration-300 selection:bg-neo-pink selection:text-black">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex justify-between items-center py-4 border-b-4 border-black dark:border-white pb-6">
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter italic text-black dark:text-white flex items-center gap-2 transform -rotate-1">
              우리 동네 <span className="text-neo-blue dark:text-neo-purple">날씨</span>
            </h1>
            
            <button 
                onClick={() => setDarkMode(!darkMode)}
                className="bg-white dark:bg-black border-2 border-black dark:border-white p-3 shadow-neo dark:shadow-neo-dark hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all rounded-none"
            >
                {darkMode ? <Sun className="w-6 h-6 text-white" /> : <Moon className="w-6 h-6 text-black" />}
            </button>
        </header>

        <main className="space-y-12">
            {/* Hero Section */}
            <CurrentWeather data={data.current} />

            {/* Today's Breakdown */}
            <div className="space-y-4">
              <h2 className="text-2xl font-black text-black dark:text-white bg-neo-green dark:bg-neo-purple inline-block px-4 py-1 border-2 border-black dark:border-white shadow-neo dark:shadow-neo-dark transform -rotate-1">
                  오늘의 날씨
              </h2>
              <TodayForecast forecast={data.todayForecast} />
            </div>

            {/* Weekly Forecast */}
            <div className="space-y-4 pb-12">
                <WeeklyForecast forecast={data.weeklyForecast} />
            </div>
        </main>

        {/* Footer */}
        <footer className="pt-8 pb-8 text-center border-t-4 border-black dark:border-white">
          {data.sources && data.sources.length > 0 && (
            <div className="mb-4 text-sm font-bold text-gray-600 dark:text-gray-400">
              SOURCE: {data.sources.slice(0, 3).map(s => s.title).join(', ')}
            </div>
          )}
          <p className="text-black dark:text-white font-bold text-sm uppercase">
            &copy; {new Date().getFullYear()} SkyStream Weather. <span className="bg-black text-white dark:bg-white dark:text-black px-2">OPEN API</span>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;