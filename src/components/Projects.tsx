import ProjectCard from './ProjectCard';

const Projects = () => {
  const projects = [
    {
      image: '/images/profile1.png',
      title: 'Mind 360',
      description: 'Mental wellness platform with secure real-time chat between patients and therapists, handling 500+ sessions monthly.',
      techStack: 'Tech stack: React, Node.js, Express.js, MongoDB, Tailwind CSS',
      liveUrl: 'https://mindtalks.in/',
    },
    {
      image: '/images/project2.png',
      title: 'SKL-Studio',
      description: 'Studio booking platform with role-based access, Stripe payments, automated confirmation emails and filters across 50+ listings.',
      techStack: 'Tech stack: React, Next.js, Node.js, Express.js, MongoDB, AWS S3, Tailwind CSS',
      liveUrl: 'https://web-front-skl-studio.vercel.app/',
      codeUrl: 'https://github.com/shakilshegu/skl-studio-frontend',
    },
    {
      image: '/images/project5.png',
      title: 'RntOut',
      description: 'One booking system for rental stock across 5 locations, with KYC identity checks. I also worked on its delivery management app.',
      techStack: 'Tech stack: Next.js, Express.js, MongoDB, Redis',
      liveUrl: 'https://rntout.com/',
    },
    {
      image: '/images/project3.png',
      title: 'Dreamzz Travels',
      description: 'Travel website for browsing hotels, cars and experiences around the world.',
      techStack: 'Tech stack: React, Node.js, Express.js, Sass',
      liveUrl: 'https://dreamz-travels.vercel.app/',
      codeUrl: 'https://github.com/shakilshegu/website',
    },
    {
      image: '/images/project4.png',
      title: 'Dream Adventures',
      description: 'Tour package website where visitors compare trips by destination, length and price.',
      techStack: 'Tech stack: React, Tailwind CSS, Sass',
      liveUrl: 'https://dream-adventures-web.vercel.app/',
      codeUrl: 'https://github.com/shakilshegu/Dream-Adventures-web-',
    },
  ];

  return (
    <section id="projects" className="py-25 bg-[#191919]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-['Poppins'] text-5xl font-bold text-[#cccccc] mb-6">
            Projects
          </h2>
          <p className="font-['Poppins'] text-3xl font-normal text-[#a7a7a7]">
            Things I've built so far
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              image={project.image}
              title={project.title}
              description={project.description}
              techStack={project.techStack}
              liveUrl={project.liveUrl}
              codeUrl={project.codeUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;