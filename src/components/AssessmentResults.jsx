import React from 'react';
import clsx from 'clsx';
import { pinyin } from 'pinyin-pro';

const ScoreRing = ({ score }) => {
    const radius = 85;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    let grade = 'Cần cải thiện 💪';
    let colorClass = 'text-red-500';

    if (score >= 90) {
        grade = 'Xuất sắc! 🎉';
        colorClass = 'text-emerald-400';
    } else if (score >= 70) {
        grade = 'Tốt! 👍';
        colorClass = 'text-blue-400';
    } else if (score >= 50) {
        grade = 'Khá 👌';
        colorClass = 'text-amber-400';
    }

    return (
        <div className="text-center mb-12 relative">
            <div className="relative w-[220px] h-[220px] mx-auto mb-6">
                <svg className="w-full h-full -rotate-90 transform">
                    <defs>
                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#ec4899" />
                        </linearGradient>
                    </defs>
                    <circle
                        cx="110"
                        cy="110"
                        r={radius}
                        className="stroke-white/5 fill-none"
                        strokeWidth="12"
                    />
                    <circle
                        cx="110"
                        cy="110"
                        r={radius}
                        className="fill-none transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]"
                        strokeWidth="12"
                        strokeLinecap="round"
                        stroke="url(#scoreGradient)"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                    />
                </svg>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <span className="block text-6xl font-bold text-gradient leading-none">
                        {Math.round(score)}
                    </span>
                    <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">điểm</span>
                </div>
            </div>
            <div className={clsx("text-3xl font-bold", colorClass)}>
                {grade}
            </div>
        </div>
    );
};

const ProgressBar = ({ label, value, colorClass = "bg-gradient-to-r from-indigo-500 to-pink-500" }) => (
    <div className="bg-white/5 p-5 rounded-xl">
        <div className="flex justify-between mb-3 font-medium">
            <span className="text-slate-300">{label}</span>
            <span className="text-slate-100">{Math.round(value)}%</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
                className={clsx("h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(99,102,241,0.3)]", colorClass)}
                style={{ width: `${value}%` }}
            />
        </div>
    </div>
);

const WordAnalysis = ({ words, language }) => {
    if (!words || words.length === 0) return null;

    const errorWords = words.filter(w => (w.score * 100) < 90);

    if (errorWords.length === 0) {
        return (
            <div className="text-center p-8 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
                🎉 Tuyệt vời! Không có lỗi phát âm nào đáng kể.
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-white/5 text-slate-200">
                        <th className="p-4 font-semibold border-b border-white/10">Từ</th>
                        <th className="p-4 font-semibold border-b border-white/10">Điểm</th>
                        {language === 'zh' && <th className="p-4 font-semibold border-b border-white/10">Pinyin</th>}
                        {language === 'vi' && <th className="p-4 font-semibold border-b border-white/10">Thanh điệu</th>}
                        <th className="p-4 font-semibold border-b border-white/10">Gợi ý</th>
                    </tr>
                </thead>
                <tbody>
                    {errorWords.map((word, idx) => {
                        const score = Math.round(word.score * 100);
                        let rowClass = 'border-l-4 border-l-red-500 bg-red-500/5 hover:bg-red-500/10';
                        let scoreColor = 'text-red-400';

                        if (score >= 70) {
                            rowClass = 'border-l-4 border-l-blue-500 bg-blue-500/5 hover:bg-blue-500/10';
                            scoreColor = 'text-blue-400';
                        } else if (score >= 50) {
                            rowClass = 'border-l-4 border-l-amber-500 bg-amber-500/5 hover:bg-amber-500/10';
                            scoreColor = 'text-amber-400';
                        }

                        return (
                            <tr key={idx} className={clsx("transition-colors border-b border-white/5 last:border-0", rowClass)}>
                                <td className="p-4 text-lg font-medium text-slate-200">
                                    {word.word || word.transcribed}
                                </td>
                                <td className={clsx("p-4 font-bold", scoreColor)}>
                                    {score}%
                                </td>
                                {(language === 'zh' || language === 'vi') && (
                                    <td className="p-4 text-slate-400">
                                        {language === 'zh'
                                            ? (word.word || word.transcribed) ? pinyin(word.word || word.transcribed, { toneType: 'symbol' }) : '-'
                                            : word.ref_tone || '-'}
                                    </td>
                                )}
                                <td className="p-4 text-slate-400 text-sm">
                                    {word.suggestions && word.suggestions.length > 0 ? (
                                        <div className="flex flex-col gap-1">
                                            {word.suggestions.map((s, i) => (
                                                <span key={i} className="flex items-start gap-1">
                                                    {!s.includes('💡') && '💡'} {s}
                                                </span>
                                            ))}
                                        </div>
                                    ) : '-'}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

const AssessmentResults = ({ result, language }) => {
    if (!result) return null;

    const { overall_score, content_accuracy, pronunciation_score, detailed_analysis, language_out } = result;

    const getLanguageName = (code) => {
        const languages = {
            'vi': 'Tiếng Việt 🇻🇳',
            'en': 'English 🇬🇧',
            'zh': '中文 🇨🇳'
        };
        return languages[code] || code;
    };

    return (
        <div className="glass-card p-8 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="card-title text-xl font-semibold mb-8 text-slate-100 flex items-center gap-2">
                📊 Kết Quả Đánh Giá
            </h2>

            {/* <ScoreRing score={overall_score} /> */}

            {language_out && (
                <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10 text-center">
                    <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">Ngôn ngữ phát hiện: </span>
                    <span className="text-slate-100 text-lg font-semibold ml-2">{getLanguageName(language_out)}</span>
                </div>
            )}

            <div className="grid gap-6 mb-8">
                {/* <ProgressBar label="Độ chính xác nội dung" value={content_accuracy} />
                <ProgressBar label="Điểm phát âm" value={pronunciation_score} /> */}
                {/* 
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    {language === 'vi' && (
                        <>
                            <ProgressBar label="Thanh điệu" value={detailed_analysis.tone_accuracy} colorClass="bg-indigo-500" />
                            <ProgressBar label="Âm vị" value={detailed_analysis.phoneme_accuracy} colorClass="bg-pink-500" />
                        </>
                    )}
                    {language === 'en' && (
                        <>
                            <ProgressBar label="Vowel Accuracy" value={detailed_analysis.vowel_accuracy} colorClass="bg-indigo-500" />
                            <ProgressBar label="Consonant Accuracy" value={detailed_analysis.consonant_accuracy} colorClass="bg-pink-500" />
                        </>
                    )}
                    {language === 'zh' && (
                        <>
                            <ProgressBar label="Tone" value={detailed_analysis.tone_accuracy} colorClass="bg-indigo-500" />
                            <ProgressBar label="Initial/Final" value={(detailed_analysis.initial_accuracy + detailed_analysis.final_accuracy) / 2} colorClass="bg-pink-500" />
                        </>
                    )}
                </div> */}
            </div>

            <div className="mb-8 p-6 bg-slate-900/50 rounded-xl border-l-4 border-indigo-500">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Chi tiết từng từ</h3>
                <div className="flex flex-wrap gap-2 leading-loose text-lg">
                    {detailed_analysis.word_scores.map((word, idx) => {
                        const score = Math.round(word.score * 100);
                        let colorClass = 'text-red-400 decoration-red-500/50 decoration-wavy underline';
                        if (score >= 90) colorClass = 'text-emerald-400';
                        else if (score >= 70) colorClass = 'text-blue-400';
                        else if (score >= 50) colorClass = 'text-amber-400';

                        return (
                            <div key={idx} className="group relative inline-block cursor-help">
                                <span className={clsx("px-1 rounded hover:bg-white/10 transition-colors", colorClass)}>
                                    {language === 'zh' && (word.word || word.transcribed) && (
                                        <span className="block text-xs text-center mb-1 opacity-80">
                                            {pinyin(word.word || word.transcribed, { toneType: 'symbol' })}
                                        </span>
                                    )}
                                    {word.word || word.transcribed}
                                </span>

                                {/* Tooltip */}
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[250px] bg-slate-900/95 border border-white/10 p-3 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 pointer-events-none backdrop-blur-md">
                                    <div className="text-sm font-bold text-white mb-1">{word.word} ({score}%)</div>
                                    {word.suggestions && word.suggestions.map((s, i) => (
                                        <div key={i} className="text-xs text-slate-300 mb-1 last:mb-0 flex gap-1">
                                            <span>💡</span> {s}
                                        </div>
                                    ))}
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-2 border-8 border-transparent border-t-slate-900/95"></div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <WordAnalysis words={detailed_analysis.word_scores} language={language} />
        </div>
    );
};

export default AssessmentResults;
