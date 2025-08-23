import HtmlIcon from './icons/HtmlIcon';
import CssIcon from './icons/CssIcon';
import JavaScriptIcon from './icons/JavaScriptIcon';
import ReactIcon from './icons/ReactIcon';
import GitIcon from './icons/GitIcon';
import SassIcon from './icons/SassIcon';
import BootstrapIcon from './icons/BootstrapIcon';
import VsCodeIcon from './icons/VsCodeIcon';
import NodeJsIcon from './icons/NodeJsIcon';
import ExpressJsIcon from './icons/ExpressJsIcon';
import TailwindIcon from './icons/TailwindIcon';
import MongoDbIcon from './icons/MongoDbIcon';

const TechStack = () => {
  const technologies = [
    { icon: HtmlIcon, name: 'HTML5', width: 120, height: 120 },
    { icon: CssIcon, name: 'CSS3', width: 120, height: 119 },
    { icon: JavaScriptIcon, name: 'JavaScript', width: 120, height: 120 },
    { icon: ReactIcon, name: 'React', width: 113, height: 101 },
    { icon: NodeJsIcon, name: 'Node.js', width: 120, height: 120 },
    { icon: ExpressJsIcon, name: 'Express.js', width: 120, height: 120 },
    { icon: GitIcon, name: 'Git', width: 105, height: 105 },
    { icon: SassIcon, name: 'Sass', width: 102, height: 120 },
    { icon: TailwindIcon, name: 'Tailwind CSS', width: 120, height: 120 },
    { icon: MongoDbIcon, name: 'MongoDB', width: 120, height: 120 },
    { icon: BootstrapIcon, name: 'Bootstrap', width: 88, height: 87 },
    { icon: VsCodeIcon, name: 'VS Code', width: 112, height: 112 },
  ];

  return (
    <section id="tech-stack" className="bg-[#191919]">
      <div className="max-w-7xl mx-auto pt-15 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-['Poppins'] text-5xl font-bold text-[#cccccc] mb-6">
            My Tech Stack
          </h2>
          <p className="font-['Poppins'] text-3xl font-normal text-[#a7a7a7]">
            Technologies I've been working with recently
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center justify-items-center">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="flex items-center justify-center hover:scale-110 transition-transform duration-300"
            >
              <tech.icon width={tech.width} height={tech.height} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;