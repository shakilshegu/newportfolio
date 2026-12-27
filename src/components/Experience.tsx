interface Job {
  title: string;
  company: string;
  companyUrl?: string;
  about?: string;
  location: string;
  dates: string;
  highlights: string[];
}

const jobs: Job[] = [
  {
    title: 'Frontend Developer',
    company: 'Infoskies',
    location: 'United Arab Emirates (Remote)',
    dates: 'Apr 2026 – Present',
    highlights: [
      'Build a legal AI platform, now in development, with React, Next.js and TypeScript',
      'Secure dashboards with JWT and OAuth 2.0 sign-in and role-based access, connected to Python backend APIs',
      'Speed up page loads with route-level code splitting, lazy loading and image optimisation',
      'Run Jest tests on every pull request, and deploy with Docker and GitHub Actions to AWS',
    ],
  },
  {
    title: 'Full Stack Developer',
    company: 'GreenFi',
    companyUrl: 'https://greenfi.ai/',
    about: 'AI-powered ESG due diligence platform',
    location: 'India (Remote, Contract)',
    dates: 'Aug 2025 – Mar 2026',
    highlights: [
      'Reduced API response latency by 30% on slow ESG reports through query optimisation, indexing and caching',
      'Developed REST APIs that combine carbon emissions and supplier data for ESG checks at financial institutions',
      'Built React dashboards that turn emissions and ESG risk data into clear reports',
      'Automated ESG due diligence workflows, cutting down manual review',
    ],
  },
  {
    title: 'Full Stack Developer',
    company: 'Code Facts',
    location: 'Hyderabad, India',
    dates: 'Nov 2024 – Aug 2025',
    highlights: [
      'Migrated a slow WordPress site to server-rendered Next.js, cutting page load from 4.2s to 2.5s on 3G',
      'Halved API response time from 800ms to 400ms by splitting one large Express.js backend into smaller services',
      'Rebuilt the Goobooz e-commerce frontend for 10 retail locations, raising its Lighthouse SEO score from 68 to 92',
      'Added a Redis product cache that removed 60% of repeat database queries',
    ],
  },
  {
    title: 'Full Stack Developer',
    company: 'Influnance',
    about: 'Influencer marketing platform',
    location: 'Hong Kong (Remote)',
    dates: 'Jun 2022 – Sep 2024',
    highlights: [
      'Delivered a bilingual React app, opening the platform to both Chinese and English users',
      'Cut p95 API response time from 1.2s to 600ms with PostgreSQL indexing and lighter Express.js payloads',
      'Built real-time Socket.IO chat between brands and creators, sustaining 1,000+ concurrent connections',
      'Removed repeated UI work with a library of 20+ reusable components and shared Redux state',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="bg-[#191919] pt-25 scroll-mt-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-['Poppins'] text-5xl font-bold text-[#cccccc] mb-6">
            Experience
          </h2>
          <p className="font-['Poppins'] text-3xl font-normal text-[#a7a7a7]">
            Where I've worked and what I solved
          </p>
        </div>

        <ol className="space-y-12">
          {jobs.map((job) => (
            <li key={job.company} className="border-t border-[#42446e] pt-8 font-['Poppins']">
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-1">
                <h3 className="text-2xl font-medium text-[#d9d9d9]">
                  {job.title},{' '}
                  {job.companyUrl ? (
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#00d8ff] hover:underline"
                    >
                      {job.company}
                    </a>
                  ) : (
                    <span className="text-[#00d8ff]">{job.company}</span>
                  )}
                </h3>
                <p className="text-base text-[#a7a7a7] whitespace-nowrap">{job.dates}</p>
              </div>
              <p className="text-base text-[#a7a7a7] mb-4">
                {job.about ? `${job.about}, ${job.location}` : job.location}
              </p>
              <ul className="list-disc pl-5 space-y-2 text-lg font-light text-[#cccccc] leading-7 marker:text-[#00d8ff]">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
