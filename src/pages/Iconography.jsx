// Iconography.jsx
import React, { useMemo, useState } from "react";
import * as LucideIcons from "lucide-react";
import { Copy, Download } from "lucide-react";

export default function BrandFoundation() {
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState("");

  // Filter only valid icon components
  const icons = useMemo(() => {
    return Object.entries(LucideIcons)
      .filter(([name]) => {
        return (
          name !== "default" &&
          name.toLowerCase().includes(search.toLowerCase())
        );
      })
      .slice(0, 200);
  }, [search]);

  // Copy import + usage code
  const handleCopy = async (name) => {
    const code = `import { ${name} } from "lucide-react";

<${name} size={24} />`;

    await navigator.clipboard.writeText(code);

    setCopied(name);

    setTimeout(() => {
      setCopied("");
    }, 1500);
  };

  // Download SVG
  const handleDownload = (name) => {
    const svgElement = document.querySelector(`#icon-${name} svg`);

    if (!svgElement) return;

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);

    const blob = new Blob([svgString], {
      type: "image/svg+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${name}.svg`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-10 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2 text-pallet-gray-100">
          Icons
        </h1>

        <p className="text-pallet-gray-600 max-w-2xl">
          Browse and search the Lucide icon library used across the application
          to maintain visual consistency and usability.
        </p>
      </div>

      <hr className="border-pallet-gray-20" />

      {/* Search Box */}
      <div className="w-full">
        <input
          type="text"
          placeholder="Search icons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-12 px-4 rounded-sm bg-white border border-pallet-gray-20 outline-none focus:border-blue-500"
        />
      </div>

      {/* Icons Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {icons.map(([name, Icon]) => (
          <div
            key={name}
            id={`icon-${name}`}
            className="group relative border border-pallet-gray-20 rounded-sm p-5 bg-white flex flex-col items-center justify-top gap-3 hover:shadow-sm transition min-h-35"
          >
            {/* Hover Actions */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
              {/* Copy */}
              <button
                onClick={() => handleCopy(name)}
                className="w-8 h-8 rounded-sm border border-0 bg-white flex items-center justify-center hover:bg-pallet-gray-10 transition"
                title="Copy code"
              >
                <Copy size={16} />
              </button>

              {/* Download */}
              <button
                onClick={() => handleDownload(name)}
                className="w-8 h-8 rounded-sm border border-0 bg-white flex items-center justify-center hover:bg-pallet-gray-10 transition"
                title="Download SVG"
              >
                <Download size={16} />
              </button>
            </div>

            {/* Name */}
            <p className="text-xs text-center text-pallet-gray-700 break-all">
              {copied === name ? "Copied!" : name}
            </p>

            {/* Icon */}
            <Icon size={36} strokeWidth={1.8} />
          </div>
        ))}
      </div>
    </div>
  );
}
