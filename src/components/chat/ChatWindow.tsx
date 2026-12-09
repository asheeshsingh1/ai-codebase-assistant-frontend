"use client";

import { Code2 } from "lucide-react";

import { useRepository } from "@/context/RepositoryContext";
import { useConversation } from "@/hooks/useConversation";

import ChatInput from "./ChatInput";
import MessageList from "./MessageList";

export default function ChatWindow() {
    const { selectedRepository } = useRepository();

    const {
        messages,
        sendMessage,
        historyLoading,
        sending,
    } = useConversation(selectedRepository?.id);

    if (!selectedRepository) {
        return (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-[rgba(106,151,255,0.24)] bg-[rgba(69,111,209,0.18)] text-[#91b3ff]">
                    <Code2 size={22} />
                </div>
                <h2 className="font-display text-base font-bold text-[#e8edf5]">
                    Select a repository
                </h2>
                <p className="max-w-xs text-xs leading-relaxed text-[#9aa7bb]">
                    Choose an indexed repository from the sidebar or add a new one to start asking questions.
                </p>
            </div>
        );
    }

    return (
        <div className="flex h-full flex-col bg-[#0b1020]/40">
            <div className="flex h-[54px] shrink-0 items-center justify-between gap-4 border-b border-[rgba(151,168,194,0.16)] bg-[#0f172a]/55 px-5">
                <h2 className="truncate font-display text-sm font-bold text-[#e8edf5]">
                    {selectedRepository.name}
                </h2>

                <p className="max-w-[55%] truncate text-[11px] text-[#8d9bb1]">
                    {selectedRepository.git_url}
                </p>
            </div>

            <div className="flex-1 overflow-y-auto">
                {historyLoading ? (
                    <div className="p-6 text-sm text-[#8d9bb1]">
                        Loading chat history...
                    </div>
                ) : (
                    <MessageList messages={messages} />
                )}
            </div>

            <ChatInput
                onSend={sendMessage}
                isLoading={sending}
            />
        </div>
    );
}