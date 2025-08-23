import LogoIcon from './icons/LogoIcon';
import GitHubIcon from './icons/GitHubIcon';
import TwitterIcon from './icons/TwitterIcon';
import LinkedInIcon from './icons/LinkedInIcon';

const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#191919] border-b border-[#42446e]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <LogoIcon width={97} height={59} />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-xl font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-xl font-medium"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('tech-stack')}
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-xl font-medium"
            >
              Tech Stack
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-xl font-medium"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-[#a7a7a7] hover:text-white transition-colors duration-200 font-['DM_Sans'] text-xl font-medium"
            >
              Contact
            </button>
          </nav>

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
      </div>
    </header>
  );
};

export default Header;