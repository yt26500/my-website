import { ProjectCard, type Project } from './ProjectCard';

const PROJECTS: Project[] = [
  {
    name: 'Project One',
    description: 'A modern web application built with React and TypeScript, featuring real-time data visualization and user authentication.',
    image: 'https://placehold.co/600x400/1a1a2e/cyan?text=Project+One',
    githubUrl: 'https://github.com/yourusername/project-one',
  },
  {
    name: 'Project Two',
    description: 'An e-commerce platform with integrated payment processing, inventory management, and responsive design.',
    image: 'https://placehold.co/600x400/1a1a2e/cyan?text=Project+Two',
    githubUrl: 'https://github.com/yourusername/project-two',
  },
  {
    name: 'Project Three',
    description: 'A mobile-first social networking app with real-time messaging, push notifications, and offline support.',
    image: 'https://placehold.co/600x400/1a1a2e/cyan?text=Project+Three',
    githubUrl: 'https://github.com/yourusername/project-three',
  },
  {
    name: 'Project Four',
    description: 'A productivity dashboard with task management, calendar integration, and data analytics capabilities.',
    image: 'https://placehold.co/600x400/1a1a2e/cyan?text=Project+Four',
    githubUrl: 'https://github.com/yourusername/project-four',
  },
];

export function ProjectSection() {
  return (
    <section
      id="projects"
      className="py-20 px-4 bg-gray-50 dark:bg-slate-900"
      style={{ scrollMarginTop: '64px' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            My Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each project represents
            a unique piece of development journey.
          </p>
        </div>

        {/* 项目网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}