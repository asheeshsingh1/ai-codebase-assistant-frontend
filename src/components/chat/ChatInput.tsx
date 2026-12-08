"use client";

import { useState } from "react";

interface Props {
    onSend: (question: string) => void;
    isLoading?: boolean;
}

export default function ChatInput({
    onSend,
    isLoading = false,
}: Props) {
    const [question, setQuestion] = useState("");

    function handleSubmit() {
        const value = question.trim();

        if (!value || isLoading) return;

        onSend(value);
        setQuestion("");
    }

    return (
        <div className="border-t border-[rgba(151,168,194,0.16)] bg-[#090e1c]/65 p-4">
            <div className="flex gap-3">
                <input
                    className="flex-1 rounded-[10px] border border-[rgba(151,168,194,0.22)] bg-[#090e1c] px-4 py-3 text-sm text-[#e8edf5] placeholder:text-[#6b7a93] outline-none transition focus:border-[#91afff] focus:ring-2 focus:ring-[#91afff]/20"
                    placeholder="Ask about this repository..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSubmit();
                        }
                    }}
                />

                <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="rounded-[10px] bg-[#e8efff] px-5 py-3 text-xs font-bold text-[#142447] shadow-[0_7px_22px_rgba(115,153,232,0.14)] transition hover:-translate-y-px hover:bg-white disabled:opacity-50"
                >
                    Send
                </button>
            </div>
        </div>
    );
}