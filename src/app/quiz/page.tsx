"use client";

import { useQuiz } from "@/context/QuizContext";
import QuizSession from "@/components/features/QuizSession";
import ResultsView from "@/components/features/ResultsView";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function QuizPage() {
    const { config, isFinished } = useQuiz();
    const router = useRouter();

    // Redirect if no config (page refresh or direct access)
    useEffect(() => {
        if (!config) {
            router.push("/");
        }
    }, [config, router]);

    if (!config) return null; // Or a loading spinner

    return (
        <main className="min-h-screen py-8 px-4 flex flex-col items-center justify-center max-w-4xl mx-auto">
            {isFinished ? <ResultsView /> : <QuizSession />}
        </main>
    );
}
