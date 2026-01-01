import { resumeData } from '@/data/resume';
import { Section } from './Section';

export const Hero = () => {
  return (
    <Section className="pt-32 md:pt-48 pb-16">
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            {resumeData.name}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 font-medium">
            {resumeData.title}
          </p>
        </div>
        
        <p className="max-w-xl text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          {resumeData.summary}
        </p>

        <div className="flex gap-4 pt-4">
          <a
            href={resumeData.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black font-medium text-sm hover:opacity-80 transition-opacity"
          >
            LinkedIn
          </a>
          <a
            href={resumeData.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-black dark:border-white font-medium text-sm hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </Section>
  );
};
