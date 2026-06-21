import Navbar from "./components/Navbar"

function App() {
  return (
    <>
      <Navbar />

      <section id="about">
        <h1>Hi, I'm Nandana Hasheed👋</h1>
        <p>
          I'm a Computer Science student learning Web Development and building projects using React.
        </p>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <p>
          HTML | CSS | JavaScript | React | GitHub
        </p>
      </section>

      <section id="resume">
        <h2>About me </h2>
        <p>
          Aspiring Web Developer skilled in React, JavaScript, HTML and CSS.
          I enjoy building projects and learning new technologies.
        </p>
      </section>

      <section id="projects">
        <h2>Projects</h2>

        <div>
          <h3>Tic Tac Toe Game</h3>
          <p>
            Built using React and JavaScript.
          </p>
        </div>

        <div>
          <h3>To-Do List App</h3>
          <p>
            Built using React with features like adding, deleting,
            and managing tasks.
          </p>
        </div>

        <div>
          <h3>React Portfolio</h3>
          <p>
            A personal website showcasing my skills and projects.
          </p>
        </div>

      </section>

      <section id="contact">
  <h2>Contact</h2>

  <p>
    Email: nandanahasheed2028@cs.sjcetpalai.ac.in
  </p>

  <p>
    GitHub:
    <a
      href="https://github.com/NandanaHasheed"
      target="_blank"
    >
      Visit my GitHub
    </a>
  </p>

  <p>
    LinkedIn:
    <a
      href="https://www.linkedin.com/in/nandana-hasheed-486895327/"
      target="_blank"
    >
      Visit my LinkedIn
    </a>
  </p>

</section>

    </>
  )
}

export default App