import ProjectCard from './ProjectCard';

const Projects = () => {
  const projects = [
    {
      image: '/images/profile1.png',
      title: 'Mind 360',
      description: 'Welcome to Mind 360, your platform for mental wellness and professional support. In today’s fast-paced world, mental health is crucial. Our app connects clients with dedicated psychologists for personalized support. Mind 360 features licensed therapists, counselors, mindfulness coaches, and life coaches.',
      techStack: 'Tech stack : React, Node.js, Express, MongoDB, TailwindCSS',
      liveUrl: 'https://mindtalks.in/',
      codeUrl: 'https://github.com',
    },
    {
      image: '/images/project2.png',
      title: 'SKL Photography',
      description: 'Find the perfect studio space for your next creative project, photoshoot, or recording session with our premium booking platform.Discover our curated selection of premium studio packages designed for every creative need',
      techStack: 'Tech stack : HTML , JavaScript, SASS, Next.js, TailwindCSS, Node.js, Express, S3, MongoDB ',
      liveUrl: 'https://web-front-skl-studio.vercel.app/',
      codeUrl: 'https://github.com/shakilshegu/skl-studio-frontend',
    },
    {
      image: '/images/project3.png',
      title: 'DREMAZZ Traval',
      description: 'Hotel, car & experiences Discover amazing places and experiences around the world with our curated collection of hotels, cars, and unique adventures.',
      techStack: 'Tech stack : HTML , JavaScript, SASS, React, Node.js , Express.js',
      liveUrl: 'https://website-eta-eight-78.vercel.app/',
      codeUrl: 'https://github.com/shakilshegu/website',
    },
    {
      image: '/images/project4.png',
      title: 'Dream-Adventures',
      description: 'Discover Your Next Adventure Explore breathtaking destinations around the world with our curated travel experiences',
      techStack: 'Tech stack : HTML , JavaScript, SASS, React,TailwindCSS',
      liveUrl: 'https://dream-adventures-web.vercel.app/',
      codeUrl: 'https://github.com/shakilshegu/Dream-Adventures-web-',
    },
    {
      image: '/images/project5.png',
      title: 'RntOut',
      description: 'Your one-stop destination for renting high-quality products with ease and affordability! Whether you need furniture, laptops, gym gear, household essentials, vehicles, or party supplies — we’ve got you covered.',
      techStack: 'Tech stack : HTML , JavaScript, SASS, React, Node.js , Express.js and Mongoose',
      liveUrl: 'https://rntout.com/',
      codeUrl: 'https://github.com',
    },
    {
      image: '/images/project6.jpg',
      title: 'Project Tile goes here',
      description: 'This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content',
      techStack: 'Tech stack : HTML , JavaScript, SASS, React',
      liveUrl: 'https://example.com',
      codeUrl: 'https://github.com',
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