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

            <h2 className="font-['Poppins'] text-xl text-[#a7a7a7] mb-8 leading-relaxed">
              MERN Stack Developer | <span className="text-[#00d8ff]">3+</span> Years Building Scalable Web Apps with{" "}
              <span className="text-[#00d8ff]">React</span>,{" "}
              <span className="text-[#00d8ff]">Next.js</span>,{" "}
              <span className="text-[#00d8ff]">Node.js</span> &{" "}
              <span className="text-[#00d8ff]">MongoDB</span> | Helping
              Businesses Launch Fast, High-Performance Digital Products
            </h2>

            <p className="font-['Poppins'] text-lg text-[#a7a7a7] mb-10 leading-relaxed">
              I specialize in delivering responsive, high-performance web
              applications tailored to business needs. From startups to
              enterprises, I help bring ideas to life through clean code and
              scalable solutions.
            </p>

            <div className="mb-10 flex items-center gap-12">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#00d8ff]">3+</div>
                <div className="text-sm text-[#a7a7a7]">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right Profile Image */}
          <div className="flex-shrink-0">
            <div className="gradient-border">
              <div className="gradient-border-inner rounded-full overflow-hidden w-[350px] h-[350px]">
                <img
                  src="/images/Profile.jpg"
                  alt="Pavan MG - Web Developer"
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
