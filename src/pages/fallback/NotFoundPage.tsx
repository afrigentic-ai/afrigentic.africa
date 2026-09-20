import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center py-16 px-4 bg-[#101010] text-[#FFFFFF]">
      <p className="font-mono text-xs tracking-[3px] uppercase text-[#FC6A3B] mb-6">404, Not Found</p>
      <h1 className="text-7xl md:text-8xl font-extrabold tracking-tight text-[#FFFFFF]">404</h1>
      <h2 className="text-2xl font-semibold mt-6 mb-3">Page not found</h2>
      <p className="text-[#9A9A9A] max-w-md mb-8 text-sm leading-relaxed">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-[#FC6A3B] text-[#FFFFFF] px-6 py-3 rounded-full font-medium hover:bg-[#FD8B66] hover:shadow-[0_0_20px_rgba(252, 106, 59,0.4)] transition-all"
      >
        <ArrowLeft size={18} />
        Back to home
      </Link>
    </div>
  );
};

export default NotFoundPage;
