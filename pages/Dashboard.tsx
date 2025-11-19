
import React from 'react';
import { useStatistics } from '../context/StatisticsContext';
import { StatCard } from '../components/StatCard';
import { GlobeIcon, InstagramIcon, YoutubeIcon } from '../components/icons';

const QrCodeCard: React.FC<{
    title: string;
    subtitle: string;
    url: string;
    qrValue: string;
}> = ({ title, subtitle, url, qrValue }) => {
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(qrValue)}`;
    return (
        <div className="bg-white border-l-4 border-bps-orange p-4 rounded-r-lg shadow-sm flex items-center space-x-4">
            <img src={qrApiUrl} alt={`QR Code for ${title}`} className="w-20 h-20" />
            <div>
                <p className="font-semibold text-gray-800">{title}</p>
                <p className="text-sm text-gray-600">{subtitle}</p>
                <a href={`https://${url}`} target="_blank" rel="noopener noreferrer" className="text-sm text-bps-orange hover:underline">{url}</a>
            </div>
        </div>
    );
};

const PublicInfoDisplay: React.FC<{item: {title: string, value: string, description: string}}> = ({ item }) => (
     <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-bps-orange">
        <p className="text-gray-600 font-medium mb-2">{item.title}</p>
        <div className="flex flex-wrap items-baseline gap-2">
            <p className="text-4xl font-bold text-bps-orange">
                {item.value} 
            </p>
            <span className="text-xl font-medium text-gray-500">{item.description}</span>
        </div>
    </div>
);


export const DashboardPage: React.FC = () => {
  const { stats } = useStatistics();
  const { publicInfo, inflation, strategicData, strategicPeriod } = stats;

  const ongoingActivities = publicInfo.activities.filter(act => act.status === 'Sedang berjalan');

  return (
    <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Public Info (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
                <header className="border-b-2 border-bps-orange pb-2">
                    <h1 className="text-3xl font-bold text-gray-800">PPID <span className="text-bps-orange">E-INFORMATION</span></h1>
                </header>
                
                <div className="space-y-6">
                    {publicInfo.items.map(item => <PublicInfoDisplay key={item.id} item={item} />)}
                </div>

                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-800">Kegiatan Berjalan</h2>
                        <span className="px-3 py-1 text-xs font-semibold tracking-wide text-orange-800 bg-orange-100 rounded-full">Sedang Berjalan</span>
                    </div>
                    <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-gray-600 border-b">
                                <tr>
                                    <th className="p-3 w-12 font-semibold">No.</th>
                                    <th className="p-3 font-semibold">Sensus/Survei</th>
                                    <th className="p-3 font-semibold">Tim Pelaksana</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {ongoingActivities.length > 0 ? (
                                    ongoingActivities.map((activity, index) => (
                                        <tr key={activity.id} className="hover:bg-orange-50 transition-colors">
                                            <td className="p-3 text-center text-gray-500">{index + 1}</td>
                                            <td className="p-3 font-medium text-gray-800">{activity.name}</td>
                                            <td className="p-3 text-gray-600">{activity.team}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={3} className="p-4 text-center text-gray-500 italic">Tidak ada kegiatan yang sedang berjalan.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
                    {publicInfo.qrLinks.map(link => <QrCodeCard key={link.id} {...link} />)}
                </div>

            </div>

            {/* Right Column: Strategic Data (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <header className="p-8 text-center bg-gradient-to-b from-orange-50 to-white">
                    {/* Removed Logos as requested */}
                    <h1 className="text-3xl font-bold text-bps-orange mb-2">Data Strategis Kabupaten Bungo</h1>
                    <p className="text-lg text-gray-600 font-medium bg-orange-100 inline-block px-4 py-1 rounded-full">{strategicPeriod}</p>
                </header>
                
                <main className="px-6 pb-8 space-y-6">
                    <div className="bg-white p-6 rounded-xl border shadow-sm">
                        <h2 className="text-center text-lg font-semibold text-gray-800 mb-6">
                        Perkembangan Indeks Harga Konsumen (Inflasi; 2022=100)
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
                        {inflation.map(metric => (
                            <div key={metric.id} className="pt-4 md:pt-0">
                                <p className="text-4xl font-bold text-bps-orange">{metric.value}</p>
                                <p className="text-sm font-medium text-gray-600 mt-1">{metric.label}</p>
                                <p className="text-xs text-gray-400 mt-1">{metric.period}</p>
                            </div>
                        ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                        {strategicData.map(metric => (
                        <StatCard key={metric.id} data={metric} />
                        ))}
                    </div>
                </main>

                <footer className="bg-gray-50 mt-6 p-4 flex flex-wrap justify-center items-center gap-6 text-sm border-t">
                    <a href="https://bungokab.bps.go.id" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-600 hover:text-bps-orange transition-colors">
                        <GlobeIcon className="h-5 w-5 text-bps-orange" />
                        <span>bungokab.bps.go.id</span>
                    </a>
                    <a href="https://instagram.com/bps.bungo" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-600 hover:text-bps-orange transition-colors">
                        <InstagramIcon className="h-5 w-5 text-bps-orange stroke-current" />
                        <span>bps bungo</span>
                    </a>
                    <a href="https://www.youtube.com/channel/UCa-fVklAUNa2aG6_p2s4x2w" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-600 hover:text-bps-orange transition-colors">
                        <YoutubeIcon className="h-5 w-5 text-bps-orange stroke-current" />
                        <span>BPS Kabupaten Bungo</span>
                    </a>
                </footer>
            </div>
        </div>
    </div>
  );
};
