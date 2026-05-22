import { NavLink } from "react-router-dom";
import { sidebarMenu } from "../../data/sidebarMenu";

export default function Sidebar() {
  return (
    <aside className="w-[255px] bg-white border-r border-neutral-300 overflow-y-auto">
      <div className="py-5 px-1">
        {sidebarMenu.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `
              px-4 py-2 flex items-center justify-between
              text-[13px] font-medium transition-all focus:outline focus:outline-1 focus:outline-[#006fc0]
              ${
                isActive
                  ? "bg-[#8d8d8d33] text-black"
                  : "text-[#393939] hover:bg-neutral-100"
              }
            `
            }
          >
            {item.title}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
