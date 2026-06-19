import React, { useState } from 'react';

interface FormData {
    name: string;
    email: string;
    phone: string;
}

// 1. Double check that onRoutingSuccess is declared here inside the function arguments
export default function RegistrationForm({ onRoutingSuccess }: { onRoutingSuccess: () => void }) {
    const [formData, setFormData] = useState<FormData>({ name: '', email: '', phone: '' });
    const [errors, setErrors] = useState<Partial<FormData>>({});
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [serverError, setServerError] = useState('');

    const validate = () => {
    const clientErrors: Partial<FormData> = {};
    if (!formData.name.trim()) clientErrors.name = 'Name is required';
    if (!formData.email.trim()) {
        clientErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        clientErrors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) {
        clientErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
        clientErrors.phone = 'Must be exactly 10 digits';
    }
    setErrors(clientErrors);
    return Object.keys(clientErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    setSuccessMessage('');
    if (!validate()) return;

    setLoading(true);
    try {
        const response = await fetch('http://localhost:5005/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (response.ok) {
        setSuccessMessage(result.message || 'Enquiry Submitted!');
        setFormData({ name: '', email: '', phone: '' });

        // 2. This triggers the transition up to App.tsx
        setTimeout(() => {
            onRoutingSuccess();
        }, 1500);

        } else {
        setServerError(result.message || 'Submission failed.');
        }
    } catch (err) {
        setServerError('Cannot connect to the server. Is your backend running?');
    } finally {
        setLoading(false);
    }
    };

    return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200/50">
        <h2 className="text-2xl font-black text-slate-900 mb-1">Secure a Seat</h2>
        <p className="text-sm text-slate-400 mb-6">Complete the validation criteria to interface with our advisors.</p>
        
        {successMessage && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl font-medium text-center mb-6">
            🎉 {successMessage}
        </div>
        )}

        {serverError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl text-xs font-semibold mb-6">
            🚨 {serverError}
        </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Name</label>
            <input 
            type="text"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
            placeholder="Parent or Child Name"
            className={`w-full p-3.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition text-sm ${errors.name ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'}`}
            />
            {errors.name && <p className="text-rose-500 text-xs mt-1 font-semibold">{errors.name}</p>}
        </div>

        <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Email</label>
            <input 
            type="email"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
            placeholder="name@domain.com"
            className={`w-full p-3.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition text-sm ${errors.email ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'}`}
            />
            {errors.email && <p className="text-rose-500 text-xs mt-1 font-semibold">{errors.email}</p>}
            </div>

        <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Phone Number</label>
            <input 
            type="tel"
            value={formData.phone}
            onChange={e => setFormData({...formData, phone: e.target.value})}
            placeholder="10-digit number"
            className={`w-full p-3.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition text-sm ${errors.phone ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'}`}
            />
            {errors.phone && <p className="text-rose-500 text-xs mt-1 font-semibold">{errors.phone}</p>}
        </div>

        <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-4 rounded-xl shadow-md transition disabled:bg-indigo-400 text-sm mt-2"
        >
            {loading ? 'Processing Registration...' : 'Complete Secure Registration'}
        </button>
        </form>
    </div>
    );
}