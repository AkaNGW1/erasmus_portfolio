import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {

  const skills = ["HTML", "CSS", "JavaScript", "React", "NodeJS"]; 

  const projects = [     
    {
      title: "Portfolio",       
      description: "Personal Portfolio Website",       
      image: "src/assets/movies1.png",
    },     
    
    {
      title: "My Movies",
      description: "Search Movies Website",       
      image: "src/assets/movies2.png",    
    }, 

    {
      title: "Shop Website",       
      description: "Shopping Website",       
      image: "src/assets/shopping.jpg",  
    },   

    
  ]; 

  return (
    <>
      <Navbar />
      <Hero />
      <About name="Wojtek Garbarz" age="17" city= "Frampol" uni="None"/>
      <Skills list={skills}/>
      <Projects projects={projects}/>
      <Contact />
      <Footer />
    </>
  );
}

export default App;