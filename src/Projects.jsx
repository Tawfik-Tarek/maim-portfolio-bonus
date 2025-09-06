import p1 from "./assets/purelycart.png";
import p2 from "./assets/eventex.png";
import p3 from "./assets/tailwind.png";

const projects = [
  {
    title: "PurelyCart",
    description:
      "PurelyCart is a full-featured e-commerce platform built with Next.js, offering a seamless shopping experience with a beautiful, responsive interface. This application combines modern design, robust functionality, and efficient performance to deliver an exceptional online shopping solution.",
    image: p1,
    link: "https://github.com/Tawfik-Tarek/PurelyCart",
  },
  {
    title: "EventX Studio",
    description:
      "EventX Studio is a comprehensive event management platform built with a modern full-stack architecture. It allows users to browse events, book tickets, and manage their attendance, while providing administrators with powerful tools for event creation, analytics, and attendee insights.",
    image: p2,
    link: "https://github.com/Tawfik-Tarek/EventX-Studio",
  },
  {
    title: "Tailwind Landing Page",
    description:
      "A landing page built with Tailwind CSS, featuring a modern design and responsive layout.",
    image: p3,
    link: "https://github.com/Tawfik-Tarek/tailwind-landing-page",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center bg-background py-20"
    >
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-text mb-3">
                  {project.title}
                </h3>
                <p className="text-text mb-4">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary text-white px-4 py-2 rounded hover:bg-accent transition-colors duration-200"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
