import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-light dark:bg-surface-dark border-t border-[#e9ebf2] dark:border-gray-800 py-8 mt-10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-primary dark:text-white mb-1">
            <span className="material-symbols-outlined">school</span>
            <span className="font-bold">babel@um</span>
          </div>
          <p className="text-xs text-text-sub dark:text-gray-500">© 2025 University Repository. All rights reserved.</p>
        </div>
        <div className="flex gap-6 text-sm text-text-sub dark:text-gray-400">
          <a className="hover:text-primary dark:hover:text-white transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-primary dark:hover:text-white transition-colors" href="#">Terms of Service</a>
          <a className="hover:text-primary dark:hover:text-white transition-colors" href="#">Support</a>
        </div>
        <div className="flex gap-4">
          <a className="size-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-sub hover:bg-primary hover:text-white transition-all" href="#">
            <span className="text-xs font-bold">in</span>
          </a>
          <a className="size-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-sub hover:bg-primary hover:text-white transition-all" href="#">
            <span className="text-xs font-bold">tw</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;