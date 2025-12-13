// src/components/Sidebar.tsx
import React, { FC } from "react";
import {
  Sparkles,
  LayoutDashboard,
  Clock,
  Folder,
  Settings,
  Plus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type SidebarItemProps = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
  collapsed?: boolean;
};

const SidebarItem: FC<SidebarItemProps> = ({
  icon: Icon,
  label,
  active,
  collapsed,
}) => (
  <button
    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors w-full
    ${
      active
        ? "bg-orange-100 text-orange-900 shadow-sm"
        : "text-slate-500 hover:bg-orange-50 hover:text-orange-900"
    }`}
  >
    <Icon className="h-4 w-4" />
    {!collapsed && <span>{label}</span>}
  </button>
);

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

const Sidebar: FC<SidebarProps> = ({ collapsed, onToggle }) => {
  return (
    <aside
      className={`h-full border-r border-orange-100 bg-[#fff7ed]/90 backdrop-blur-xl flex flex-col transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 pt-4 pb-3 border-b border-orange-100">
        <div className="flex items-center gap-2">
          <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500 text-white shadow-md shadow-orange-300/80">
            <Sparkles className="h-4 w-4" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-slate-900">
                Virtual Vision
              </span>
              <span className="text-[11px] text-orange-600">
                Imagine it. Experience it.
              </span>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onToggle}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-orange-200 bg-white text-orange-700 hover:border-orange-300 hover:text-orange-900 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-3 py-4 space-y-2">
        <SidebarItem
          icon={LayoutDashboard}
          label="Home"
          active
          collapsed={collapsed}
        />
        <SidebarItem icon={Folder} label="My Designs" collapsed={collapsed} />
        <SidebarItem
          icon={Clock}
          label="Recent Simulations"
          collapsed={collapsed}
        />
        <SidebarItem icon={Settings} label="Settings" collapsed={collapsed} />
      </nav>

      {/* New Simulation */}
      <div className="px-3 pb-4 pt-2 border-t border-orange-100 space-y-2">
        <button
          type="button"
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-3 py-2 text-xs font-medium text-white shadow-md shadow-orange-300/80 hover:bg-orange-400 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          {!collapsed && <span>New Simulation</span>}
        </button>
        {!collapsed && (
          <p className="text-[11px] text-slate-500">
            Prototype ideas before writing production code.
          </p>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
