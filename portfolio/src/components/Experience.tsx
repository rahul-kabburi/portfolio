import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'AI Product and Cloud Engineer',
      company: 'Sankhyana Consultancy Services',
      location: 'Bengaluru, Karnataka, India',
      description: [
        'Creating an AI-driven studio for generating videos and images with advanced automation and customization.',
        'Integrating generative AI models and backend systems to deliver fast, scalable, and high-quality media output.'
      ]
    },
    {
      title: 'MERN Stack Developer',
      company: 'Techcushy Software Solutions',
      location: 'Bengaluru, Karnataka, India',
      description: [
        'Led cloud migration from GridFS to AWS S3, reducing server load and improving system reliability.',
        'Enhanced API performance and security with RTK Query, optimized schemas, and robust RBAC-based authentication.',
        'Architected a real-time options analysis dashboard using Apache ECharts and MobX, adopted by 150+ traders.',
        'Built and optimized scalable backend systems using Node.js, Express, and MongoDB with AWS S3 integration.',
      ]
    },
    {
      title: 'Backend Developer',
      company: 'Freelance',
      location: 'Remote',
      description: [
        'Built a microservices - based agentic AI SRE bot using Go, Kubernetes, and Docker for automated system monitoring and recovery.',
        'Integrated Prometheus metrics, Loki logging, and Slack APIs for real-time alerting and zero-downtime system support.'
      ]
    }
  ];

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <h2 className="section-title">Where I've Worked</h2>
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <div className="experience-item" key={index}>
              <div className="experience-header">
                <h3>{exp.title} <span className="highlight">@ {exp.company}</span></h3>
                <p className="experience-location">{exp.location}</p>
              </div>
              <ul className="experience-details">
                {exp.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
