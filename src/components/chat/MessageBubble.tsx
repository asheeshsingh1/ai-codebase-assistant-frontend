"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { ChatMessage } from "@/types/chat";
import Sources from "@/components/sources/Sources";

interface Props {
    message: ChatMessage;
}

export default function MessageBubble({
    message,
}: Props) {
    const isUser = message.role === "user";

    return (
        <div
            className={`flex ${
                isUser ? "justify-end" : "justify-start"
            }`}
        >
            <div
                className={`max-w-4xl rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                        ? "bg-gradient-to-br from-[#3c69ce] to-[#23428d] text-white shadow-[0_8px_24px_rgba(43,92,198,0.22)]"
                        : "border border-[rgba(143,161,190,0.2)] bg-[#131d34]/85 text-[#dbe6f9]"
                }`}
            >
                {isUser ? (
                    <p className="whitespace-pre-wrap">
                        {message.content}
                    </p>
                ) : (
                    <>
                        <div className="prose prose-invert max-w-none">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {message.content}
                            </ReactMarkdown>
                        </div>

                        <Sources
                            citations={message.citations}
                        />
                    </>
                )}
            </div>
        </div>
    );
}