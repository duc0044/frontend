import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import LanguageSelector from './components/LanguageSelector';
import ReferenceInput from './components/ReferenceInput';
import AudioRecorder from './components/AudioRecorder';
import AssessmentResults from './components/AssessmentResults';
import { Sparkles } from 'lucide-react';

const languageExamples = {
  vi: {
    hint: '💡 Ví dụ: "Xin chào, tôi là trợ lý AI"',
    placeholder: 'Nhập văn bản tiếng Việt...',
    default: 'Xin chào, tôi là trợ lý AI'
  },
  en: {
    hint: '💡 Example: "Hello, how are you today?"',
    placeholder: 'Enter English text...',
    default: 'Hello, how are you today?'
  },
  zh: {
    hint: '💡 例如: "你好，我是人工智能助手"',
    placeholder: '输入中文文本...',
    default: '你好，我是人工智能助手'
  }
};

function App() {
  const [currentLanguage, setCurrentLanguage] = useState('zh');
  const [languageOut, setLanguageOut] = useState('auto'); // auto = tự động phát hiện
  const [referenceText, setReferenceText] = useState(languageExamples.zh.default);
  const [audioBlob, setAudioBlob] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleLanguageChange = (lang) => {
    setCurrentLanguage(lang);
    const example = languageExamples[lang];
    if (!referenceText || Object.values(languageExamples).some(ex => ex.default === referenceText)) {
      setReferenceText(example.default);
    }
    setAnalysisResult(null);
  };

  const handleRecordingComplete = (blob) => {
    setAudioBlob(blob);
    setAnalysisResult(null);
  };

  const handleAssess = async () => {
    if (!audioBlob) {
      alert('Vui lòng ghi âm hoặc tải file âm thanh!');
      return;
    }
    if (!referenceText.trim()) {
      alert('Vui lòng nhập văn bản mẫu!');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const url = import.meta.env.VITE_API_URL || 'https://learnapi.devbmt.online/api/assess';
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.wav');
      formData.append('reference_text', referenceText);
      formData.append('language', currentLanguage);
      if (languageOut !== 'auto') {
        formData.append('language_out', languageOut);
      }

      const response = await fetch(url, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setAnalysisResult(result);
    } catch (error) {
      console.error('Assessment error:', error);
      alert('Đã xảy ra lỗi khi chấm điểm. Vui lòng thử lại!');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <div className="background-glow"></div>

      <div className="container mx-auto px-4 max-w-7xl">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8 items-start">
          {/* Left Column: Inputs */}
          <div className="lg:sticky lg:top-8 space-y-8">
            {/* <SystemInfo /> */}

            {/* <LanguageSelector
              currentLanguage={currentLanguage}
              onSelectLanguage={handleLanguageChange}
            /> */}

            {/* Language Output Selector */}
            <div className="glass-card p-6 rounded-xl">
              <label className="block text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                <span>🎯</span>
                <span>Ngôn ngữ đầu ra (Language Out)</span>
              </label>
              <select
                value={languageOut}
                onChange={(e) => setLanguageOut(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all hover:bg-white/10"
              >
                <option value="auto" className="bg-slate-800">🤖 Tự động phát hiện</option>
                <option value="vi" className="bg-slate-800">🇻🇳 Tiếng Việt</option>
                <option value="en" className="bg-slate-800">🇬🇧 English</option>
                <option value="zh" className="bg-slate-800">🇨🇳 中文</option>
              </select>
              <p className="text-xs text-slate-500 mt-2">
                💡 Chọn ngôn ngữ mà bạn đã nói trong bản ghi âm
              </p>
            </div>

            <ReferenceInput
              referenceText={referenceText}
              setReferenceText={setReferenceText}
              hint={languageExamples[currentLanguage].hint}
              placeholder={languageExamples[currentLanguage].placeholder}
            />

            <AudioRecorder
              onRecordingComplete={handleRecordingComplete}
              isAnalyzing={isAnalyzing}
            />

            <button
              onClick={handleAssess}
              disabled={!audioBlob || isAnalyzing}
              className="w-full btn-accent py-5 rounded-xl text-xl font-bold flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-pink-500/20"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Đang phân tích...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  <span>Chấm Điểm Phát Âm</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Results */}
          <div className="min-h-[500px]">
            {analysisResult ? (
              <AssessmentResults result={analysisResult} language={currentLanguage} />
            ) : (
              <div className="glass-card p-12 rounded-2xl text-center text-slate-500 flex flex-col items-center justify-center h-full min-h-[400px] border-dashed border-2 border-white/5">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <Sparkles className="w-10 h-10 opacity-20" />
                </div>
                <p className="text-lg font-medium">Kết quả đánh giá sẽ hiển thị ở đây</p>
                <p className="text-sm mt-2 opacity-60">Hãy ghi âm và nhấn nút chấm điểm</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
