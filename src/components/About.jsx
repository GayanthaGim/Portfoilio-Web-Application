
const About = () => {
  return (
    <section
      id="about"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center md:justify-start">
            <div className="relative">
              <img 
                src="/profileImage.jpg" 
                alt="Gayantha Gimhana" 
                className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-2xl border-4 border-white"
              />
              {/* Decorative circle */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-200 rounded-full -z-10"></div>
            </div>
          </div>

          {/* Bio Content */}
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              {/* TODO: Replace with your actual bio */}
              I'm a passionate full-stack developer with a love for creating
              beautiful, functional, and user-friendly web applications. With
              expertise in modern JavaScript frameworks and a keen eye for
              design, I bring ideas to life through clean code and intuitive
              interfaces.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              My journey in web development started with a curiosity about how
              websites work, and it has evolved into a career focused on
              building scalable applications that solve real-world problems. I
              enjoy working with React, Node.js, and exploring new technologies
              that push the boundaries of what's possible on the web.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              When I'm not coding, you can find me contributing to open-source
              projects, writing technical articles, or exploring the latest
              trends in web development. I believe in continuous learning and
              staying up-to-date with industry best practices.
            </p>

            {/* Key Strengths */}
            <div className="pt-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Key Strengths
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">Problem Solving</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">Team Collaboration</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">Clean Code</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">UI/UX Focus</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

