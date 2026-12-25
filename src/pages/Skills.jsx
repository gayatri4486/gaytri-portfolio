
function Skills() {
  const skills = [
    "HTML", "CSS", "JavaScript", "React.js",
    "C", "C++", "Java", "Python", "MySQL", "Git", "GitHub", "MongoDB", "C #", "R Programming"
  ];

  return (
    <section className="page-section">
      <p className="welcome">WHAT I KNOW</p>
      <h1>My <span>Skills</span></h1>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
