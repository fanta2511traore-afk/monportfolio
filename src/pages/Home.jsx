import { useEffect, useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => {
        if (prev >= 10) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-400 overflow-hidden">

      {/* Fond animé : particules */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/50 w-1 h-1 rounded-full animate-[float_5s_linear_infinite]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`
            }}
          ></div>
        ))}
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 px-4 flex flex-col items-center space-y-6">

        {/* Photo avec halo et animation */}
        <div className="relative">
          <div className="absolute -inset-2 rounded-full bg-yellow-300 opacity-30 animate-pulse blur-2xl"></div>
          <img
            src="/images/profil.jpg"
            alt="Photo de Fanta"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg transform transition-transform duration-500 hover:scale-110"
          />
        </div>

        {/* Texte principal */}
        <h2 className="text-5xl md:text-6xl font-extrabold mb-2 text-white drop-shadow-lg animate-fadeIn">
          Bonjour, je suis <span className="text-yellow-300">Fanta Traore</span>
        </h2>
        <p className="text-lg md:text-xl text-white/90 animate-slideIn mb-4">
          Développeuse Web & Future Network Engineer
        </p>

        {/* Compteur projets */}
        <div className="inline-block bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl px-12 py-6 mt-4 animate-bounce">
          <h3 className="text-3xl md:text-4xl font-semibold text-indigo-600">
            Projets réalisés : {count}
          </h3>
        </div>

        {/* Liens sociaux */}
        <div className="flex space-x-6 mt-6">
          <a href="https://github.com/" target="_blank" className="text-white hover:text-yellow-300 text-2xl">GitHub</a>
          <a href="https://linkedin.com/" target="_blank" className="text-white hover:text-yellow-300 text-2xl">LinkedIn</a>
        </div>
      </div>

      {/* Définition des animations personnalisées */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0) }
            50% { transform: translateY(-20px) }
            100% { transform: translateY(0) }
          }
          .animate-fadeIn { animation: fadeIn 1.5s ease forwards; opacity:0; }
          @keyframes fadeIn { to { opacity:1; } }
          .animate-slideIn { animation: slideIn 1.5s ease forwards; opacity:0; transform: translateY(20px); }
          @keyframes slideIn { to { opacity:1; transform: translateY(0); } }
        `}
      </style>
    </div>
  );
}

export default Home;