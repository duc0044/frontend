import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Upload, FileAudio, Play, Pause } from 'lucide-react';
import clsx from 'clsx';

const AudioRecorder = ({ onRecordingComplete, isAnalyzing }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const [audioBlob, setAudioBlob] = useState(null);
    const [audioUrl, setAudioUrl] = useState(null);
    const [fileName, setFileName] = useState('');
    const [isPlaying, setIsPlaying] = useState(false);

    const mediaRecorderRef = useRef(null);
    const timerIntervalRef = useRef(null);
    const audioChunksRef = useRef([]);
    const audioPlayerRef = useRef(null);

    // Detect supported MIME type for iOS compatibility
    const getSupportedMimeType = () => {
        const types = [
            'audio/webm;codecs=opus',
            'audio/webm',
            'audio/mp4',
            'audio/ogg;codecs=opus',
            'audio/wav'
        ];
        for (const type of types) {
            if (MediaRecorder.isTypeSupported(type)) {
                return type;
            }
        }
        return 'audio/webm'; // fallback
    };

    useEffect(() => {
        return () => {
            if (audioUrl) URL.revokeObjectURL(audioUrl);
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
        };
    }, [audioUrl]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    sampleRate: 44100
                }
            });

            const mimeType = getSupportedMimeType();
            const options = { mimeType };

            mediaRecorderRef.current = new MediaRecorder(stream, options);
            audioChunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(audioChunksRef.current, { type: mimeType });
                setAudioBlob(blob);
                const url = URL.createObjectURL(blob);
                setAudioUrl(url);

                // Set appropriate file extension based on MIME type
                const extension = mimeType.includes('webm') ? 'webm' :
                    mimeType.includes('mp4') ? 'm4a' : 'wav';
                setFileName(`recording.${extension}`);
                onRecordingComplete(blob);

                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
            setRecordingTime(0);
            setAudioBlob(null);

            timerIntervalRef.current = setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);

        } catch (error) {
            console.error('Error accessing microphone:', error);
            alert('Không thể truy cập microphone. Vui lòng kiểm tra quyền truy cập.');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            clearInterval(timerIntervalRef.current);
        }
    };

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            setAudioBlob(file);
            const url = URL.createObjectURL(file);
            setAudioUrl(url);
            setFileName(file.name);
            onRecordingComplete(file);
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const togglePlayback = () => {
        if (!audioPlayerRef.current) return;

        if (isPlaying) {
            audioPlayerRef.current.pause();
            setIsPlaying(false);
        } else {
            audioPlayerRef.current.play().catch(err => {
                console.error('Playback error:', err);
                alert('Không thể phát audio. Vui lòng thử lại.');
            });
            setIsPlaying(true);
        }
    };

    useEffect(() => {
        const audio = audioPlayerRef.current;
        if (!audio) return;

        const handleEnded = () => setIsPlaying(false);
        const handlePause = () => setIsPlaying(false);
        const handlePlay = () => setIsPlaying(true);

        audio.addEventListener('ended', handleEnded);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('play', handlePlay);

        return () => {
            audio.removeEventListener('ended', handleEnded);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('play', handlePlay);
        };
    }, [audioUrl]);

    return (
        <div className="glass-card p-8 rounded-2xl mb-8 transition-transform hover:-translate-y-1 duration-300">
            <h2 className="card-title text-xl font-semibold mb-6 text-slate-100 flex items-center gap-2">
                3. Ghi Âm Hoặc Tải File
            </h2>

            <div className="flex flex-col gap-6">
                {/* Recording Controls */}
                <div className="flex gap-4">
                    {!isRecording ? (
                        <button
                            onClick={startRecording}
                            disabled={isAnalyzing}
                            className="btn-primary flex-1 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <Mic className="w-5 h-5" />
                            Bắt đầu ghi âm
                        </button>
                    ) : (
                        <button
                            onClick={stopRecording}
                            className="bg-red-500/10 border border-red-500/50 text-red-500 hover:bg-red-500/20 flex-1 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all"
                        >
                            <Square className="w-5 h-5 fill-current" />
                            Dừng ghi âm
                        </button>
                    )}
                </div>

                {/* Recording Status */}
                {isRecording && (
                    <div className="flex justify-between items-center bg-red-500/10 border border-red-500/30 rounded-xl p-4 animate-in fade-in slide-in-from-top-2">
                        <div className="flex items-center gap-3">
                            <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse-red shadow-[0_0_10px_rgba(239,68,68,0.5)]"></span>
                            <span className="text-red-400 font-medium">Đang ghi âm...</span>
                        </div>
                        <div className="font-mono font-bold text-red-500 text-lg">
                            {formatTime(recordingTime)}
                        </div>
                    </div>
                )}

                {/* Audio Preview */}
                {audioUrl && !isRecording && (
                    <div className="bg-black/20 rounded-xl p-4 animate-in fade-in slide-in-from-top-2">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={togglePlayback}
                                className="w-12 h-12 rounded-full bg-indigo-500 hover:bg-indigo-600 flex items-center justify-center transition-colors"
                            >
                                {isPlaying ? (
                                    <Pause className="w-5 h-5 text-white" />
                                ) : (
                                    <Play className="w-5 h-5 text-white ml-0.5" />
                                )}
                            </button>
                            <div className="flex-1">
                                <audio
                                    ref={audioPlayerRef}
                                    src={audioUrl}
                                    preload="metadata"
                                    className="w-full"
                                />
                                <div className="text-sm text-slate-400 mt-1">
                                    {fileName}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex items-center gap-4 text-slate-500">
                    <div className="h-px bg-white/10 flex-1"></div>
                    <span className="text-sm font-medium">HOẶC</span>
                    <div className="h-px bg-white/10 flex-1"></div>
                </div>

                {/* File Upload */}
                <label className="flex items-center gap-6 p-6 bg-white/5 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:border-indigo-500 hover:bg-indigo-500/5 transition-all group">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                        <Upload className="w-6 h-6 text-slate-400 group-hover:text-indigo-400" />
                    </div>
                    <div className="flex-1">
                        <span className="block font-semibold text-slate-200 group-hover:text-indigo-300 mb-1">
                            Tải file âm thanh
                        </span>
                        <span className="text-sm text-slate-500">Hỗ trợ WAV, MP3, M4A</span>
                    </div>
                    <input
                        type="file"
                        accept="audio/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        disabled={isAnalyzing}
                    />
                </label>

                {fileName && !isRecording && (
                    <div className="flex items-center gap-3 p-3 bg-indigo-500/10 rounded-lg text-indigo-400 text-sm">
                        <FileAudio className="w-4 h-4" />
                        <span>{fileName}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AudioRecorder;
