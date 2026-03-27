import "./App.css";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { VisionMission } from "./components/VisionMission";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Gallery } from "./components/Gallery";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div id="top" className="app">
      <Header />
      <main className="app-main">
        <Hero />
        <VisionMission />
        <About />
        <Services />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;
