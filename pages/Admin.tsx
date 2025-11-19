
import React, { useState, ChangeEvent } from 'react';
import { useStatistics } from '../context/StatisticsContext';
import type { StatisticsState, PublicInfoItem, Activity, ActivityStatus } from '../types';
import { PlusIcon, TrashIcon } from '../components/icons';

const Section: React.FC<{title: string; children: React.ReactNode}> = ({title, children}) => (
    <div className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4 border-l-4 border-bps-orange pl-3">{title}</h3>
        <div className="space-y-4">{children}</div>
    </div>
);

const Input: React.FC<{label: string; id: string; value: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void}> = ({ label, id, value, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input
            type="text" id={id} value={value} onChange={onChange}
            className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-bps-orange focus:border-transparent sm:text-sm transition-shadow"
        />
    </div>
);

export const AdminPage: React.FC = () => {
    const { stats, updateStrategicPeriod, updateInflation, updateStrategicData, addPublicInfoItem, updatePublicInfoItem, deletePublicInfoItem, addActivity, updateActivity, deleteActivity } = useStatistics();
    
    // Local state for new entries
    const [newInfoItem, setNewInfoItem] = useState<Omit<PublicInfoItem, 'id'>>({ title: '', value: '', description: '' });
    const [newActivity, setNewActivity] = useState<Omit<Activity, 'id'>>({ name: '', team: '', status: 'Akan dimulai' });

    const handleAddNewInfo = () => {
        if(newInfoItem.title && newInfoItem.value) {
            addPublicInfoItem(newInfoItem);
            setNewInfoItem({ title: '', value: '', description: '' });
        } else {
            alert('Judul dan Nilai tidak boleh kosong.');
        }
    };

    const handleAddNewActivity = () => {
        if(newActivity.name && newActivity.team) {
            addActivity(newActivity);
            setNewActivity({ name: '', team: '', status: 'Akan dimulai' });
        } else {
            alert('Nama Kegiatan dan Tim Pelaksana tidak boleh kosong.');
        }
    };

    return (
    <div className="max-w-5xl mx-auto">
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Panel Admin</h2>
            <p className="text-gray-600">Kelola data statistik dan informasi publik dasbor Anda.</p>
        </div>
        
        <div className="space-y-6">
            <Section title="Periode Data Strategis">
                <div className="p-4 bg-orange-50 border border-orange-100 rounded-lg">
                    <Input 
                        label="Bulan & Tahun (Contoh: Oktober 2024)" 
                        id="strategic-period" 
                        value={stats.strategicPeriod} 
                        onChange={(e) => updateStrategicPeriod(e.target.value)} 
                    />
                </div>
            </Section>

            <Section title="Informasi Publik (PPID)">
                {stats.publicInfo.items.map(item => (
                    <div key={item.id} className="p-4 border rounded-lg space-y-3 hover:border-bps-orange transition-colors">
                        <Input label="Judul" id={`pi-title-${item.id}`} value={item.title} onChange={e => updatePublicInfoItem(item.id, {...item, title: e.target.value})} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Nilai" id={`pi-value-${item.id}`} value={item.value} onChange={e => updatePublicInfoItem(item.id, {...item, value: e.target.value})} />
                            <Input label="Deskripsi/Persentase" id={`pi-desc-${item.id}`} value={item.description} onChange={e => updatePublicInfoItem(item.id, {...item, description: e.target.value})} />
                        </div>
                        <div className="flex justify-end">
                            <button onClick={() => deletePublicInfoItem(item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"><TrashIcon className="h-5 w-5"/></button>
                        </div>
                    </div>
                ))}
                 <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg space-y-3 bg-gray-50">
                    <h4 className="font-semibold text-gray-600">Tambah Informasi Baru</h4>
                    <Input label="Judul" id="new-pi-title" value={newInfoItem.title} onChange={e => setNewInfoItem({...newInfoItem, title: e.target.value})} />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="Nilai" id="new-pi-value" value={newInfoItem.value} onChange={e => setNewInfoItem({...newInfoItem, value: e.target.value})} />
                        <Input label="Deskripsi/Persentase" id="new-pi-desc" value={newInfoItem.description} onChange={e => setNewInfoItem({...newInfoItem, description: e.target.value})} />
                    </div>
                    <div className="flex justify-end">
                        <button onClick={handleAddNewInfo} className="flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md text-white bg-bps-orange hover:bg-orange-600 shadow-sm transition-colors">
                            <PlusIcon className="h-5 w-5"/><span>Tambah</span>
                        </button>
                    </div>
                </div>
            </Section>

             <Section title="Kegiatan Berjalan">
                {stats.publicInfo.activities.map(act => (
                    <div key={act.id} className="p-4 border rounded-lg space-y-3 hover:border-bps-orange transition-colors">
                        <Input label="Nama Sensus/Survei" id={`act-name-${act.id}`} value={act.name} onChange={e => updateActivity(act.id, {...act, name: e.target.value})} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <Input label="Tim Pelaksana" id={`act-team-${act.id}`} value={act.team} onChange={e => updateActivity(act.id, {...act, team: e.target.value})} />
                           <div>
                                <label htmlFor={`act-status-${act.id}`} className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select id={`act-status-${act.id}`} value={act.status} onChange={e => updateActivity(act.id, {...act, status: e.target.value as ActivityStatus})} className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-bps-orange focus:border-transparent sm:text-sm">
                                    <option>Akan dimulai</option>
                                    <option>Sedang berjalan</option>
                                    <option>Selesai</option>
                                </select>
                           </div>
                        </div>
                        <div className="flex justify-end">
                            <button onClick={() => deleteActivity(act.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"><TrashIcon className="h-5 w-5"/></button>
                        </div>
                    </div>
                ))}
                 <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg space-y-3 bg-gray-50">
                    <h4 className="font-semibold text-gray-600">Tambah Kegiatan Baru</h4>
                    <Input label="Nama Sensus/Survei" id="new-act-name" value={newActivity.name} onChange={e => setNewActivity({...newActivity, name: e.target.value})} />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="Tim Pelaksana" id="new-act-team" value={newActivity.team} onChange={e => setNewActivity({...newActivity, team: e.target.value})} />
                        <div>
                            <label htmlFor="new-act-status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                            <select id="new-act-status" value={newActivity.status} onChange={e => setNewActivity({...newActivity, status: e.target.value as ActivityStatus})} className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-bps-orange focus:border-transparent sm:text-sm">
                                <option>Akan dimulai</option>
                                <option>Sedang berjalan</option>
                                <option>Selesai</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex justify-end">
                         <button onClick={handleAddNewActivity} className="flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md text-white bg-bps-orange hover:bg-orange-600 shadow-sm transition-colors">
                            <PlusIcon className="h-5 w-5"/><span>Tambah</span>
                        </button>
                    </div>
                </div>
            </Section>

            <Section title="Perkembangan Indeks Harga Konsumen">
                <div className="grid grid-cols-1 gap-4">
                    {stats.inflation.map(metric => (
                        <div key={metric.id} className="p-4 border rounded-lg bg-gray-50">
                            <p className="font-bold text-gray-700 mb-2">{metric.label}</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input label='Nilai' id={`inf-val-${metric.id}`} value={metric.value} onChange={(e) => updateInflation(metric.id, 'value', e.target.value)} />
                                <Input label='Periode' id={`inf-per-${metric.id}`} value={metric.period} onChange={(e) => updateInflation(metric.id, 'period', e.target.value)} />
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            <Section title="Data Strategis Lainnya">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {stats.strategicData.map(metric => (
                        <div key={metric.id} className="p-4 border rounded-lg">
                            <div className="mb-3">
                                <Input label='Nama Indikator' id={`sd-lbl-${metric.id}`} value={metric.label} onChange={(e) => updateStrategicData(metric.id, 'label', e.target.value)} />
                            </div>
                            <div className="space-y-3">
                                <Input label='Nilai' id={`sd-val-${metric.id}`} value={metric.value} onChange={(e) => updateStrategicData(metric.id, 'value', e.target.value)} />
                                <Input label='Satuan & Tahun' id={`sd-unit-${metric.id}`} value={metric.unit} onChange={(e) => updateStrategicData(metric.id, 'unit', e.target.value)} />
                            </div>
                        </div>
                    ))}
                </div>
            </Section>
        </div>
    </div>
    );
};