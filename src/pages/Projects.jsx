import ProjectCard from "../components/ProjectCard";

const projects = [
  { title: "Portfolio React", description: "Portfolio personnel développé avec React", link: "#" },
  { title: "E-Carnet Santé", description: "Application médicale pour la gestion des patients", link: "#" },
  { title: "Todo App", description: "Application de gestion des tâches", link: "#" }
];

function Projects() {
  return (
    <div className="p-10 grid md:grid-cols-3 gap-8">
      {projects.map((project, i) => (
        <ProjectCard
          key={i}
          title={project.title}
          description={project.description}
          link={project.link}
        />
      ))}
    </div>
  );
}

export default Projects;