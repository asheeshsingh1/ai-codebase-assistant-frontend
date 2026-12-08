"use client";

import { Plus } from "lucide-react";

interface Props {
    onAddRepository: () => void;
}

export default function SidebarCollapsed({
    onAddRepository,
}: Props) {
    return (
        <div className="flex flex-1 flex-col items-center gap-3 py-4">
            <button
                onClick={onAddRepository}
                className="rounded-lg border border-[rgba(151,168,194,0.18)] bg-[#121c2f]/60 p-2 text-[#a9c4ff] transition hover:border-[#91afff]/45 hover:bg-[#1b2940]"
                title="Add Repository"
            >
                <Plus size={20} />
            </button>

            {/* Repository icons will go here later */}
        </div>
    );
}