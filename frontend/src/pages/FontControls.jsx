export default function FontControls({ section, data, setData }) {
  const updateStyle = (key, value) => {
    setData({
      ...data,
      fontStyles: {
        ...data.fontStyles,
        [section]: {
          ...data.fontStyles[section],
          [key]: value,
        },
      },
    });
  };

  return (
    <div className="max-w-md mx-auto mt-6 bg-white/10 p-6 rounded-xl backdrop-blur-md">
      <h3 className="text-xl font-bold mb-3">
        Customize {section.toUpperCase()}
      </h3>

      <label className="block mb-1">Font Size</label>
      <input
        type="number"
        className="w-full p-2 bg-black/30 border border-white/20 rounded-lg mb-3"
        onChange={(e) => updateStyle("size", e.target.value + "px")}
      />

      <label className="block mb-1">Text Color</label>
      <input
        type="color"
        className="w-full h-8 rounded-lg"
        onChange={(e) => updateStyle("color", e.target.value)}
      />
    </div>
  );
}
