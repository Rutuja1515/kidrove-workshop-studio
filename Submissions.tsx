import React, { useEffect, useState } from 'react';

interface EnquiryItem {
    id: number;
    name: string;
    email: string;
    phone: string;
    submittedAt: string;
}

interface SubmissionsProps {
    onBackToHome: () => void;
}

export default function Submissions({ onBackToHome }: SubmissionsProps) {
    const [data, setData] = useState<EnquiryItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    // Fetch directly from our new Express GET endpoint
    fetch('http://localhost:5005/api/enquiries')
    .then((res) => res.json())
        .then((json) => {
        if (json.success) setData(json.data);
        })
        .catch((err) => console.error('Error fetching submissions:', err))
        .finally(() => setLoading(false));
    }, []);

    return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
        <div className="max-w-5xl mx-auto">
        
        {/* Header navigation bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                Registered Camp Enquiries
            </h1>
            <p className="text-slate-500 text-sm mt-1">
                Live in-memory server database collection view
            </p>
            </div>
            <button
            onClick={onBackToHome}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-5 py-2.5 rounded-xl transition shadow-md shrink-0 self-start md:self-auto"
            >
            ← Back to Landing Page
            </button>
        </div>

        {/* Dynamic State Table Rendering */}
        {loading ? (
            <div className="text-center py-20 text-slate-400 font-semibold text-sm">
            Fetching server records...
            </div>
        ) : data.length === 0 ? (
            <div className="bg-white border rounded-2xl p-12 text-center shadow-sm">
            <p className="text-slate-400 font-medium">No registrations received yet.</p>
            </div>
        ) : (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="p-4 w-16 text-center">ID</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Phone Number</th>
                    <th className="p-4">Timestamp</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                    {data.map((item) => (
                    <tr key={item.id} className="hover:bg-indigo-50/20 transition">
                        <td className="p-4 text-center font-bold text-slate-400">{item.id}</td>
                        <td className="p-4 text-slate-900 font-semibold">{item.name}</td>
                        <td className="p-4 text-slate-600 font-mono text-xs">{item.email}</td>
                        <td className="p-4 text-slate-600">{item.phone}</td>
                        <td className="p-4 text-slate-400 text-xs">
                        {new Date(item.submittedAt).toLocaleTimeString()}
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
            <div className="bg-slate-50 p-4 border-t border-slate-100 text-xs font-bold text-slate-400 text-right">
                Total Live Records: {data.length}
            </div>
            </div>
        )}
        </div>
    </div>
    );
}