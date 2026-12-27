const Hero = () => {
  return (
    <section id="home" className="w-full theme-transition pt-[150px]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Text Content */}
          <div className="flex-1 max-w-xl">
            <h1 className="font-['Poppins'] text-[48px] font-bold leading-[60px] tracking-[-1px] text-[#d9d9d9] mb-4">
              Hi 👋,
              <br />
              <span className="text-[#00d8ff]">MUHAMMED SHAKIL</span>
            </h1>

            <h2 className="font-['Poppins'] text-2xl font-medium text-[#d9d9d9] mb-6">
              Full Stack Developer
            </h2>

            <p className="font-['Poppins'] text-lg text-[#a7a7a7] mb-6 leading-relaxed">
              Around <span className="text-[#00d8ff]">5 years</span> building
              and maintaining production e-commerce, fintech and health
              platforms with <span className="text-[#00d8ff]">React</span>,{" "}
              <span className="text-[#00d8ff]">Next.js</span>,{" "}
              <span className="text-[#00d8ff]">Node.js</span>,{" "}
              <span className="text-[#00d8ff]">TypeScript</span> and{" "}
              <span className="text-[#00d8ff]">PostgreSQL</span>.
            </p>

            <p className="font-['Poppins'] text-lg text-[#a7a7a7] mb-10 leading-relaxed">
              I speed up slow applications and deliver dashboards, payments and
              secure sign-in. I have worked remotely with teams in the UAE and
              Hong Kong.
            </p>
          </div>

          {/* Right Profile Image */}
          <div className="flex-shrink-0">
            <div className="gradient-border">
              <div className="gradient-border-inner rounded-full overflow-hidden w-[350px] h-[350px]">
                <img
                  src="/images/Profile.jpg"
                  alt="Muhammed Shakil"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
