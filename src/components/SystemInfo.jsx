import React, { useState, useEffect } from 'react';

const SystemInfo = () => {
    const [info, setInfo] = useState(null);

    useEffect(() => {
        const fetchInfo = async () => {
            try {
                const res = await fetch('https://learnapi.devbmt.online/api/system-info');
                if (res.ok) {
                    const data = await res.json();
                    setInfo(data);
                }
            } catch (error) {
                console.error('Failed to fetch system info', error);
            }
        };

        fetchInfo();
        const interval = setInterval(fetchInfo, 10000);
        return () => clearInterval(interval);
    }, []);

    if (!info) return null;

    return (
        <div className="glass-card p-6 rounded-2xl mb-8">
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                🖥️ System Status
            </h2>
            <div className="grid grid-cols-3 gap-4">
                <div>
                    <div className="text-xs text-slate-500 mb-1">CPU</div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-1">
                        <div className="h-full bg-indigo-500 rounded-full transition-all duration-500" style={{ width: `${info.cpu_usage}%` }}></div>
                    </div>
                    <div className="text-sm font-mono text-slate-300">{info.cpu_usage}%</div>
                </div>
                <div>
                    <div className="text-xs text-slate-500 mb-1">RAM</div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-1">
                        <div className="h-full bg-pink-500 rounded-full transition-all duration-500" style={{ width: `${info.ram_usage}%` }}></div>
                    </div>
                    <div className="text-sm font-mono text-slate-300">{info.ram_usage}%</div>
                </div>
                <div>
                    <div className="text-xs text-slate-500 mb-1">GPU</div>
                    <div className="text-sm font-medium text-slate-300 truncate" title={info.gpu_name || 'N/A'}>
                        {info.gpu_name ? 'Active' : 'N/A'}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SystemInfo;
