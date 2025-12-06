import React from 'react';

const ReferenceInput = ({ referenceText, setReferenceText, hint, placeholder }) => {
    return (
        <div className="glass-card p-8 rounded-2xl mb-8 transition-transform hover:-translate-y-1 duration-300">
            <h2 className="card-title text-xl font-semibold mb-6 text-slate-100 flex items-center gap-2">
                2. Nhập Văn Bản Mẫu
            </h2>
            <textarea
                value={referenceText}
                onChange={(e) => setReferenceText(e.target.value)}
                className="w-full bg-slate-900/60 border border-white/10 rounded-xl p-6 text-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-y min-h-[120px]"
                placeholder={placeholder}
            />
            <div className="mt-4 text-slate-400 text-sm flex items-center gap-2">
                {hint}
            </div>
        </div>
    );
};

export default ReferenceInput;
