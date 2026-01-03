import { resumeData } from '@/data/resume';
import { Section } from './Section';

export const Skills = () => {
  return (
    <Section id="skills">
      <h2 className="text-2xl font-bold mb-12 tracking-tight">Technical Skills</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {Object.entries(resumeData.skills).map(([category, items]) => (
          <div key={category} className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-md border border-border hover:border-input transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
