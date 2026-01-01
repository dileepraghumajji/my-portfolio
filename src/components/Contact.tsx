import { resumeData } from '@/data/resume';
import { Section } from './Section';

export const Contact = () => {
  return (
    <Section id="contact">
      <h2 className="text-2xl font-bold mb-12 tracking-tight">Contact</h2>
      
      <div className="space-y-4 text-lg">
        <p>
          <span className="font-semibold text-gray-500 w-24 inline-block">Email</span>
          <a href={`mailto:${resumeData.email}`} className="hover:underline underline-offset-4 decoration-2">
            {resumeData.email}
          </a>
        </p>
        <p>
          <span className="font-semibold text-gray-500 w-24 inline-block">Phone</span>
          <span>{resumeData.phone}</span>
        </p>
        <p>
          <span className="font-semibold text-gray-500 w-24 inline-block">LinkedIn</span>
          <a href={resumeData.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4 decoration-2">
            View Profile
          </a>
        </p>
        <p>
          <span className="font-semibold text-gray-500 w-24 inline-block">GitHub</span>
          <a href={resumeData.links.github} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4 decoration-2">
            {resumeData.links.github.replace('https://github.com/', '')}
          </a>
        </p>
      </div>
    </Section>
  );
};
