import ExternalLinkIcon from './icons/ExternalLinkIcon';
import GitHubLinkIcon from './icons/GitHubLinkIcon';

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  techStack: string;
  liveUrl?: string;
  codeUrl?: string;
}

const ProjectCard = ({ image, title, description, techStack, liveUrl, codeUrl }: ProjectCardProps) => {
  return (
    <div className="bg-[#363636] rounded-2xl project-card-shadow hover:scale-105 transition-transform duration-300">
      {/* Project Image */}
      <div className="relative overflow-hidden rounded-t-2xl">
        <img
          src={image}
          alt={title}
          className="w-full h-[260px] object-cover"
        />
      </div>

      {/* Project Content */}
      <div className="p-6">
        <h3 className="font-['Poppins'] text-[28px] font-medium text-[#cccccc] mb-4">
          {title}
        </h3>
        
        <p className="font-['Poppins'] text-lg font-light text-[#cccccc] leading-7 mb-4">
          {description}
        </p>
        
        <p className="font-['Poppins'] text-sm font-light text-[#cccccc] mb-6">
          {techStack}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-6">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white font-['Poppins'] text-base underline hover:text-[#00d8ff] transition-colors duration-200"
            >
              <ExternalLinkIcon width={15} height={15} />
              Live Preview
            </a>
          )}
          
          {codeUrl && (
            <a
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white font-['Poppins'] text-base underline hover:text-[#00d8ff] transition-colors duration-200"
            >
              <GitHubLinkIcon width={20} height={20} />
              View Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;