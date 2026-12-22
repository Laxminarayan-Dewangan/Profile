// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;






import "./App.css";


function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">MyPortfolio</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h3>Hello, I'm</h3>
          <h1>Laxminarayan Dewangan</h1>
          <h2>Full Stack Developer</h2>
          <p>
            I build modern, responsive and user-friendly
            web applications using technologies.
          </p>
          <a href="#contact" className="btn">Contact Me</a>
          <a
            href="https://github.com/Laxminarayan-Dewangan"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            GitHub
          </a>
        </div>
        {/* <div className="hero-image">
          <img src="D:\profile\profile\src\assets\profile.jpeg" alt="My Profile" />
        </div> */}
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
         I am a passionate  Software Developer with a strong interest in web development and modern technologies. I have knowledge of Mern Stack and Flutter Development.

I enjoy developing responsive, user-friendly,  efficient web applications. I have worked on  multiple projects, which has helped me improve my programming, problem-solving, and development skills.

I am always eager to learn new technologies, explore innovative ideas, and improve my technical knowledge. My goal is to become a skilled Software Developer and contribute to building impactful software solutions.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section dark">
        <h2>My Skills</h2>
        <div className="skills">
          {["C++","Java","Python","Flutter" ,"HTML", "CSS", "JavaScript", "React.js",
            "Node.js", "Express.js", "MongoDB","Boostrap ","Git & GitHub","PostmanAPI","Firebase"]
            .map((skill) => (
              <div className="skill" key={skill}>{skill}</div>
            ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>My Projects</h2>
        <div className="projects">
          <div className="project-card">
            <h3>Image Search</h3>
            <p>
              A web-based Searching platform developed
              using React.js, Node.js and MongoDB.
            </p>
            <a href="https://github.com/Laxminarayan-Dewangan"
              target="_blank" rel="noreferrer">
              View Project
            </a>
          </div>

          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>
              A responsive personal portfolio website
              built using React.js.
            </p>
            <a href="https://github.com/Laxminarayan-Dewangan"
              target="_blank" rel="noreferrer">
              View Project
            </a>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="section dark">
        <h2>Education</h2>
        <div className="education">
          <h3>Bachelor of Technology (B.Tech)</h3>
          
          <p>Computer Science and Engineering</p>
          <p>Chhattisgarh Swami Vivekanand Technical University, Bhilai</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <div className="contact">
          <p>Email: laxminarayandewangan07@gmail.com</p>
          <p>
            GitHub:
            <a href="https://github.com/Laxminarayan-Dewangan">
              Laxminarayan-Dewangan
            </a>
          </p>
          <p>
            LinkedIn:
            <a href="https://www.linkedin.com/in/laxminarayan-dewangan-51b796302">
              My LinkedIn
            </a>
          </p>
        </div>
      </section>

      <footer>
        <p>  | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;





// import "./App.css";

// import profile from "./assets/profile.jpeg"

// function App() {
//   return (
//     <div>
//       {/* Navbar */}
//       <nav className="navbar">
//         <h2 className="logo">MyPortfolio</h2>
//         <ul>
//           <li><a href="#home">Home</a></li>
//           <li><a href="#about">About</a></li>
//           <li><a href="#skills">Skills</a></li>
//           <li><a href="#projects">Projects</a></li>
//           <li><a href="#contact">Contact</a></li>
//         </ul>
//       </nav>

//       {/* Home */}
//       <section id="home" className="hero">
//         <div className="hero-content">
//           <h3>Hello, I'm</h3>
//           <h1>Laxminarayan Dewangan</h1>
//           <h2>Full Stack Developer</h2>
//           <p>
//             I build modern, responsive and user-friendly
//             web applications using technologies.
//           </p>
//           <a href="#contact" className="btn">Contact Me</a>
//           <a
//             href="https://github.com/Laxminarayan-Dewangan"
//             target="_blank"
//             rel="noreferrer"
//             className="btn secondary"
//           >
//             GitHub
//           </a>
//         </div>
//         <div className="hero-image">
//           <img src="./assets/profile.jpeg" alt="My Profile" />
//         </div>
//       </section>

//       {/* About */}
//       <section id="about" className="section">
//         <h2>About Me</h2>
//         <p>
//          I am a passionate  Software Developer with a strong interest in web development and modern technologies. I have knowledge of Mern Stack and Flutter Development.

// I enjoy developing responsive, user-friendly,  efficient web applications. I have worked on  multiple projects, which has helped me improve my programming, problem-solving, and development skills.

// I am always eager to learn new technologies, explore innovative ideas, and improve my technical knowledge. My goal is to become a skilled Software Developer and contribute to building impactful software solutions.
//         </p>
//       </section>

//       {/* Skills */}
//       <section id="skills" className="section dark">
//         <h2>My Skills</h2>
//         <div className="skills">
//           {["C++","Java","Python","Flutter" ,"HTML", "CSS", "JavaScript", "React.js",
//             "Node.js", "Express.js", "MongoDB","Boostrap ","Git & GitHub","PostmanAPI","Firebase"]
//             .map((skill) => (
//               <div className="skill" key={skill}>{skill}</div>
//             ))}
//         </div>
//       </section>

//       {/* Projects */}
//       <section id="projects" className="section">
//         <h2>My Projects</h2>
//         <div className="projects">
//           <div className="project-card">
//             <h3>Image Search</h3>
//             <p>
//               A web-based Searching platform developed
//               using React.js, Node.js and MongoDB.
//             </p>
//             <a href="https://github.com/Laxminarayan-Dewangan"
//               target="_blank" rel="noreferrer">
//               View Project
//             </a>
//           </div>

//           <div className="project-card">
//             <h3>Portfolio Website</h3>
//             <p>
//               A responsive personal portfolio website
//               built using React.js.
//             </p>
//             <a href="https://github.com/Laxminarayan-Dewangan"
//               target="_blank" rel="noreferrer">
//               View Project
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* Education */}
//       <section className="section dark">
//         <h2>Education</h2>
//         <div className="education">
//           <h3>Bachelor of Technology (B.Tech)</h3>
          
//           <p>Computer Science and Engineering</p>
//           <p>Chhattisgarh Swami Vivekanand Technical University, Bhilai</p>
//         </div>
//       </section>

//       {/* Contact */}
//       <section id="contact" className="section">
//         <h2>Contact Me</h2>
//         <div className="contact">
//           <p>Email: laxminarayandewangan07@gmail.com</p>
//           <p>
//             GitHub:
//             <a href="https://github.com/Laxminarayan-Dewangan">
//               Laxminarayan-Dewangan
//             </a>
//           </p>
//           <p>
//             LinkedIn:
//             <a href="https://www.linkedin.com/in/laxminarayan-dewangan-51b796302">
//               My LinkedIn
//             </a>
//           </p>
//         </div>
//       </section>

//       <footer>
//         <p>  | All Rights Reserved</p>
//       </footer>
//     </div>
//   );
// }

// export default App;