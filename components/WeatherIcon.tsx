import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  CloudFog, 
  Wind, 
  Moon 
} from 'lucide-react';

interface WeatherIconProps {
  condition: string;
  className?: string;
  isNight?: boolean;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, className = "w-6 h-6", isNight = false }) => {
  const normalizedCondition = condition?.toLowerCase() || '';
  const strokeWidth = 2.5; // Thicker lines for brutalist look

  if (normalizedCondition.includes('rain') || normalizedCondition.includes('drizzle')) {
    return <CloudRain strokeWidth={strokeWidth} className={`${className} text-blue-500 dark:text-neo-blue`} />;
  }
  if (normalizedCondition.includes('snow') || normalizedCondition.includes('ice')) {
    return <CloudSnow strokeWidth={strokeWidth} className={`${className} text-cyan-400 dark:text-white`} />;
  }
  if (normalizedCondition.includes('storm') || normalizedCondition.includes('thunder')) {
    return <CloudLightning strokeWidth={strokeWidth} className={`${className} text-purple-600 dark:text-neo-purple`} />;
  }
  if (normalizedCondition.includes('fog') || normalizedCondition.includes('mist')) {
    return <CloudFog strokeWidth={strokeWidth} className={`${className} text-gray-500 dark:text-gray-400`} />;
  }
  if (normalizedCondition.includes('wind')) {
    return <Wind strokeWidth={strokeWidth} className={`${className} text-green-600 dark:text-neo-green`} />;
  }
  if (normalizedCondition.includes('cloud') || normalizedCondition.includes('overcast')) {
    return <Cloud strokeWidth={strokeWidth} className={`${className} text-gray-600 dark:text-gray-300`} />;
  }
  if (isNight && (normalizedCondition.includes('clear') || normalizedCondition.includes('fair'))) {
    return <Moon strokeWidth={strokeWidth} className={`${className} text-yellow-500 dark:text-neo-yellow fill-current`} />;
  }

  // Default to Sun
  return <Sun strokeWidth={strokeWidth} className={`${className} text-orange-500 dark:text-neo-yellow fill-current`} />;
};

export default WeatherIcon;