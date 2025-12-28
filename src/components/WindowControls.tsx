import type { AppId } from "#constants";
import useWindowStore from "#store/window";

const WindowControls = ({ target }: { target: AppId }) => {
  const { closeWindow } = useWindowStore();

  return (
    <div id="window-controls">
      <div
        className="close cursor-pointer"
        onClick={() => closeWindow(target)}
      />
      <div className="minimize" />
      <div className="maximize" />
    </div>
  );
};

export default WindowControls;
