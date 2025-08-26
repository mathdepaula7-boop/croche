import React, { useState } from 'react';

function App() {
  const [name, setName] = useState('');

  const handleEnterQuiz = () => {
    window.open('https://quiz.cakto.com.br/croche-wyHZEE', '_blank');
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background pattern inspired by crochet stitches */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-emerald-50">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, #f8b4d4 2px, transparent 2px),
                              radial-gradient(circle at 75px 75px, #d8b4fe 2px, transparent 2px),
                              radial-gradient(circle at 125px 25px, #a7f3d0 2px, transparent 2px),
                              radial-gradient(circle at 175px 75px, #f8b4d4 2px, transparent 2px)`,
            backgroundSize: '200px 100px'
          }}>
          </div>
        </div>
      </div>

      {/* Decorative yarn balls */}
      <div className="absolute top-10 left-10 w-16 h-16 bg-gradient-to-br from-pink-200 to-pink-300 rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute top-20 right-16 w-12 h-12 bg-gradient-to-br from-purple-200 to-purple-300 rounded-full opacity-60 animate-pulse delay-1000"></div>
      <div className="absolute bottom-16 left-16 w-20 h-20 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full opacity-60 animate-pulse delay-500"></div>
      <div className="absolute bottom-10 right-10 w-14 h-14 bg-gradient-to-br from-pink-200 to-pink-300 rounded-full opacity-60 animate-pulse delay-1500"></div>

      {/* Main content container */}
      <div className="relative z-10 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-12 max-w-lg w-full mx-6 text-center border border-pink-100">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-pink-500 via-purple-500 to-emerald-500 bg-clip-text text-transparent leading-tight">
          Bem-vindo ao Quiz de Crochê e Amigurumis! 🧶
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-600 mb-8 font-medium">
          Teste seus conhecimentos sobre a arte do crochê
        </p>

        {/* Input field */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Digite seu nome para começar"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-6 py-4 text-lg rounded-2xl border-2 border-pink-200 focus:border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all duration-300 bg-white/90 placeholder-gray-400 text-center font-medium shadow-lg"
          />
        </div>

        {/* Enter quiz button */}
        <button
          onClick={handleEnterQuiz}
          className="w-full bg-gradient-to-r from-pink-400 via-purple-400 to-emerald-400 hover:from-pink-500 hover:via-purple-500 hover:to-emerald-500 text-white font-bold py-4 px-8 rounded-2xl text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl active:scale-95 shadow-lg border-2 border-white/50"
        >
          🎯 Entrar no Quiz
        </button>

        {/* Decorative elements */}
        <div className="mt-8 flex justify-center space-x-4 opacity-60">
          <div className="w-3 h-3 bg-pink-300 rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-purple-300 rounded-full animate-bounce delay-150"></div>
          <div className="w-3 h-3 bg-emerald-300 rounded-full animate-bounce delay-300"></div>
        </div>

        {/* Additional decorative text */}
        <p className="mt-6 text-sm text-gray-500 font-medium">
          Divirta-se explorando o mundo dos fios e agulhas! 🪡✨
        </p>
      </div>

      {/* Floating yarn strands */}
      <div className="absolute top-1/4 left-8 w-1 h-32 bg-gradient-to-b from-pink-300 to-transparent rounded-full opacity-40 transform rotate-12 animate-pulse"></div>
      <div className="absolute top-1/3 right-12 w-1 h-24 bg-gradient-to-b from-purple-300 to-transparent rounded-full opacity-40 transform -rotate-12 animate-pulse delay-1000"></div>
      <div className="absolute bottom-1/4 left-12 w-1 h-28 bg-gradient-to-b from-emerald-300 to-transparent rounded-full opacity-40 transform rotate-45 animate-pulse delay-500"></div>
    </div>
  );
}

export default App;