import React from 'react';
import clsx from 'clsx';

const languages = [
    { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
];

const LanguageSelector = ({ currentLanguage, onSelectLanguage }) => {
    return (
        <div className="glass-card p-8 rounded-2xl mb-8 transition-transform hover:-translate-y-1 duration-300">
            <h2 className="card-title text-xl font-semibold mb-6 text-slate-100 flex items-center gap-2">
                1. Chọn Ngôn Ngữ
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => onSelectLanguage(lang.code)}
                        className={clsx(
                            'flex flex-col items-center gap-2 p-6 rounded-xl border transition-all duration-300',
                            currentLanguage === lang.code
                                ? 'bg-gradient-to-br from-indigo-500/20 to-pink-500/20 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.2)]'
                                : 'bg-white/5 border-white/10 hover:bg-white/10 hover:-translate-y-1'
                        )}
                    >
                        <span className="text-4xl">{lang.flag}</span>
                        <span className="font-medium text-slate-100">{lang.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default LanguageSelector;
