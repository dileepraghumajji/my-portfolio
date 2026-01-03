import { resumeData } from '@/data/resume';
import { Section } from './Section';

export const Education = () => {
  return (
    <Section>
      <h2 className="text-2xl font-bold mb-12 tracking-tight">Education</h2>
      
      <div className="space-y-8">
        {resumeData.education.map((edu, index) => (
          <div key={index} className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
            <div>
              <h3 className="text-lg font-medium text-foreground">{edu.degree}</h3>
              <p className="text-muted-foreground">{edu.institution}</p>
            </div>
            <div className="text-muted-foreground font-mono text-sm">{edu.year}</div>
          </div>
        ))}
      </div>
    </Section>
  );
};
