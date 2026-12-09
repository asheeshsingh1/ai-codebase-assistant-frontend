"use client";

import {
    Panel,
    PanelGroup,
    PanelResizeHandle,
} from "react-resizable-panels";
import { useEffect, useRef } from "react";
import type { ImperativePanelHandle } from "react-resizable-panels";
import { Layers3 } from "lucide-react";

import { useSidebar } from "@/context/SidebarContext";

import Sidebar from "@/components/sidebar/Sidebar";
import ChatWindow from "@/components/chat/ChatWindow";
import CodeViewer from "@/components/code/CodeViewer";

const surfaceUrl =
    process.env.NEXT_PUBLIC_SURFACE_URL ?? "http://localhost:3001";

function ResizeHandle() {
    return (
        <PanelResizeHandle className="group relative w-px bg-[rgba(151,168,194,0.16)] transition-colors hover:bg-[#91afff] data-[resize-handle-active]:bg-[#91afff]">
            {/* Invisible hit area */}
            <div className="absolute inset-y-0 -left-2 -right-2 cursor-col-resize" />
        </PanelResizeHandle>
    );
}

export default function AppLayout() {
    const sidebarRef = useRef<ImperativePanelHandle>(null);

    const {
        collapsed,
        setCollapsed,
    } = useSidebar();

    useEffect(() => {
        if (!sidebarRef.current) return;

        if (collapsed) {
            sidebarRef.current.collapse();
        } else {
            sidebarRef.current.expand();
        }
    }, [collapsed]);

    return (
        <div className="relative flex h-screen flex-col overflow-hidden bg-[radial-gradient(ellipse_at_50%_-20%,#1b2a49_0%,#0b1020_55%)] text-[#e8edf5]">
            <div className="pointer-events-none absolute top-24 -left-56 h-80 w-80 rounded-full bg-[#3979f6] opacity-15 blur-[80px]" />
            <div className="pointer-events-none absolute top-80 -right-52 h-72 w-72 rounded-full bg-[#14b88a] opacity-15 blur-[80px]" />

            <header className="relative z-10 flex h-[68px] shrink-0 items-center justify-between border-b border-[rgba(151,168,194,0.16)] bg-[#090e1c]/60 px-6 backdrop-blur-md">
                <a
                    href={surfaceUrl}
                    title="Back to Developer Surface"
                    className="flex items-center gap-3"
                >
                    <span className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-gradient-to-br from-[#3c69ce] to-[#23428d] text-white shadow-[0_7px_24px_rgba(43,92,198,0.26)]">
                        <Layers3 size={20} />
                    </span>
                    <span className="flex flex-col gap-0.5">
                        <strong className="font-display text-sm font-bold tracking-[-0.2px] text-[#e8edf5]">
                            Developer Surface
                        </strong>
                        <small className="text-[11px] text-[#8d9bb1]">
                            AI Codebase Assistant
                        </small>
                    </span>
                </a>

                <div className="flex items-center gap-2.5 text-xs text-[#a9b5c7]">
                    <div className="flex items-center gap-2 rounded-full border border-[rgba(151,168,194,0.16)] bg-[#111a2c]/70 px-3 py-1.5 text-[11px] font-semibold">
                        <span className="h-[7px] w-[7px] rounded-full bg-[#45d3a3] shadow-[0_0_12px_rgba(69,211,163,0.55)]" />
                        <span className="hidden sm:inline">Codebase Assistant · :3000</span>
                    </div>
                    <div className="grid h-[31px] w-[31px] place-items-center rounded-full border border-[#3b4a64] bg-[#1b2940] text-[10px] font-bold text-[#dce7f8]">
                        AS
                    </div>
                </div>
            </header>

            <div className="relative z-10 min-h-0 flex-1">
                <PanelGroup
                    direction="horizontal"
                    autoSaveId="codebase-layout"
                >
                    {/* Sidebar */}
                    <Panel
                        ref={sidebarRef}
                        defaultSize={18}
                        minSize={14}
                        maxSize={32}
                        collapsedSize={4}
                        collapsible
                        onCollapse={() => setCollapsed(true)}
                        onExpand={() => setCollapsed(false)}
                    >
                        <Sidebar />
                    </Panel>

                    <ResizeHandle />

                    {/* Chat */}
                    <Panel
                        defaultSize={37}
                        minSize={20}
                    >
                        <ChatWindow />
                    </Panel>

                    <ResizeHandle />

                    {/* Code Viewer */}
                    <Panel
                        defaultSize={45}
                        minSize={20}
                    >
                        <CodeViewer />
                    </Panel>
                </PanelGroup>
            </div>

            <footer className="relative z-10 flex h-[44px] shrink-0 items-center justify-between gap-4 border-t border-[rgba(151,168,194,0.16)] bg-[#090e1c]/60 px-6 text-[11px] text-[#74829a]">
                <span className="flex items-center gap-2">
                    <Layers3 size={13} className="text-[#9ab5f5]" />
                    <span>Developer Surface · AI Codebase Assistant</span>
                </span>
                <span className="hidden sm:inline">
                    One starting point for your AI engineering tools
                </span>
            </footer>
        </div>
    );
}
