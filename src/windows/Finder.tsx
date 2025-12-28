import WindowControls from "#components/WindowControls";
import { locations, type Location } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import clsx from "clsx";
import { Search } from "lucide-react";

const Finder = () => {
  const { activeLocation, setActiveLocation } = useLocationStore();
  const { openWindow } = useWindowStore();

  const renderList = (items: Location[]) =>
    items.map((item) => (
      <li
        key={item.id}
        onClick={() => setActiveLocation(item)}
        className={clsx(
          "cursor-pointer",
          item.id === activeLocation.id ? "active" : "not-active",
        )}
      >
        <img src={item.icon} className="w-4" alt={item.name} />
        <p className="text-sm font-medium truncate">{item.name}</p>
      </li>
    ));

  const openItem = (item: Location) => {
    if (item.kind === "folder") {
      return setActiveLocation(item);
    }

    switch (item.fileType) {
      case "pdf":
        openWindow("resume");
        break;
      case "fig":
      case "url":
        if (item.href) return window.open(item.href, "_blank");
        break;
      case "img":
        openWindow("imgfile", item);
        break;
      case "txt":
        openWindow("txtfile", item);
        break;
    }
  };

  return (
    <>
      <div id="window-header">
        <WindowControls target="finder" />
        <Search className="icon" />
      </div>

      <div className="bg-white flex h-full">
        <div className="sidebar">
          <div>
            <h3>Favorites</h3>
            <ul>{renderList(Object.values(locations))}</ul>
          </div>
          <div>
            <h3>My Project</h3>
            <ul>{renderList(locations.work.children ?? [])}</ul>
          </div>
        </div>

        <ul className="content">
          {activeLocation.children?.map((item) => (
            <li
              key={item.id}
              className={clsx(item.position, "cursor-pointer")}
              onClick={() => openItem(item)}
            >
              <img src={item.icon} alt={item.name} />
              <p>{item.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const FinderWindow = WindowWrapper(Finder, "finder");

export default FinderWindow;
