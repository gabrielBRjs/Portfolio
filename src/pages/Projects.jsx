import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projetos</h2>

      <div className="projects-grid">
        <ProjectCard
          title="Lista de Tarefas"
          description="Aplicação em React usando useState."
        />
        <ProjectCard
          title="Contador"
          description="Controle simples de estado."
        />
      </div>
    </section>
  );
}

export default Projects;
