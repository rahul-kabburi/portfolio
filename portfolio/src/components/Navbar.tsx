import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          {/* <a href="#">KS.</a> */}
        </div>
        <ul className="nav-links">
          <li><a href="#about-me">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
        </ul>
        <div className="nav-connect">
          <a href="mailto:rahul.rkabburi@gmail.com" target="_blank" rel="noopener noreferrer" className="btn-primary">Connect</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
