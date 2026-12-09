"use client";

import { FileCode2 } from "lucide-react";

import { useCodeViewer } from "@/context/CodeViewerContext";
import MonacoViewer from "./MonacoViewer";

export default function CodeViewer() {
    const {
        selectedFile,
        loading,
        error,
        highlightRanges,
    } = useCodeViewer();

    if (loading) {
        return (
            <div className="flex h-full items-center justify-center text-sm text-[#8d9bb1]">
                Loading file...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                <div className="rounded-xl border border-red-400/35 bg-red-950/30 px-4 py-3 text-xs text-red-200">
                    {error}
                </div>
            </div>
        );
    }

    if (!selectedFile) {
        return (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-[rgba(106,151,255,0.22)] bg-[rgba(69,111,209,0.16)] text-[#91b3ff]">
                    <FileCode2 size={22} />
                </div>

                <h2 className="font-display mt-4 text-base font-bold text-[#e8edf5]">
                    No file selected
                </h2>

                <p className="mt-1.5 text-xs text-[#8d9bb1]">
                    Click a source citation to open the file.
                </p>
            </div>
        );
    }

    return (
        <div className="flex h-full w-full flex-col overflow-hidden bg-[#090e1c]">
            {/* Header */}
            <div className="flex h-[54px] shrink-0 items-center justify-between gap-4 border-b border-[rgba(151,168,194,0.16)] bg-[#0f172a]/70 px-5">
                <h2 className="truncate font-mono text-xs font-semibold text-[#dbe6f9]">
                    {selectedFile.relative_path}
                </h2>

                <p className="shrink-0 text-[10px] font-bold tracking-wider uppercase text-[#8198c4]">
                    {selectedFile.language}
                </p>
            </div>

            {/* Monaco */}
            <MonacoViewer
                language={selectedFile.language ?? "plaintext"}
                content={selectedFile.content}
                highlightRanges={highlightRanges}
            />
        </div>
    );
}