"use client";

import { useState } from "react";

interface Props {
    open: boolean;
    onClose: () => void;
    onSubmit: (gitUrl: string, branch?: string) => Promise<void>;
}

export default function AddRepositoryModal({
    open,
    onClose,
    onSubmit,
}: Props) {
    const [gitUrl, setGitUrl] = useState("");
    const [branch, setBranch] = useState("");
    const [loading, setLoading] = useState(false);

    if (!open) return null;

    async function handleSubmit() {
        if (!gitUrl.trim()) return;

        setLoading(true);

        try {
            await onSubmit(
                gitUrl,
                branch || undefined,
            );

            setGitUrl("");
            setBranch("");
            onClose();
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a14]/75 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl border border-[rgba(143,161,190,0.22)] bg-[linear-gradient(145deg,rgba(27,39,62,0.96),rgba(16,24,42,0.98))] p-6 shadow-2xl">
                <h2 className="font-display mb-5 text-lg font-bold text-[#e8edf5]">
                    Add Repository
                </h2>

                <div className="space-y-4">
                    <input
                        className="w-full rounded-[10px] border border-[rgba(151,168,194,0.22)] bg-[#090e1c] p-3 text-sm text-[#e8edf5] placeholder:text-[#6b7a93] outline-none focus:border-[#91afff]"
                        placeholder="https://github.com/user/repo"
                        value={gitUrl}
                        onChange={(e) =>
                            setGitUrl(e.target.value)
                        }
                    />

                    <input
                        className="w-full rounded-[10px] border border-[rgba(151,168,194,0.22)] bg-[#090e1c] p-3 text-sm text-[#e8edf5] placeholder:text-[#6b7a93] outline-none focus:border-[#91afff]"
                        placeholder="main (optional)"
                        value={branch}
                        onChange={(e) =>
                            setBranch(e.target.value)
                        }
                    />
                </div>

                <div className="mt-7 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="rounded-[10px] border border-[#3b4a64] bg-[#121c2f]/60 px-4 py-2 text-xs font-bold text-[#e0e8f5] transition hover:border-[#7185a7]"
                    >
                        Cancel
                    </button>

                    <button
                        disabled={loading}
                        onClick={handleSubmit}
                        className="rounded-[10px] bg-[#e8efff] px-4 py-2 text-xs font-bold text-[#142447] transition hover:bg-white disabled:opacity-50"
                    >
                        {loading
                            ? "Adding..."
                            : "Add Repository"}
                    </button>
                </div>
            </div>
        </div>
    );
}