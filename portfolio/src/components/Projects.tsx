import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Storify',
      description: 'Storify is a versatile storage app where users can store, rename, delete, share, and organize all types of files. With features like sorting and file management, it makes organizing your digital assets easy and efficient.',
      tags: ['React', 'Appwrite', 'Tailwind CSS']
    },

    {
      title: 'E-Commerce Distribution Engine',
      description: 'Developed a responsive grocery web application using React.js and Tailwind CSS featuring dynamic product filtering, cart persistence, authentication, and WhatsApp API integration. Architected and deployed the application on AWS using Amazon S3 and Amazon CloudFront, enabling serverless hosting, HTTPS delivery, CDN-based caching, and client-side routing support.',
      tags: ['Node.js', 'React.js', 'MongoDB', 'JWT', 'Whatsapp API', 'AWS S3', 'AWS CloudFront']
    },
    {
      title: 'DineDash',
      description: 'Engineered a production-ready React application with Redux Toolkit, Firebase Auth, and optimized routing architecture. Integrated Gemini API, Razorpay payments, and Toastify notifications for real-time interaction and enhanced UX.',
      tags: ['React', 'Redux Toolkit', 'Firebase Auth', 'Gemini API', 'Razorpay payments', 'Toastify notifications']
    },
    {
      title: 'SyncStream',
      description: 'SyncStream is a video calling platform enabling seamless virtual meetings with features like screen sharing, chat, and secure video calls.',
      tags: ['Next.js', 'WebRTC', 'Socket.io']
    },
    {
      title: 'Claude Code Clone',
      description: 'An AI-powered CLI coding assistant built with Gemini 2.5 Flash, LangGraph for agent workflows, and MCP for tool integration. Features filesystem operations, GitHub integration, web search, and conversation memory.',
      tags: ['Gemini 2.5', 'LangGraph', 'Python']
    },
    {
      title: 'Scalable Logistics & Infrastructure',
      description: 'Developed a full-stack MERN food delivery platform with dynamic menus, cart management, and order tracking. Built secure backend APIs with JWT authentication, integrated Multer for image uploads, and optimized UI/UX for improved engagement and performance.',
      tags: ['React.js', 'Express.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Multer', 'AWS S3', 'AWS CloudFront', 'AWS EC2']
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Some Things I've Built</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-tech-list">
                  {project.tags.map((tag, i) => (
                    <li key={i}>{tag}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
