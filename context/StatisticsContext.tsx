
import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { StatisticsState, StatisticsContextType, PublicInfoItem, Activity } from '../types';

const initialStats: StatisticsState = {
  strategicPeriod: 'Oktober 2024',
  inflation: [
    { id: 'mom', value: '-0,41%', label: '(bulan ke bulan)', period: 'September 2024' },
    { id: 'yoy', value: '2,29%', label: '(tahun ke tahun)', period: 'Sept 2023 - Sept 2024' },
    { id: 'ctc', value: '1,32%', label: '(tahun kalender)', period: 'Januari - Sept 2024' },
  ],
  strategicData: [
    { id: 'penduduk', label: 'Jumlah Penduduk', value: '381,27', unit: 'ribu jiwa (2024)', variant: 'solid' },
    { id: 'pdrb', label: 'Produk Domestik Regional Bruto (PDRB)', value: '26,23', unit: 'triliun Rupiah (2023)', variant: 'solid' },
    { id: 'ekonomi', label: 'Pertumbuhan Ekonomi', value: '4,66', unit: 'persen (2023)', variant: 'solid' },
    { id: 'pdrb_kapita', label: 'PDRB per Kapita per Tahun', value: '69,7', unit: 'Juta Rupiah (2023)', variant: 'solid' },
    { id: 'ipm', label: 'Indeks Pembangunan Manusia (IPM)', value: '73,57', unit: '(2023)', variant: 'outlined' },
    { id: 'uhh', label: 'Umur Harapan Hidup (UHH)', value: '73,76', unit: 'Tahun (2023)', variant: 'solid' },
    { id: 'rls', label: 'Rata-Rata Lama Sekolah (RLS)', value: '8,39', unit: 'Tahun (2023)', variant: 'solid' },
    { id: 'pengeluaran', label: 'Pengeluaran Riil per Kapita', value: '12,224', unit: 'ribu Rupiah (2023)', variant: 'solid' },
    { id: 'tpt', label: 'Tingkat Pengangguran Terbuka (TPT)', value: '5,23', unit: 'Persen (Agustus 2023)', variant: 'outlined' },
    { id: 'miskin', label: 'Persentase Penduduk Miskin', value: '5,06', unit: 'Persen (Maret 2024)', variant: 'outlined' },
    { id: 'gini', label: 'Gini Rasio', value: '0,283', unit: '(2023)', variant: 'outlined' },
    { id: 'ipg', label: 'Indeks Pembangunan Gender (IPG)', value: '88,83', unit: '(2023)', variant: 'outlined' },
  ],
  publicInfo: {
    items: [
      {
        id: 'satisfaction-1',
        title: 'Indeks Kepuasan Masyarakat (Triwulan II 2024)',
        value: '96,7',
        description: '(sangat baik)',
      },
      {
        id: 'budget-1',
        title: 'Realisasi Anggaran (hingga 30 Juni 2024)',
        value: 'Rp3.050.966.819',
        description: '(47,38%)',
      },
    ],
    activities: [
      { id: 'act-1', name: 'Survei Angkatan Kerja Nasional Agustus 2024', team: 'Tim Statistik Sosial', status: 'Sedang berjalan' },
      { id: 'act-2', name: 'Survei Kepuasan Data Triwulan III 2024', team: 'Tim IPDS', status: 'Sedang berjalan' },
      { id: 'act-3', name: 'Survei Harga Konsumen Agustus 2024', team: 'Tim Statistik Distribusi', status: 'Akan dimulai' },
      { id: 'act-4', name: 'Pendataan Potensi Desa (Podes) 2024', team: 'Tim Statistik Sosial', status: 'Selesai' },
    ],
    qrLinks: [
        { id: 'web', title: 'Website resmi', subtitle: 'BPS Kabupaten Bungo', url: 'bungokab.bps.go.id', qrValue: 'https://bungokab.bps.go.id' },
        { id: 'ppid', title: 'Portal PPID', subtitle: 'BPS Kabupaten Bungo', url: 'ppid.bps.go.id/?mfd=1509', qrValue: 'https://ppid.bps.go.id/?mfd=1509' }
    ]
  },
};

const StatisticsContext = createContext<StatisticsContextType | undefined>(undefined);

export const StatisticsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [stats, setStats] = useState<StatisticsState>(initialStats);

  const updateStrategicPeriod = (period: string) => {
    setStats(prev => ({ ...prev, strategicPeriod: period }));
  };

  const updateInflation = (id: string, field: 'value' | 'period', value: string) => {
    setStats(prev => ({
      ...prev,
      inflation: prev.inflation.map(m => m.id === id ? { ...m, [field]: value } : m),
    }));
  };
  
  const updateStrategicData = (id: string, field: 'label' | 'value' | 'unit', value: string) => {
    setStats(prev => ({
      ...prev,
      strategicData: prev.strategicData.map(m => m.id === id ? { ...m, [field]: value } : m),
    }));
  };
  
  // Public Info CRUD
  const addPublicInfoItem = (item: Omit<PublicInfoItem, 'id'>) => {
    setStats(prev => ({
      ...prev,
      publicInfo: {
        ...prev.publicInfo,
        items: [...prev.publicInfo.items, { ...item, id: `pi-${Date.now()}` }],
      }
    }));
  };

  const updatePublicInfoItem = (id: string, updatedItem: PublicInfoItem) => {
    setStats(prev => ({
      ...prev,
      publicInfo: {
        ...prev.publicInfo,
        items: prev.publicInfo.items.map(item => item.id === id ? updatedItem : item),
      }
    }));
  };
  
  const deletePublicInfoItem = (id: string) => {
    setStats(prev => ({
      ...prev,
      publicInfo: {
        ...prev.publicInfo,
        items: prev.publicInfo.items.filter(item => item.id !== id),
      }
    }));
  };

  // Activity CRUD
  const addActivity = (activity: Omit<Activity, 'id'>) => {
    setStats(prev => ({
      ...prev,
      publicInfo: {
        ...prev.publicInfo,
        activities: [...prev.publicInfo.activities, { ...activity, id: `act-${Date.now()}` }],
      }
    }));
  };

  const updateActivity = (id: string, updatedActivity: Activity) => {
    setStats(prev => ({
      ...prev,
      publicInfo: {
        ...prev.publicInfo,
        activities: prev.publicInfo.activities.map(act => act.id === id ? updatedActivity : act),
      }
    }));
  };
  
  const deleteActivity = (id: string) => {
    setStats(prev => ({
      ...prev,
      publicInfo: {
        ...prev.publicInfo,
        activities: prev.publicInfo.activities.filter(act => act.id !== id),
      }
    }));
  };


  const value = { stats, updateStrategicPeriod, updateInflation, updateStrategicData, addPublicInfoItem, updatePublicInfoItem, deletePublicInfoItem, addActivity, updateActivity, deleteActivity };

  return (
    <StatisticsContext.Provider value={value}>
      {children}
    </StatisticsContext.Provider>
  );
};

export const useStatistics = (): StatisticsContextType => {
  const context = useContext(StatisticsContext);
  if (context === undefined) {
    throw new Error('useStatistics must be used within a StatisticsProvider');
  }
  return context;
};