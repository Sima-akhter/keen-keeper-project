/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';

const Footer = () => {
  // Brand color for the icons: 244939
  const iconBaseUrl = 'https://img.icons8.com/ios-filled/50/244939';

  return (
    <footer className="w-full bg-[#244939] text-white pt-20 pb-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Brand Logo */}
        <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">KeenKeeper</h2>

        {/* Tagline */}
        <p className="text-zinc-300 text-sm md:text-base max-w-xl text-center leading-relaxed mb-10 opacity-90">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships
          that matter most.
        </p>

        {/* Social Links Section */}
        <div className="flex flex-col items-center gap-4 mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-200">
            Social Links
          </span>
          <div className="flex items-center gap-4">
            {/* Instagram */}
            <Link
              href="#"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-zinc-200 transition-colors"
            >
              <img src={`${iconBaseUrl}/instagram-new.png`} alt="Instagram" className="w-5 h-5" />
            </Link>

            {/* Facebook */}
            <Link
              href="#"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-zinc-200 transition-colors"
            >
              <img src={`${iconBaseUrl}/facebook-new.png`} alt="Facebook" className="w-5 h-5" />
            </Link>

            {/* X (Twitter) */}
            <Link
              href="#"
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-zinc-200 transition-colors"
            >
              <span className="font-extrabold text-black">X</span>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="w-full pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[13px] text-zinc-400">
          <p>© {new Date().getFullYear()} KeenKeeper. All rights reserved.</p>

          <div className="flex items-center gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
