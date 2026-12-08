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
            <div className="border-b border-[rgba(151,168,194,0.16)] p-4">
                <button
                    onClick={onAddRepository}
                    className="w-full rounded-[10px] bg-[#e8efff] px-4 py-2.5 text-xs font-bold text-[#142447] shadow-[0_7px_22px_rgba(115,153,232,0.14)] transition hover:-translate-y-px hover:bg-white"
                >
                    + Add Repository
                </button>
            </div>

            <div className="flex-1 overflow-y-auto">
                {isLoading ? (
                    <div className="p-4 text-sm text-[#8d9bb1]">
                        Loading repositories...
                    </div>
                ) : (
                    repositories?.map((repo) => (
                        <div
                            key={repo.id}
                            className={`border-b border-[rgba(151,168,194,0.12)] transition ${
                                selectedRepository?.id === repo.id
                                    ? "border-l-2 border-l-[#91afff] bg-[rgba(67,111,209,0.18)]"
                                    : "hover:bg-[#17233b]/60"
                            }`}
                        >
                            <div className="flex items-start justify-between px-4 py-3.5">
                                <button
                                    onClick={() =>
                                        onSelectRepository(repo)
                                    }
                                    className="flex-1 text-left"
                                >
                                    <div className="font-display text-sm font-semibold text-[#e8edf5]">
                                        {repo.name}
                                    </div>

                                    <div className="mt-1.5 inline-flex items-center rounded-full bg-[rgba(67,111,209,0.16)] px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase text-[#a8c3ff]">
                                        {repo.status}
                                    </div>
                                </button>

                                <button
                                    onClick={() =>
                                        onDeleteRepository(repo)
                                    }
                                    className="ml-2 rounded-lg p-2 text-[#8d9bb1] transition hover:bg-red-500/15 hover:text-red-400"
                                    title="Delete Repository"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </>
    );
}