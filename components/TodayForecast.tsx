import React, { useEffect, useRef, useState } from 'react';
import { DayPartForecast } from '../types';
import WeatherIcon from './WeatherIcon';

interface Props {
  forecast: DayPartForecast[];
}

const TodayForecast: React.FC<Props> = ({ forecast }) => {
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
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {forecast.map((part, idx) => (
        <div 
          key={idx} 
          className={`
            bg-white dark:bg-gray-900 border-4 border-black dark:border-white p-6 
            flex flex-col items-center justify-between 
            shadow-neo dark:shadow-neo-dark
            transform transition-all duration-500
            hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
          `}
          style={{ transitionDelay: `${idx * 150}ms` }}
        >
          <div className="w-full flex justify-between items-center border-b-2 border-black dark:border-white pb-2 mb-4">
            <span className="text-lg font-bold uppercase text-black dark:text-white">
              {part.period}
            </span>
            <div className={`w-3 h-3 rounded-full border-2 border-black dark:border-white ${
              part.period === '아침' ? 'bg-neo-yellow' : 
              part.period === '점심' ? 'bg-neo-pink' : 'bg-neo-blue'
            }`}></div>
          </div>

          <WeatherIcon 
            condition={part.condition} 
            className="w-14 h-14 mb-4" 
            isNight={part.period === '저녁'}
          />
          
          <div className="text-4xl font-black text-black dark:text-white mb-2">
            {Math.round(part.temp)}°
          </div>
          
          <div className="text-sm font-bold text-center text-gray-600 dark:text-gray-300 bg-neo-offwhite dark:bg-black border-2 border-black dark:border-white p-2 w-full line-clamp-2 min-h-[3.5rem] flex items-center justify-center">
            {part.description}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodayForecast;