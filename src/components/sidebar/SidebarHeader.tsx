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
            className={`border-b border-[rgba(151,168,194,0.16)] px-5 py-4 ${
                collapsed
                    ? "flex justify-center"
                    : "flex items-center justify-between"
            }`}
        >
            {!collapsed && (
                <h2 className="font-display text-sm font-bold tracking-[0.08em] uppercase text-[#8198c4]">
                    Repositories
                </h2>
            )}

            <button
                onClick={onToggle}
                className="rounded-lg border border-transparent p-2 text-[#a9b5c7] transition hover:border-[rgba(151,168,194,0.2)] hover:bg-[#1b2940] hover:text-[#e8edf5]"
                title={
                    collapsed
                        ? "Expand Sidebar"
                        : "Collapse Sidebar"
                }
            >
                {collapsed ? (
                    <PanelLeftOpen size={20} />
                ) : (
                    <PanelLeftClose size={20} />
                )}
            </button>
        </div>
    );
}