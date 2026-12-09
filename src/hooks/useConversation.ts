import { useEffect, useState } from "react";
import axios from "axios";

import { useChat } from "./useChat";
import { useMessages } from "./useMessages";

import { ChatMessage } from "@/types/chat";

export function useConversation(
    repositoryId?: string,
) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);

    const chatMutation = useChat();

    const {
        data: history,
        isLoading: historyLoading,
    } = useMessages(repositoryId);

    useEffect(() => {
        if (!repositoryId) {
            setMessages([]);
            return;
        }

        if (history) {
            setMessages(history);
        }
    }, [repositoryId, history]);

    async function sendMessage(
        question: string,
    ) {
        if (!repositoryId) return;

        const userMessage: ChatMessage = {
            id: crypto.randomUUID(),
            role: "user",
            content: question,
            citations: null,
        };

        setMessages((prev) => [
            ...prev,
            userMessage,
        ]);

        try {
            const response =
                await chatMutation.mutateAsync({
                    repositoryId,
                    question,
                });

            const assistantMessage: ChatMessage = {
                id: crypto.randomUUID(),
                role: "assistant",
                content: response.answer,
                citations: response.citations,
            };

            setMessages((prev) => [
                ...prev,
                assistantMessage,
            ]);
        } catch (err) {
            let reason = "Sorry, something went wrong while answering your question.";
            if (axios.isAxiosError(err)) {
                const detail = err.response?.data?.detail;
                if (typeof detail === "string" && detail) {
                    reason = `Error: ${detail}`;
                }
            } else if (err instanceof Error && err.message) {
                reason = `Error: ${err.message}`;
            }

            setMessages((prev) => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    role: "assistant",
                    content: reason,
                    citations: [],
                },
            ]);
        }
    }

    return {
        messages,
        sendMessage,
        historyLoading,
        sending: chatMutation.isPending,
    };
}
