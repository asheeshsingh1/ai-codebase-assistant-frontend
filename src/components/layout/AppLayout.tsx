"use client";

import {
    Panel,
    PanelGroup,
    PanelResizeHandle,
} from "react-resizable-panels";
import { useEffect, useRef } from "react";
import type { ImperativePanelHandle } from "react-resizable-panels";
import { Code2 } from "lucide-react";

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

            <header className="relative z-10 flex h-[68px] shrink-0 items-center justify-between border-b border-[rgba(151,168,194,0.16)] bg-[#090e1c]/55 px-6 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#3c69ce] to-[#23428d] text-white shadow-[0_7px_24px_rgba(43,92,198,0.28)]">
                        <Code2 size={19} />
                    </span>
                    <div className="flex flex-col gap-0.5">
                        <strong className="font-display text-sm font-bold tracking-[-0.2px] text-[#e8edf5]">
                            AI Codebase Assistant
                        </strong>
                        <small className="text-[11px] text-[#8d9bb1]">
                            Developer Surface · Code Intelligence
                        </small>
                    </div>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-[#a9b5c7]">
                    <a
                        href={surfaceUrl}
                        className="hidden items-center rounded-lg border border-[rgba(151,168,194,0.18)] bg-[#121c2f]/60 px-2.5 py-1.5 text-[11px] font-semibold text-[#a9c4ff] transition hover:-translate-y-px hover:border-[#91afff]/45 hover:text-[#e8efff] sm:inline-flex"
                    >
                        Developer Surface ↗
                    </a>
                    <div className="flex items-center gap-2 rounded-full border border-[rgba(151,168,194,0.16)] bg-[#111a2c]/70 px-2.5 py-1.5 text-[11px] font-semibold">
                        <span className="h-[7px] w-[7px] rounded-full bg-[#45d3a3] shadow-[0_0_12px_rgba(69,211,163,0.55)]" />
                        <span className="hidden sm:inline">Local · :3000</span>
                    </div>
                    <div className="ml-1 grid h-8 w-8 place-items-center rounded-full border border-[#3b4a64] bg-[#1b2940] text-[10px] font-bold text-[#dce7f8]">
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
                        defaultSize={20}
                        minSize={12}
                        maxSize={35}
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
                        defaultSize={35}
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
        </div>
    );
}
