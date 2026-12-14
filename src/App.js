import { useEffect } from "react";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Mainbody from "./components/MainBody/Mainbody";
import Nav from "./components/Nav/Nav";
import Projects from "./components/Projects/Projects";
import Templates from "./components/Templates/Templates";
import { startMotion } from "./motion";

function App() {
  useEffect(() => startMotion(), []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Mainbody />
        <About />
        <Projects />
        <Templates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
