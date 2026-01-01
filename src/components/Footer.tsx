import { resumeData } from '@/data/resume';

export const Footer = () => {
  return (
    <footer className="py-12 px-6 flex justify-center text-sm text-gray-500">
      <p>© {new Date().getFullYear()} {resumeData.name}. All rights reserved.</p>
    </footer>
  );
};
