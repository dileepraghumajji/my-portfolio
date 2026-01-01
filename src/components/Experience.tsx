import { resumeData } from '@/data/resume';
import { Section } from './Section';

export const Experience = () => {
  return (
    <Section id="experience">
      <h2 className="text-2xl font-bold mb-12 tracking-tight">Experience</h2>
      
      <div className="space-y-16">
        {resumeData.experience.map((company, index) => (
          <div key={index} className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
              <h3 className="text-xl font-semibold">{company.company}</h3>
              <div className="text-gray-500 dark:text-gray-400 font-mono text-sm">{company.period}</div>
            </div>
            
            <div className="border-l border-gray-200 dark:border-gray-800 ml-1 pl-8 space-y-12">
              {company.projects.map((project, pIndex) => (
                <div key={pIndex} className="space-y-4">
                  <div>
                    <div className="flex flex-col md:flex-row md:items-baseline gap-2 justify-between">
                      <h4 className="text-lg font-medium">{project.name}</h4>
                      <span className="text-sm text-gray-500">{project.period}</span>
                    </div>
                    {project.client && (
                      <div className="text-sm text-gray-500 mt-1">
                        Client: {project.client} {project.domain && `| ${project.domain}`}
                      </div>
                    )}
                  </div>
                  
                  <div className="text-sm font-mono text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50 p-2 rounded w-fit">
                    {project.techStack}
                  </div>

                  <ul className="list-disc leading-relaxed text-gray-600 dark:text-gray-400 pl-4 space-y-2">
                    {project.description.map((desc, dIndex) => (
                      <li key={dIndex}>{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
