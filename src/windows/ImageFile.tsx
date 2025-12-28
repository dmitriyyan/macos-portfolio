import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";

const ImageFile = () => {
  const { windows } = useWindowStore();
  const file = windows.imgfile.data;

  if (!file) return null;

  return (
    <>
      <div id="window-header">
        <WindowControls target="imgfile" />
        <p className="font-bold text-sm text-center w-full">{file.name}</p>
      </div>
      <div className="p-2 max-h-[70vh]">
        <img
          src={file.imageUrl}
          alt={file.name}
          className="w-full h-fit object-contain object-center"
        />
      </div>
    </>
  );
};

const ImageFileWindow = WindowWrapper(ImageFile, "imgfile");

export default ImageFileWindow;
