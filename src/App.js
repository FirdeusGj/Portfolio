import "./App.css";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Mainbody from "./components/MainBody/Mainbody";
import Nav from "./components/Nav/Nav";
import Projects from "./components/Projects/Projects";
import Templates from "./components/Templates/Templates";

function App() {
  return (
    <>
      <Nav />
      <main>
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
