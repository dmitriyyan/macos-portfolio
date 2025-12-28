import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";
import { dockApps, type AppId } from "#constants";
import useWindowStore from "#store/window";

const Dock = () => {
  const dockRef = useRef<HTMLDivElement>(null);
  const { openWindow, closeWindow, windows } = useWindowStore();

  const toggleApp = (app: { id: AppId; canOpen: boolean }) => {
    if (!app.canOpen) return;
    const window = windows[app.id];
    if (window.isOpen) closeWindow(app.id);
    else openWindow(app.id, null);
  };

  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock) return;

    const icons = dock.querySelectorAll(".dock-icon");

    const animateIcons = (mouseX: number) => {
      const { left } = dock.getBoundingClientRect();

      icons.forEach((icon) => {
        const { left: iconLeft, width } = icon.getBoundingClientRect();
        const center = iconLeft - left + width / 2;
        const distance = Math.abs(mouseX - center);
        const intensity = Math.exp(-(distance ** 2.5) / 20000);
        gsap.to(icon, {
          scale: 1 + 0.25 * intensity,
          y: -15 * intensity,
          duration: 0.2,
          ease: "power2.out",
        });
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { left } = dock.getBoundingClientRect();
      animateIcons(e.clientX - left);
    };

    const resetIcons = () => {
      icons.forEach((icon) => {
        gsap.to(icon, {
          scale: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        });
      });
    };

    dock.addEventListener("mousemove", handleMouseMove);
    dock.addEventListener("mouseleave", resetIcons);

    return () => {
      dock.removeEventListener("mousemove", handleMouseMove);
      dock.removeEventListener("mouseleave", resetIcons);
    };
  }, []);

  return (
    <section id="dock">
      <div ref={dockRef} className="dock-container">
        {dockApps.map(({ canOpen, icon, id, name }) => (
          <div key={id} className="relative flex justify-center">
            <button
              type="button"
              className="dock-icon relative before:content-[attr(data-tooltip)] before:invisible hover:before:visible before:absolute before:bottom-full before:left-1/2 before:-translate-x-1/2 before:mb-2 before:px-3 before:py-1.5 before:rounded-full before:bg-black/60 before:backdrop-blur-xl before:text-white before:text-sm before:whitespace-nowrap before:transition-opacity before:duration-200"
              data-tooltip={name}
              aria-label={name}
              disabled={!canOpen}
              onClick={() => toggleApp({ id, canOpen })}
            >
              <img
                src={`/images/${icon}`}
                alt={name}
                loading="lazy"
                className={canOpen ? "" : "opacity-60"}
              />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Dock;
