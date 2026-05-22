import { Search } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-12 bg-black text-white flex items-center justify-between px-4 border-b border-neutral-800">
      <h1 className="font-semibold text-[16px] tracking-tight">
        Product Design System
      </h1>

      <div className="flex items-center gap-5">
        <button className="w-9 h-9 flex items-center justify-center hover:bg-neutral-900 transition">
          <Search size={18} />
        </button>

        <button className="w-9 h-9 flex items-center justify-center hover:bg-neutral-900 transition">
          <div className="grid grid-cols-3 gap-[2px]">
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} className="w-[4px] h-[4px] bg-white"></span>
            ))}
          </div>
        </button>
      </div>
    </header>
  );
}
