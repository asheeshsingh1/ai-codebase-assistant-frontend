"use client";

import {
    PanelLeftClose,
    PanelLeftOpen,
} from "lucide-react";

interface Props {
    collapsed: boolean;
    onToggle: () => void;
}

export default function SidebarHeader({
    collapsed,
    onToggle,
}: Props) {
    return (
        <div
            className={`h-[54px] shrink-0 border-b border-[rgba(151,168,194,0.16)] ${
                collapsed
                    ? "flex items-center justify-center"
                    : "flex items-center justify-between px-4"
            }`}
        >
            {!collapsed && (
                <h2 className="font-display text-[10px] font-bold tracking-[1.4px] uppercase text-[#8198c4]">
                    REPOSITORIES
                </h2>
            )}

            <button
                onClick={onToggle}
                className="grid h-[30px] w-[30px] place-items-center rounded-lg border border-transparent text-[#a9b5c7] transition hover:border-[rgba(151,168,194,0.16)] hover:bg-[#1b2940] hover:text-[#e8edf5]"
                title={
                    collapsed
                        ? "Expand Sidebar"
                        : "Collapse Sidebar"
                }
            >
                {collapsed ? (
                    <PanelLeftOpen size={18} />
                ) : (
                    <PanelLeftClose size={18} />
                )}
            </button>
        </div>
    );
}