import ReactIcon from './icons/ReactIcon';
import NextJsIcon from './icons/NextJsIcon';
import TypeScriptIcon from './icons/TypeScriptIcon';
import JavaScriptIcon from './icons/JavaScriptIcon';
import ReduxIcon from './icons/ReduxIcon';
import TailwindIcon from './icons/TailwindIcon';
import NodeJsIcon from './icons/NodeJsIcon';
import ExpressJsIcon from './icons/ExpressJsIcon';
import PostgreSqlIcon from './icons/PostgreSqlIcon';
import MySqlIcon from './icons/MySqlIcon';
import MongoDbIcon from './icons/MongoDbIcon';
import RedisIcon from './icons/RedisIcon';
import PrismaIcon from './icons/PrismaIcon';
import StripeIcon from './icons/StripeIcon';
import AwsIcon from './icons/AwsIcon';
import DockerIcon from './icons/DockerIcon';
import GitHubActionsIcon from './icons/GitHubActionsIcon';
import GitIcon from './icons/GitIcon';

const TechStack = () => {
  const technologies = [
    { icon: ReactIcon, name: 'React' },
    { icon: NextJsIcon, name: 'Next.js' },
    { icon: TypeScriptIcon, name: 'TypeScript' },
    { icon: JavaScriptIcon, name: 'JavaScript' },
    { icon: ReduxIcon, name: 'Redux Toolkit' },
    { icon: TailwindIcon, name: 'Tailwind CSS' },
    { icon: NodeJsIcon, name: 'Node.js' },
    { icon: ExpressJsIcon, name: 'Express.js' },
    { icon: PostgreSqlIcon, name: 'PostgreSQL' },
    { icon: MySqlIcon, name: 'MySQL' },
    { icon: MongoDbIcon, name: 'MongoDB' },
    { icon: RedisIcon, name: 'Redis' },
    { icon: PrismaIcon, name: 'Prisma' },
    { icon: StripeIcon, name: 'Stripe' },
    { icon: AwsIcon, name: 'AWS' },
    { icon: DockerIcon, name: 'Docker' },
    { icon: GitHubActionsIcon, name: 'GitHub Actions' },
    { icon: GitIcon, name: 'Git' },
  ];

  return (
    <section id="tech-stack" className="bg-[#191919]">
      <div className="max-w-7xl mx-auto pt-25 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-['Poppins'] text-5xl font-bold text-[#cccccc] mb-6">
            My Tech Stack
          </h2>
          <p className="font-['Poppins'] text-3xl font-normal text-[#a7a7a7]">
            Technologies I've been working with recently
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-12 items-center justify-items-center">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-4 text-[#F05032] hover:scale-110 transition-transform duration-300"
            >
              <div className="flex h-18 w-18 items-center justify-center [&>svg]:shrink-0">
                <tech.icon width={72} height={72} aria-hidden="true" />
              </div>
              <span className="font-['Poppins'] text-base text-[#a7a7a7]">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;