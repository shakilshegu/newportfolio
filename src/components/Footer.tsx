import LogoIcon from './icons/LogoIcon';
import GitHubIcon from './icons/GitHubIcon';
import TwitterIcon from './icons/TwitterIcon';
import LinkedInIcon from './icons/LinkedInIcon';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-[#191919] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          {/* Logo */}
          <div className="mb-6 md:mb-0">
            <LogoIcon width={97} height={59} />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col md:flex-row items-center gap-6 mb-6 md:mb-0">
            <a
              href="tel:+911234509876"
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-lg"
            >
              +91 9544681968
            </a>
            <a
              href="mailto:afterwizeai@gmail.com"
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-lg"
            >
              shakilwork777@gmail.com
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/shakilshegu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200"
            >
              <GitHubIcon width={30} height={29} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200"
            >
              <TwitterIcon width={30} height={30} />
            </a>
            <a
              href="https://www.linkedin.com/in/mushakil/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200"
            >
              <LinkedInIcon width={29} height={29} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t-2 border-[#42446e] mb-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center gap-6 mb-6 md:mb-0">
            <button
              onClick={() => scrollToSection('home')}
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-lg"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-lg"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('tech-stack')}
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-lg"
            >
              Technologies
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-lg"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-lg"
            >
              Contact
            </button>
          </nav>

          {/* Attribution */}
          <p className="text-[#a7a7a7] font-['Poppins'] text-lg text-center md:text-right">
            Designed and built by{' '}
            <span className="text-[#00d8ff]">SHAKIL</span>{' '}
            with Love & Coffee
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;