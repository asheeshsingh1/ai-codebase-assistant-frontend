"use client";

import { Repository } from "@/types/repository";

interface Props {
    open: boolean;
    repository: Repository | null;
    loading: boolean;
    onClose: () => void;
    onConfirm: () => Promise<void>;
}

export default function DeleteRepositoryModal({
    open,
    repository,
    loading,
    onClose,
    onConfirm,
}: Props) {
    if (!open || !repository) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a14]/75 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-[rgba(143,161,190,0.22)] bg-[linear-gradient(145deg,rgba(27,39,62,0.96),rgba(16,24,42,0.98))] p-6 shadow-2xl">
                <h2 className="font-display text-lg font-bold text-red-400">
                    Delete Repository
                </h2>

                <p className="mt-4 text-sm text-[#dbe6f9]">
                    Are you sure you want to delete
                    <span className="font-semibold">
                        {" "}
                        {repository.name}
                    </span>
                    ?
                </p>

                <p className="mt-2 text-xs text-[#8d9bb1]">
                    This will permanently remove:
                </p>

                <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-[#9aa7bb]">
                    <li>Repository metadata</li>
                    <li>All indexed files</li>
                    <li>All code chunks</li>
                    <li>All embeddings</li>
                    <li>All chat history</li>
                    <li>The cloned repository on disk</li>
                </ul>

                <div className="mt-7 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="rounded-[10px] border border-[#3b4a64] bg-[#121c2f]/60 px-4 py-2 text-xs font-bold text-[#e0e8f5] transition hover:border-[#7185a7]"
                    >
                        Cancel
                    </button>

                    <button
                        disabled={loading}
                        onClick={onConfirm}
                        className="rounded-[10px] bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-500 disabled:opacity-50"
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
        </div>
    );
}