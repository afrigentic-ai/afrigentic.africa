import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center py-16 px-4 bg-[#0E0A08] text-[#F5EDE8]">
      <p className="font-mono text-xs tracking-[3px] uppercase text-[#E8722A] mb-6">404 — Not Found</p>
      <h1 className="text-7xl md:text-8xl font-extrabold tracking-tight text-[#F5EDE8]">404</h1>
      <h2 className="text-2xl font-semibold mt-6 mb-3">Page not found</h2>
      <p className="text-[#A08070] max-w-md mb-8 text-sm leading-relaxed">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-[#E8722A] text-[#F5EDE8] px-6 py-3 rounded-full font-medium hover:bg-[#F08C4A] hover:shadow-[0_0_20px_rgba(232,114,42,0.4)] transition-all"
      >
        <ArrowLeft size={18} />
        Back to home
      </Link>
    </div>
  );
};

export default NotFoundPage;
