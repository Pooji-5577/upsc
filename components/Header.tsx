import Link from 'next/link';

const Header = () => {
  return (
    // Transparent header over the hero background
    <nav className="w-full bg-transparent absolute top-0 left-0 pt-4 pb-2 px-8 flex items-center justify-between z-50 border-b border-[#D8C784]/30">
      {/* Logo Section */}
      <div className="flex flex-col items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="RiseWithJeet Logo" className="w-[78px] h-[78px]" />
      </div>
      {/* Nav Links - Using a clean flex layout with no separators */}
      <div className="flex items-center gap-16">
        <Link href="/" className="text-white text-xl font-serif font-semibold hover:text-[#F5C75D] transition-colors">
          Home
        </Link>
        <Link href="/practice" className="text-white text-xl font-serif font-semibold hover:text-[#F5C75D] transition-colors">
          Daily Practice
        </Link>
        <Link href="/evaluation" className="text-white text-xl font-serif font-semibold hover:text-[#F5C75D] transition-colors">
          Answer Evaluation
        </Link>
        <Link href="/ai" className="text-white text-xl font-serif font-semibold hover:text-[#F5C75D] transition-colors">
          AI assistant
        </Link>
        <Link href="/videos" className="text-white text-xl font-serif font-semibold hover:text-[#F5C75D] transition-colors">
          Videos
        </Link>
        <Link href="/material" className="text-white text-xl font-serif font-semibold hover:text-[#F5C75D] transition-colors">
          Study Material
        </Link>
      </div>
      {/* Empty div to balance the flex justify-between if needed */}
      <div className="w-10"></div>
    </nav>
  );
};

export default Header;
