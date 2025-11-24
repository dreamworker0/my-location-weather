import React, { useState, useEffect } from 'react';
import { CurrentWeather as CurrentWeatherType, WeatherConditionKorean } from '../types';
import WeatherIcon from './WeatherIcon';
import { MapPin, Droplets, Wind } from 'lucide-react';

interface Props {
  data: CurrentWeatherType;
}

const CurrentWeather: React.FC<Props> = ({ data }) => {
  const isNight = new Date().getHours() > 18 || new Date().getHours() < 6;
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Format date in Korean
  const dateString = new Date().toLocaleDateString('ko-KR', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className={`transform transition-all duration-700 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
      <div className="relative bg-neo-yellow dark:bg-neo-purple border-4 border-black dark:border-white shadow-neo-lg dark:shadow-neo-lg-dark p-8 mb-8">
        {/* Decorative badge */}
        <div className="absolute -top-4 -right-4 bg-white dark:bg-black border-2 border-black dark:border-white px-4 py-1 transform rotate-3 shadow-neo dark:shadow-neo-dark">
          <span className="font-bold text-black dark:text-white text-sm">LIVE NOW</span>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Location & Date */}
          <div className="flex flex-col items-center md:items-start space-y-3 w-full md:w-auto">
             <div className="flex items-center space-x-2 bg-white dark:bg-black border-2 border-black dark:border-white px-4 py-2 shadow-neo dark:shadow-neo-dark">
              <MapPin size={20} className="text-black dark:text-white" />
              <span className="font-bold text-lg text-black dark:text-white">{data.locationName}</span>
            </div>
            <div className="font-bold text-black dark:text-white opacity-80">{dateString}</div>
          </div>

          {/* Icon & Condition */}
          <div className="flex flex-col items-center bg-black dark:bg-white border-2 border-black dark:border-white p-6 rounded-full w-48 h-48 justify-center shadow-neo dark:shadow-neo-dark transform hover:scale-105 transition-transform duration-300">
            <WeatherIcon condition={data.condition} className="w-20 h-20 mb-2" isNight={isNight} />
            <div className="text-xl font-bold text-white dark:text-black mt-2">
              {WeatherConditionKorean[data.condition] || data.condition}
            </div>
          </div>

          {/* Temperature & Stats */}
          <div className="flex flex-col items-center md:items-end w-full md:w-auto">
            <div className="text-8xl font-black tracking-tighter text-black dark:text-white mb-2 drop-shadow-sm">
              {Math.round(data.temp)}°
            </div>
            <div className="text-lg font-bold mb-6 bg-black text-white dark:bg-white dark:text-black px-3 py-1">
              체감 {Math.round(data.feelsLike || data.temp)}°
            </div>
            
            <div className="flex gap-4">
              <div className="flex flex-col items-center bg-neo-blue dark:bg-gray-800 border-2 border-black dark:border-white p-3 w-24 shadow-neo dark:shadow-neo-dark transition-transform hover:-translate-y-1">
                 <Droplets className="w-6 h-6 mb-1 text-black dark:text-neo-blue" strokeWidth={2.5} />
                 <span className="text-lg font-bold text-black dark:text-white">{data.humidity}%</span>
                 <span className="text-xs font-bold text-black dark:text-white uppercase">습도</span>
              </div>
              <div className="flex flex-col items-center bg-neo-green dark:bg-gray-800 border-2 border-black dark:border-white p-3 w-24 shadow-neo dark:shadow-neo-dark transition-transform hover:-translate-y-1">
                 <Wind className="w-6 h-6 mb-1 text-black dark:text-neo-green" strokeWidth={2.5} />
                 <span className="text-lg font-bold text-black dark:text-white">{data.windSpeed}</span>
                 <span className="text-xs font-bold text-black dark:text-white uppercase">km/h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;