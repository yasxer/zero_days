const Footer = () => {
  return (
    <footer className="bg-[#111111] border-t border-gray-800 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Zerodays. All rights reserved.
        </div>
        <div className="mt-4 md:mt-0">
          <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">
            www.zerodays.example.com
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
