import React, { useEffect, useRef, useState } from 'react';
import { DailyForecast, WeatherConditionKorean } from '../types';
import WeatherIcon from './WeatherIcon';
import { CalendarDays } from 'lucide-react';

interface Props {
  forecast: DailyForecast[];
}

const WeeklyForecast: React.FC<Props> = ({ forecast }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`
      bg-neo-pink dark:bg-gray-900 border-4 border-black dark:border-white p-6 md:p-8 
      shadow-neo-lg dark:shadow-neo-lg-dark mt-4
      transition-all duration-700
      ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
    `}>
      <h3 className="text-2xl font-black text-black dark:text-white mb-6 flex items-center gap-3 uppercase tracking-tighter">
        <CalendarDays className="w-8 h-8" strokeWidth={2.5} />
        <span>주간 예보</span>
      </h3>
      
      <div className="flex flex-col space-y-3">
        {forecast.map((day, idx) => (
          <div 
            key={idx} 
            className="flex items-center justify-between bg-white dark:bg-black border-2 border-black dark:border-white p-3 md:p-4 hover:bg-neo-yellow dark:hover:bg-neo-purple transition-colors group"
          >
            <div className="w-1/3 flex flex-col">
                <span className="text-black dark:text-white font-black text-lg group-hover:underline decoration-2">{day.dayName}</span>
                <span className="text-gray-500 dark:text-gray-400 font-bold text-xs">{day.date}</span>
            </div>
            
            <div className="w-1/3 flex justify-center items-center gap-3">
                <WeatherIcon condition={day.condition} className="w-8 h-8" />
                <span className="text-sm font-bold text-black dark:text-white hidden sm:block">
                  {WeatherConditionKorean[day.condition] || day.condition}
                </span>
            </div>

            <div className="w-1/3 flex items-center justify-end space-x-2 md:space-x-4">
              <span className="text-blue-500 dark:text-neo-blue font-black text-xl w-8 text-right">{Math.round(day.minTemp)}°</span>
              <span className="text-gray-400 font-black">/</span>
              <span className="text-red-500 dark:text-neo-pink font-black text-3xl w-14 text-right">{Math.round(day.maxTemp)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyForecast;