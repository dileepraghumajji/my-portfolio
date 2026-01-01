import Link from 'next/link';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg tracking-tight hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
          DR.
        </Link>
        
        <div className="flex gap-6 text-sm font-medium">
          <Link href="#experience" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Experience</Link>
          <Link href="#skills" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Skills</Link>
          <Link href="#contact" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Contact</Link>
        </div>
      </div>
    </nav>
  );
};
