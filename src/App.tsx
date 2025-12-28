import { Draggable } from "gsap/Draggable";
import gsap from "gsap";

import Navbar from "#components/Navbar";
import Welcome from "#components/Welcome";
import Dock from "#components/Dock";
import Terminal from "#windows/Terminal";
import Safari from "#windows/Safari";
import Resume from "#windows/Resume";
import Finder from "#windows/Finder";
import TextFile from "#windows/TextFile";
import ImageFile from "#windows/ImageFile";
import Contact from "#windows/Contact";
import Photos from "#windows/Photos";
import Home from "#components/Home";

gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />
      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <TextFile />
      <ImageFile />
      <Contact />
      <Photos />
      <Home />
    </main>
  );
};

export default App;
