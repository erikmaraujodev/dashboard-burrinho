import { Gauge } from "lucide-react";
import SidebarItem from "./SidebarItem";
import { resourceList } from "../../../services/resources";

export default function Sidebar() {
  return (
    <aside className="w-16 shrink-0 overflow-y-auto border-r border-line bg-white px-2 py-6 md:w-60 md:px-4 dark:border-night-line dark:bg-night-card">
      <nav className="flex flex-col gap-1">
        <SidebarItem to="/" icon={Gauge} label="Início" />
        {resourceList.map(({ slug, label, icon }) => (
          <SidebarItem key={slug} to={`/${slug}`} icon={icon} label={label} />
        ))}
      </nav>
    </aside>
  );
}
