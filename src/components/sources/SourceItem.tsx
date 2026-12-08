"use client";

import { FileCode2 } from "lucide-react";

import { Citation } from "@/types/chat";
import { useCodeViewer } from "@/context/CodeViewerContext";

interface Props {
    filePath: string;
    citations: Citation[];
}

export default function SourceItem({
    filePath,
    citations,
}: Props) {
    const { openFile } = useCodeViewer();

    const filename =
        filePath.split("/").pop() ?? filePath;

    const directory =
        filePath.substring(
            0,
            filePath.lastIndexOf("/"),
        );

    async function handleClick() {
        if (citations.length === 0) {
            return;
        }

        const firstCitation = citations[0];

        await openFile(
            firstCitation.repository_file_id,
            citations.map((citation) => ({
                start: citation.start_line,
                end: citation.end_line,
            })),
        );
    }

    return (
        <button
            onClick={handleClick}
            className="w-full rounded-xl border border-[rgba(143,161,190,0.2)] bg-[#090e1c]/80 p-3 text-left transition hover:border-[#91afff]/60 hover:bg-[#131d34]"
        >
            <div className="flex items-center gap-2">
                <FileCode2
                    size={17}
                    className="text-[#91afff]"
                />

                <span className="font-mono text-xs font-semibold text-[#e8edf5]">
                    {filename}
                </span>
            </div>

            {directory && (
                <div className="mt-1 text-[11px] text-[#8d9bb1]">
                    {directory}
                </div>
            )}

            <div className="mt-2.5 flex flex-wrap gap-1.5">
                {citations.map((citation) => (
                    <span
                        key={`${citation.start_line}-${citation.end_line}`}
                        className="rounded-md border border-[rgba(151,168,194,0.18)] bg-[#1b2940]/80 px-2 py-0.5 font-mono text-[11px] text-[#a9c4ff]"
                    >
                        {citation.start_line}–{citation.end_line}
                    </span>
                ))}
            </div>
        </button>
    );
}