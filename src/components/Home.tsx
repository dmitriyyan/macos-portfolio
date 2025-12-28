import { locations } from "#constants";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import { Draggable } from "gsap/Draggable";

const projects = locations.work.children ?? [];

const Home = () => {
  const { setActiveLocation } = useLocationStore();
  const { openWindow } = useWindowStore();

  useGSAP(() => {
    Draggable.create(".folder");
  }, []);

  const handleOpenProject = (project: (typeof projects)[0]) => {
    setActiveLocation(project);
    openWindow("finder", project);
  };

  return (
    <section id="home">
      <ul>
        {projects.map((project) => (
          <li
            key={project.id}
            onClick={() => handleOpenProject(project)}
            className={clsx(
              "group folder hover:cursor-pointer! active:cursor-grabbing!",
              project.windowPosition,
            )}
          >
            <img src={project.icon} alt={project.name} />
            <p>{project.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Home;
