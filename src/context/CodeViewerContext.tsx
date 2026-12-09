"use client";

import {
    createContext,
    useContext,
    useState,
    ReactNode,
} from "react";
import axios from "axios";

import {
    RepositoryFile,
    getRepositoryFile,
} from "@/services/repository-file.service";

export interface HighlightRange {
    start: number;
    end: number;
}

interface CodeViewerContextValue {
    selectedFile: RepositoryFile | null;
    loading: boolean;
    error: string | null;
    highlightRanges: HighlightRange[];

    openFile: (
        repositoryFileId: string,
        ranges: HighlightRange[],
    ) => Promise<void>;

    closeFile: () => void;
}

const CodeViewerContext =
    createContext<CodeViewerContextValue | null>(
        null,
    );

export function CodeViewerProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [selectedFile, setSelectedFile] =
        useState<RepositoryFile | null>(null);

    const [loading, setLoading] =
        useState(false);
    const [error, setError] =
        useState<string | null>(null);

    const [highlightRanges, setHighlightRanges] =
        useState<HighlightRange[]>([]);

    async function openFile(
        repositoryFileId: string,
        ranges: HighlightRange[],
    ) {
        if (!repositoryFileId || repositoryFileId === "undefined") {
            setError("Citation is missing a repository file ID.");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const file =
                await getRepositoryFile(
                    repositoryFileId,
                );

            setSelectedFile(file);
            setHighlightRanges(ranges);
        } catch (err) {
            if (axios.isAxiosError(err)) {
                const detail = err.response?.data?.detail;
                if (typeof detail === "string") {
                    setError(detail);
                } else if (Array.isArray(detail) && detail[0]?.msg) {
                    setError(String(detail[0].msg));
                } else {
                    setError("Unable to load file.");
                }
            } else {
                setError("Unable to load file.");
            }
        } finally {
            setLoading(false);
        }
    }

    function closeFile() {
        setSelectedFile(null);
        setError(null);
        setHighlightRanges([]);
    }

    return (
        <CodeViewerContext.Provider
            value={{
                selectedFile,
                loading,
                error,
                highlightRanges,
                openFile,
                closeFile,
            }}
        >
            {children}
        </CodeViewerContext.Provider>
    );
}

export function useCodeViewer() {
    const context = useContext(
        CodeViewerContext,
    );

    if (!context) {
        throw new Error(
            "useCodeViewer must be used inside CodeViewerProvider",
        );
    }

    return context;
}
