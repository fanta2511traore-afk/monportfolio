import { useState, useEffect } from "react";

function About() {

  const [showText, setShowText] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setShowText(true)
    }, 500)
  }, [])

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 py-20">

      <h2 className="text-4xl font-bold mb-8 text-purple-500">
        À Propos de Moi
      </h2>

      <div className={`max-w-3xl text-center transition-opacity duration-1000 ${showText ? "opacity-100" : "opacity-0"}`}>
        
        <p className="mb-6 text-lg">
          Je m'appelle <span className="font-semibold text-purple-400">Fanta Traore</span>,
          passionnée par le développement web et les réseaux informatiques.
        </p>

        <p className="mb-6">
          Je conçois des applications modernes avec React et Tailwind CSS,
          tout en approfondissant mes connaissances en réseaux (IPv4, OSI, LAN, routage).
        </p>

        <p className="mb-6">
          Mon objectif est de devenir ingénieure réseau spécialisée en cybersécurité
          et en infrastructures modernes.
        </p>

        <div className="mt-8">
          <h3 className="text-2xl font-semibold mb-4">Compétences</h3>

          <div className="grid md:grid-cols-2 gap-4">

            <div className="bg-gray-800 p-4 rounded-lg hover:scale-105 transition">
               React & JavaScript
            </div>

            <div className="bg-gray-800 p-4 rounded-lg hover:scale-105 transition">
               Tailwind CSS
            </div>

            <div className="bg-gray-800 p-4 rounded-lg hover:scale-105 transition">
               SQL & Modélisation (MCD → MPD)
            </div>

            <div className="bg-gray-800 p-4 rounded-lg hover:scale-105 transition">
               Réseaux : OSI, IPv4, LAN
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default About;