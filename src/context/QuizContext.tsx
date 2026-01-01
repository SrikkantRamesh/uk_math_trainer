"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Question, QuizConfig, getQuestions } from "@/data/questions";
import { useRouter } from "next/navigation";

interface QuizState {
    config: QuizConfig | null;
    questions: Question[];
    currentIndex: number;
    answers: Record<string, string>; // questionId -> selectedOption
    isFinished: boolean;
    score: number;
    // For loading history
    savedDate?: string;
}

export interface SavedResult {
    date: string;
    score: number;
    total: number;
    topic: string;
    // We need to store answers to review them.
    // If old history doesn't have them, we might not be able to review.
    // Ideally we'd store the full questions array or question IDs too.
    // For now, let's assume we just want to set the score/topic context, 
    // BUT the user wants to "view results" which implies seeing what they got wrong.
    // To support full review, we need to save 'questions' (or IDs) and 'answers'.
    questions?: Question[];
    answers?: Record<string, string>;
    config?: QuizConfig;
}

interface QuizContextType extends QuizState {
    startQuiz: (config: QuizConfig) => void;
    submitAnswer: (questionId: string, answer: string) => void;
    nextQuestion: () => void;
    finishQuiz: () => void;
    resetQuiz: () => void;
    loadResult: (result: SavedResult) => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const useQuiz = () => {
    const context = useContext(QuizContext);
    if (!context) {
        throw new Error("useQuiz must be used within a QuizProvider");
    }
    return context;
};

export const QuizProvider = ({ children }: { children: ReactNode }) => {
    const router = useRouter();
    const [state, setState] = useState<QuizState>({
        config: null,
        questions: [],
        currentIndex: 0,
        answers: {},
        isFinished: false,
        score: 0,
    });

    const startQuiz = (config: QuizConfig) => {
        const questions = getQuestions(config);
        setState({
            config,
            questions,
            currentIndex: 0,
            answers: {},
            isFinished: false,
            score: 0,
        });
        router.push("/quiz");
    };

    const submitAnswer = (questionId: string, answer: string) => {
        setState((prev) => {
            const isCorrect =
                prev.questions.find((q) => q.id === questionId)?.answer === answer;
            return {
                ...prev,
                answers: { ...prev.answers, [questionId]: answer },
                score: isCorrect ? prev.score + 1 : prev.score,
            };
        });
    };

    const nextQuestion = () => {
        setState((prev) => {
            if (prev.currentIndex >= prev.questions.length - 1) {
                return prev;
            }
            return { ...prev, currentIndex: prev.currentIndex + 1 };
        });
    };

    const finishQuiz = () => {
        setState((prev) => ({ ...prev, isFinished: true }));
        // Here we could also save to local storage
    };

    const resetQuiz = () => {
        setState({
            config: null,
            questions: [],
            currentIndex: 0,
            answers: {},
            isFinished: false,
            score: 0,
        });
        router.push("/");
    };

    const loadResult = (result: SavedResult) => {
        setState({
            config: result.config || { topic: result.topic as any, difficulty: "Mixed", count: result.total },
            questions: result.questions || [],
            currentIndex: 0,
            answers: result.answers || {},
            isFinished: true,
            score: result.score,
            savedDate: result.date,
        });
        router.push("/quiz");
    };

    return (
        <QuizContext.Provider
            value={{
                ...state,
                startQuiz,
                submitAnswer,
                nextQuestion,
                finishQuiz,
                resetQuiz,
                loadResult,
            }}
        >
            {children}
        </QuizContext.Provider>
    );
};
