function ProjectCard({ title, description, link }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition-transform">
      <h2 className="text-2xl font-bold text-indigo-600">{title}</h2>
      <p className="mt-3 text-gray-600">{description}</p>
      {link && (
        <a href={link} className="mt-4 inline-block bg-indigo-500 text-white px-4 py-2 rounded-lg">
          Voir projet
        </a>
      )}
    </div>
  );
}

export default ProjectCard;