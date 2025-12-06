import React from 'react';

const Header = () => {
    return (
        <header className="header text-center mb-12 pt-4">
            <div className="header-content">
                <h1 className="title text-5xl font-bold mb-2 tracking-tight filter drop-shadow-lg">
                    <span className="text-gradient">🎤 Chấm Điểm Phát Âm</span>
                </h1>
                <p className="subtitle text-slate-400 text-lg font-light">
                    Hệ thống đánh giá phát âm đa ngôn ngữ với AI
                </p>
            </div>
        </header>
    );
};

export default Header;
