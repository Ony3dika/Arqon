import { CgArrowLongRight } from "react-icons/cg";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0a0a0a] px-6 pt-14 pb-10 text-white lg:px-12 lg:pt-20"
    >
      {/* Top Section */}
      <div className="flex flex-col justify-between gap-12 lg:flex-row">
        <nav className="flex flex-col gap-1">
          {["Home", "Work", "About Us", "Contact"].map((link) => (
            <a
              key={link}
              href="#footer"
              className="footer-link line group relative w-fit text-3xl font-light tracking-tight transition-opacity duration-300 hover:opacity-60 lg:text-5xl"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Right - Contact & Social */}
        <div className="flex flex-col gap-10 text-sm lg:flex-row lg:gap-20">
          {/* Contact */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-medium tracking-widest text-neutral-500 uppercase">
              Contact
            </h3>
            <div className="flex flex-col gap-1 text-neutral-300">
              <a
                href="mailto:hello@arqon.studio"
                className="transition-opacity duration-300 hover:opacity-60"
              >
                hello@arqon.studio
              </a>
              <p>+234 801 234 5678</p>
              <p>Lagos, Nigeria.</p>
            </div>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-medium tracking-widest text-neutral-500 uppercase">
              Our Voice
            </h3>
            <div className="flex flex-col gap-1 text-neutral-300">
              {["Instagram", "LinkedIn", "Behance"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="group flex items-center gap-1 transition-opacity duration-300 hover:opacity-60"
                >
                  {social}
                  <CgArrowLongRight className="size-3 -rotate-45 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Large Brand Name */}
      <div className="relative mt-16 lg:mt-0">
        {/* Gradient Glow Effect */}
        <div className="absolute right-1/4 -bottom-10 h-64 w-96 rounded-full bg-indigo-700/40 blur-[120px]" />
        <div className="absolute right-1/3 -bottom-5 h-48 w-64 rounded-full bg-amber-700/30 blur-[100px]" />

        <div className="flex items-end justify-between">
          <h2 className="major-mono relative text-7xl leading-none font-black tracking-tighter md:text-[10rem] lg:text-[14rem]">
            ARqon<span className="ml-1 align-super text-lg lg:text-3xl">®</span>
          </h2>
          <p className="hidden pb-2 text-right text-xs tracking-wider text-neutral-500 uppercase lg:block">
            2026 © Arqon. All
            <br />
            rights reserved
          </p>
        </div>

        {/* Mobile copyright */}
        <p className="mt-6 text-xs tracking-wider text-neutral-500 uppercase lg:hidden">
          2026 © Arqon. All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
