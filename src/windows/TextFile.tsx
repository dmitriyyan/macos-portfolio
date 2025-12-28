import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";

const TextFile = () => {
  const { windows } = useWindowStore();
  const file = windows.txtfile.data;

  if (!file) return null;

  return (
    <>
      <div id="window-header">
        <WindowControls target="txtfile" />
        <h2 className="font-bold text-sm text-center w-full">{file.name}</h2>
      </div>
      <div className="textfile p-6 space-y-4 max-h-[70vh] overflow-y-auto">
        {file.image && (
          <img
            src={file.image}
            alt={file.name}
            className="w-full h-48 object-cover object-top rounded-lg"
          />
        )}
        {file.subtitle && (
          <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-3">
            {file.subtitle}
          </h3>
        )}
        <div className="space-y-3 text-sm leading-relaxed">
          {file.description?.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </>
  );
};

const TextFileWindow = WindowWrapper(TextFile, "txtfile");

export default TextFileWindow;
