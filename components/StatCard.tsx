
import React from 'react';
import type { StrategicData } from '../types';

interface StrategicDataCardProps {
  data: StrategicData;
}

export const StatCard: React.FC<StrategicDataCardProps> = ({ data }) => {
  const cardBaseClasses = "rounded-lg p-4 flex flex-col justify-center text-center h-full";
  
  // Changed to bps-orange theme
  const solidClasses = "bg-bps-orange text-white";
  const outlinedClasses = "border-2 border-bps-orange text-bps-orange";
  
  const valueClasses = "font-bold text-4xl leading-tight";
  const outlinedValueClasses = "text-bps-orange";
  const solidValueClasses = "text-white";

  const isOutlined = data.variant === 'outlined';
  
  const formattedValue = (data.id === 'ekonomi' || data.id === 'tpt' || data.id === 'miskin') 
    ? `${data.value}%` 
    : data.value;

  return (
    <div className={`${cardBaseClasses} ${isOutlined ? outlinedClasses : solidClasses}`}>
      <p className="font-semibold text-sm leading-tight">{data.label}</p>
      <p className={`my-1 ${valueClasses} ${isOutlined ? outlinedValueClasses : solidValueClasses}`}>{formattedValue}</p>
      <p className="text-xs">{data.unit}</p>
    </div>
  );
};
