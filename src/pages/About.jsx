function About() {
  const skills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 75 },
    { name: "Python", level: 70 },
    { name: "Networking", level: 65 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-400 flex items-center justify-center p-10">
      
      {/* Conteneur principal */}
      <div className="max-w-5xl bg-white/20 shadow-xl rounded-2xl p-10 flex flex-col md:flex-row items-center md:items-start gap-10">

        {/* Photo collée à gauche */}
        <div className="flex-shrink-0">
          <img
            src="/images/profil.jpg"
            alt="Photo de Fanta"
            className="w-64 h-64 rounded-full object-cover border-4 border-white shadow-lg"
          />
        </div>

        {/* Texte à droite */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold mb-4 text-yellow-300">
            À propos de moi
          </h1>

          <p className="text-white/90 mb-6">
            Je suis <strong>Fanta Traore</strong>, développeuse web passionnée
            par la création d'applications modernes et performantes.
            J'aime apprendre de nouvelles technologies et développer mes
            compétences en développement web et en networking.
          </p>

          {/* Compétences */}
          <h2 className="text-2xl font-semibold mb-4 text-white">Compétences</h2>
          <div className="space-y-4">
            {skills.map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1 text-white">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-white/40 rounded-full h-3">
                  <div
                    className="bg-yellow-300 h-3 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

export default About;