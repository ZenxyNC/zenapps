import ProjectCard from "./projectCard";


export default function Projects({ projectsData }) {
  return (
    <>
      <div className="
        w-full h-max min-h-[600px] mt-16 grid grid-rows-[repeat(auto-fill,minmax(200px,1fr))] grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-7 mb-10
        md:mt-20 md:grid-cols-[repeat(auto-fill,minmax(400px,1fr))] md:grid-rows-[repeat(auto-fill,minmax(300px,1fr))] md:gap-8
      ">
        {projectsData.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            image={project.image}
            icon={project.icon}
            techStack={project.techStack}
            liveUrl={project.liveUrl}
            docsUrl={project.docsUrl}
          />
        ))}
      </div>
    </>
  )
}