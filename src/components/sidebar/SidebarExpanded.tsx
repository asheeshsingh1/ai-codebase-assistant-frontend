"use client";

import { Trash2 } from "lucide-react";

import { Repository } from "@/types/repository";

interface Props {
    repositories?: Repository[];
    isLoading: boolean;
    selectedRepository: Repository | null;

    onSelectRepository: (repository: Repository) => void;
    onDeleteRepository: (repository: Repository) => void;
    onAddRepository: () => void;
}

const surfaceUrl =
    process.env.NEXT_PUBLIC_SURFACE_URL ?? "http://localhost:3001";
const riskUrl =
    process.env.NEXT_PUBLIC_RISK_URL ?? "http://localhost:5173";

export default function SidebarExpanded({
    repositories,
    isLoading,
    selectedRepository,
    onSelectRepository,
    onDeleteRepository,
    onAddRepository,
}: Props) {
    return (
        <>
            <div className="border-b border-[rgba(151,168,194,0.12)] px-4 py-3.5">
                <button
                    onClick={onAddRepository}
                    className="min-h-[38px] w-full rounded-[10px] bg-[#e8efff] px-4 text-xs font-bold text-[#142447] shadow-[0_7px_22px_rgba(115,153,232,0.14)] transition hover:-translate-y-px hover:bg-white"
                >
                    + Add Repository
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-2.5 py-3">
                <div className="px-2.5 pb-1.5 text-[10px] font-bold tracking-[1.2px] uppercase text-[#6e7f9c]">
                    Indexed Repos
                </div>
                {isLoading ? (
                    <div className="px-2.5 py-3 text-xs text-[#8d9bb1]">
                        Loading repositories...
                    </div>
                ) : (
                    <div className="space-y-1">
                        {repositories?.map((repo) => (
                            <div
                                key={repo.id}
                                className={`rounded-[9px] border-l-2 transition ${
                                    selectedRepository?.id === repo.id
                                        ? "border-l-[#91afff] bg-[rgba(67,111,209,0.18)]"
                                        : "border-l-transparent hover:bg-[rgba(27,39,62,0.65)]"
                                }`}
                            >
                                <div className="flex items-start justify-between px-2.5 py-2.5">
                                    <button
                                        onClick={() =>
                                            onSelectRepository(repo)
                                        }
                                        className="min-w-0 flex-1 text-left"
                                    >
                                        <div className="truncate font-display text-xs font-semibold text-[#e8edf5]">
                                            {repo.name}
                                        </div>

                                        <div
                                            className={`mt-1.5 inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase ${
                                                repo.status === "READY"
                                                    ? "bg-[rgba(38,169,127,0.16)] text-[#79e5c2]"
                                                    : repo.status === "FAILED"
                                                      ? "bg-red-500/15 text-red-300"
                                                      : "bg-[rgba(67,111,209,0.16)] text-[#a8c3ff]"
                                            }`}
                                        >
                                            {repo.status}
                                        </div>
                                    </button>

                                    <button
                                        onClick={() =>
                                            onDeleteRepository(repo)
                                        }
                                        className="ml-2 rounded-lg p-1.5 text-[#8d9bb1] transition hover:bg-red-500/15 hover:text-red-400"
                                        title="Delete Repository"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="space-y-1 border-t border-[rgba(151,168,194,0.12)] px-2.5 py-3">
                <div className="px-2.5 pb-1 text-[10px] font-bold tracking-[1.2px] uppercase text-[#6e7f9c]">
                    Connected Apps
                </div>
                <a
                    href={surfaceUrl}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold text-[#9aa7bb] transition hover:bg-[rgba(27,39,62,0.6)] hover:text-[#e8edf5]"
                >
                    <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#7fa6ff] shadow-[0_0_8px_rgba(127,166,255,0.45)]" />
                    <span>Developer Surface</span>
                    <small className="ml-auto font-mono text-[10px] text-[#7485a3]">:3001</small>
                </a>
                <a
                    href={riskUrl}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold text-[#9aa7bb] transition hover:bg-[rgba(27,39,62,0.6)] hover:text-[#e8edf5]"
                >
                    <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#46cfa4] shadow-[0_0_8px_rgba(70,207,164,0.45)]" />
                    <span>Risk Analyzer UI</span>
                    <small className="ml-auto font-mono text-[10px] text-[#7485a3]">:5173</small>
                </a>
            </div>
        </>
    );
}