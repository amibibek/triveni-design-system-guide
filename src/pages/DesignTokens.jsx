// DesignTokens.jsx
import React, { useState, useEffect, useRef } from "react";

function ColorPalette() {
  const blueFamily = [
    "bg-pallet-blue-100",
    "bg-pallet-blue-90",
    "bg-pallet-blue-80",
    "bg-pallet-blue-70",
    "bg-pallet-blue-60",
    "bg-pallet-blue-50",
    "bg-pallet-blue-40",
    "bg-pallet-blue-30",
    "bg-pallet-blue-20",
    "bg-pallet-blue-10",
  ];

  const grayFamily = [
    "bg-pallet-gray-100",
    "bg-pallet-gray-90",
    "bg-pallet-gray-80",
    "bg-pallet-gray-70",
    "bg-pallet-gray-60",
    "bg-pallet-gray-50",
    "bg-pallet-gray-40",
    "bg-pallet-gray-30",
    "bg-pallet-gray-20",
    "bg-pallet-gray-10",
  ];

  const supportColors = [
    "bg-pallet-red",
    "bg-pallet-orange",
    "bg-pallet-yellow",
    "bg-pallet-green",
  ];

  return (
    <div className="border-pallet-gray-20">
      {/* Header Section */}
      <h2 className="text-3xl font-light tracking-tight mb-4 text-pallet-gray-100">
        Color Palette
      </h2>

      <div className="space-y-4 max-w-3xl text-sm leading-relaxed text-pallet-gray-700 mb-8">
        <p>
          Triveni IT’s color palette is designed specifically for modern B2B
          enterprise applications. The palette combines professional blue tones
          with balanced neutral grays to create a clean, trustworthy, and
          scalable user experience across dashboards, workflows, and business
          platforms.
        </p>
        <p>
          The primary blue palette represents reliability, technology, and
          action-driven interactions, while the neutral gray palette helps
          organize complex information into clear visual sections with better
          readability and focus.
        </p>
      </div>

      {/* Main Palettes (Blue & Gray Rows) */}
      <div className="space-y-0.5 mb-8">
        <div className="grid grid-cols-10 h-24 w-full overflow-hidden">
          {blueFamily.map((bgClass, index) => (
            <div key={`blue-${index}`} className={`${bgClass} `} />
          ))}
        </div>
        <div className="grid grid-cols-10 h-24 w-full overflow-hidden">
          {grayFamily.map((bgClass, index) => (
            <div key={`gray-${index}`} className={`${bgClass} `} />
          ))}
        </div>
      </div>

      {/* Semantic / Support Row */}
      <div className="flex h-16 w-full max-w-md overflow-hidden">
        {supportColors.map((bgClass, index) => (
          <div key={`support-${index}`} className={`${bgClass} flex-1 `} />
        ))}
      </div>
    </div>
  );
}

// ─── INTERACTIVE TEXT TOKEN TABLE COMPONENT ─────────────────────────────────
function TextTokenTable() {
  // Track which row index has an active dropdown menu open
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownRef = useRef(null);

  const tokenData = [
    {
      name: "$text-primary",
      roles: [
        "Primary text;",
        "Body copy;",
        "Headers;",
        "Hover text color for $text-secondary",
      ],
      colorName: "Gray 100",
      hex: "#161616",
      bgClass: "bg-pallet-gray-100",
    },
    {
      name: "$text-secondary",
      roles: ["Secondary text;", "Input labels"],
      colorName: "Gray 70",
      hex: "#525252",
      bgClass: "bg-pallet-gray-70",
    },
  ];

  // Close the context menu if the user clicks anywhere outside of it
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // System copy action
  const handleCopy = (textToCopy) => {
    navigator.clipboard.writeText(textToCopy);
    setActiveDropdown(null); // Auto-hide menu on complete
  };

  return (
    <div className="pt-6 border-t border-pallet-gray-20">
      <h2 className="text-3xl font-light tracking-tight mb-6 text-pallet-gray-100">
        Text Tokens
      </h2>

      {/* Note: Changed overflow-x-auto to overflow-visible so the dropdown popover doesn't get cut off */}
      <div className="bg-white w-full border-t border-pallet-gray-20 overflow-visible">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-pallet-gray-20">
              <th className="py-4 px-4 text-sm font-bold tracking-wider text-pallet-gray-100 w-1/3">
                Token
              </th>
              <th className="py-4 px-4 text-sm font-bold tracking-wider text-pallet-gray-100 w-1/3">
                Role
              </th>
              <th className="py-4 px-4 text-sm font-bold tracking-wider text-pallet-gray-100 w-1/3">
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            {tokenData.map((token, index) => (
              <tr
                key={index}
                className="border-b border-pallet-gray-20 hover:bg-black/[0.02] transition-colors"
              >
                <td className="py-6 px-4 align-top border-r border-pallet-gray-20">
                  <span className="inline-block font-mono text-xs bg-pallet-gray-20 text-pallet-gray-100 px-1.5 py-0.5 rounded border border-pallet-gray-30">
                    {token.name}
                  </span>
                </td>
                <td className="py-6 px-4 align-top border-r border-pallet-gray-20">
                  <div className="text-sm text-pallet-gray-70 space-y-0.5">
                    {token.roles.map((role, rIdx) => (
                      <p key={rIdx}>{role}</p>
                    ))}
                  </div>
                </td>
                <td className="py-6 px-4 align-top overflow-visible relative">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-pallet-gray-70 leading-snug">
                      <p className="font-normal text-pallet-gray-100">
                        {token.colorName}
                      </p>
                      <p className="text-pallet-gray-40">—</p>
                      <p className="font-mono text-xs text-pallet-gray-60">
                        {token.hex}
                      </p>
                    </div>

                    {/* Interactive Action Area */}
                    <div className="flex items-center space-x-4 relative">
                      <div
                        className={`w-12 h-12 rounded-full ${token.bgClass} shadow-inner border border-black/10`}
                      />

                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === index ? null : index,
                          )
                        }
                        className="text-pallet-gray-60 hover:text-pallet-gray-100 p-1 rounded transition-colors cursor-pointer focus:outline-none"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 16 16"
                        >
                          <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                        </svg>
                      </button>

                      {/* Dropdown Popover Menu */}
                      {activeDropdown === index && (
                        <div
                          ref={dropdownRef}
                          className="absolute right-0 top-7 z-50 w-32 bg-white border border-gray-200 shadow-md text-sm text-gray-700 py-0.5"
                        >
                          <button
                            onClick={() => handleCopy(token.hex)}
                            className="w-full text-left px-4 py-2 hover:bg-gray-100 font-normal text-gray-700 cursor-pointer border border-blue-600"
                          >
                            Copy hex
                          </button>
                          <button
                            onClick={() => handleCopy(token.name)}
                            className="w-full text-left px-4 py-2 hover:bg-gray-100 font-normal text-gray-600 cursor-pointer"
                          >
                            Copy token
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MAIN EXPORTED COMPONENT ───────────────────────────────────────────────
export default function BrandFoundation() {
  return (
    <div className="p-10 max-w-6xl mx-auto space-y-12">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2 text-pallet-gray-100">
          Color Pallet
        </h1>
        <p className="text-pallet-gray-600">
          Core design tokens and system foundations driving the interface.
        </p>
      </div>

      <hr className="border-pallet-gray-20" />

      {/* Section 1: Color Palette Grid */}
      <ColorPalette />

      {/* Section 2: Text Functional Tokens */}
      <TextTokenTable />
    </div>
  );
}
