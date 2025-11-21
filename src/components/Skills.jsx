const Skills = () => {
  // TODO: Update these skills with your actual expertise
  const skillCategories = {
    languages: [
      
      'JavaScript',
      'PHP',
      'HTML5',
      'CSS3',
      'Python',
      'TypeScript',
      
    ],
    Frameworks: [
      'Next.js',
      'Express.js',
      'Reaact.js',
      'Laravel',
      
     
    ],
    Databases: [
      'MySQL',
      'MongoDB',
      'Firebase',
    ],
    Tools: [
      'Git',
      
      
      'Vercel',
      'Figma',
      'VS Code',
      'Postman',
      
    ],
  }

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-br from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
            A collection of technologies and tools I work with to build amazing
            applications
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skillCategories).map(([category, skills]) => (
            <div
              key={category}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                {category}
              </h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium hover:bg-primary-200 hover:scale-105 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

