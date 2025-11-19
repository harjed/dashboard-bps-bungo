
export interface InflationMetric {
  id: string;
  value: string;
  label: string;
  period: string;
}

export interface StrategicData {
  id: string;
  label: string;
  value: string;
  unit: string;
  variant: 'solid' | 'outlined';
}

export interface PublicInfoItem {
  id: string;
  title: string;
  value: string;
  description: string;
}

export type ActivityStatus = 'Akan dimulai' | 'Sedang berjalan' | 'Selesai';

export interface Activity {
  id: string;
  name: string;
  team: string;
  status: ActivityStatus;
}

export interface PublicInfo {
  items: PublicInfoItem[];
  activities: Activity[];
  qrLinks: { id: string; title: string; subtitle: string; url: string; qrValue: string }[];
}


export interface StatisticsState {
  strategicPeriod: string;
  inflation: InflationMetric[];
  strategicData: StrategicData[];
  publicInfo: PublicInfo;
}

export interface StatisticsContextType {
  stats: StatisticsState;
  updateStrategicPeriod: (period: string) => void;
  updateInflation: (id: string, field: 'value' | 'period', value: string) => void;
  updateStrategicData: (id: string, field: 'label' | 'value' | 'unit', value: string) => void;
  
  // Public Info Items
  addPublicInfoItem: (item: Omit<PublicInfoItem, 'id'>) => void;
  updatePublicInfoItem: (id: string, updatedItem: PublicInfoItem) => void;
  deletePublicInfoItem: (id: string) => void;
  
  // Activities
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  updateActivity: (id: string, updatedActivity: Activity) => void;
  deleteActivity: (id: string) => void;
}