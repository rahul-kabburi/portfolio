import './Skills.css';

const Skills = () => {
  const skillsList = [
    'Linux', 'Ansible', 'AWS', 'JavaScript (ES6+)', 'React',
    'Node.js', 'Express', 'Python',
    'MongoDB', 'Tailwind',
    'Docker', 'RabbitMQ', 'Git', 'Redis'
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">My Technical Toolbox</h2>
        <div className="skills-container">
          {skillsList.map((skill, index) => (
            <div className="skill-chip" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
