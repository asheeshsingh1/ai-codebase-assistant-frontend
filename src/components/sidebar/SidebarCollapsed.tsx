"use client";

import { Plus } from "lucide-react";

interface Props {
    onAddRepository: () => void;
}

const surfaceUrl =
    process.env.NEXT_PUBLIC_SURFACE_URL ?? "http://localhost:3001";
const riskUrl =
    process.env.NEXT_PUBLIC_RISK_URL ?? "http://localhost:5173";

export default function SidebarCollapsed({
    onAddRepository,
}: Props) {
    return (
        <div className="flex flex-1 flex-col items-center justify-between py-3.5">
            <button
                onClick={onAddRepository}
                className="grid h-[34px] w-[34px] place-items-center rounded-[9px] border border-[rgba(151,168,194,0.18)] bg-[#121c2f]/70 text-[#a9c4ff] transition hover:border-[#91afff]/45 hover:bg-[#1b2940]"
                title="Add Repository"
            >
                <Plus size={18} />
            </button>

            <div className="flex w-full flex-col items-center gap-2 border-t border-[rgba(151,168,194,0.12)] pt-3">
                <a
                    href={surfaceUrl}
                    title="Developer Surface (:3001)"
                    className="grid h-8 w-8 place-items-center rounded-lg hover:bg-[rgba(27,39,62,0.6)]"
                >
                    <span className="h-[7px] w-[7px] rounded-full bg-[#7fa6ff] shadow-[0_0_8px_rgba(127,166,255,0.45)]" />
                </a>
                <a
                    href={riskUrl}
                    title="Risk Analyzer UI (:5173)"
                    className="grid h-8 w-8 place-items-center rounded-lg hover:bg-[rgba(27,39,62,0.6)]"
                >
                    <span className="h-[7px] w-[7px] rounded-full bg-[#46cfa4] shadow-[0_0_8px_rgba(70,207,164,0.45)]" />
                </a>
            </div>
        </div>
    );
}
