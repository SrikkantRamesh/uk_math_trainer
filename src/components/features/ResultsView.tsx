"use client";

import { useEffect, useState } from "react";
import { useQuiz } from "@/context/QuizContext";
import { type SavedResult } from "@/context/QuizContext";
import { Button } from "@/components/shared/Button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/shared/Card";
import { CheckCircle, XCircle, Home, RefreshCw, Award, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";

export default function ResultsView() {
    const { score, questions, resetQuiz, config, answers, savedDate } = useQuiz();
    const percentage = Math.round((score / questions.length) * 100);
    const [showReview, setShowReview] = useState(false);

    useEffect(() => {
        // If we opened this from history (savedDate exists), don't save again.
        if (savedDate) return;

        // Save to local storage
        if (typeof window !== "undefined") {
            const historyValue = localStorage.getItem("exam-prep-history");
            const history = historyValue ? JSON.parse(historyValue) : [];

            const newResult: SavedResult = {
                date: new Date().toISOString(),
                score,
                total: questions.length,
                topic: config?.topic || "Mixed",
                questions,
                answers,
                config: config || undefined
            };

            localStorage.setItem("exam-prep-history", JSON.stringify([newResult, ...history]));
        }
    }, [score, questions, config, answers, savedDate]);

    let message = "Keep practicing!";
    if (percentage >= 90) message = "Outstanding!";
    else if (percentage >= 70) message = "Great job!";
    else if (percentage >= 50) message = "Good effort!";

    return (
        <div className="w-full max-w-3xl mx-auto space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4 pb-20">
            <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur text-center">
                <CardHeader className="pt-10">
                    <div className="mx-auto bg-green-100 p-4 rounded-full w-fit mb-6 text-green-600">
                        <Award size={48} />
                    </div>
                    <CardTitle className="text-4xl font-bold text-slate-800">{message}</CardTitle>
                    <CardDescription className="text-lg">
                        You completed the <span className="font-semibold text-indigo-600">{config?.topic}</span> exam.
                        {savedDate && <span className="block text-sm text-slate-400 mt-2">Viewed from History ({new Date(savedDate).toLocaleDateString()})</span>}
                    </CardDescription>
                </CardHeader>

                <CardContent className="py-8">
                    <div className="flex justify-center items-end gap-2 mb-2">
                        <span className="text-6xl font-extrabold text-slate-900">{score}</span>
                        <span className="text-2xl text-slate-400 font-medium mb-3">/ {questions.length}</span>
                    </div>
                    <div className="w-48 mx-auto h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-green-500 rounded-full"
                            style={{ width: `${percentage}%` }}
                        />
                    </div>
                    <p className="mt-4 text-slate-500">{percentage}% Accuracy</p>
                </CardContent>

                <CardFooter className="flex gap-4 justify-center pb-10">
                    <Link href="/" passHref>
                        <Button variant="secondary" onClick={resetQuiz} className="gap-2">
                            <Home size={18} /> Home
                        </Button>
                    </Link>
                    <Button onClick={resetQuiz} className="gap-2">
                        <RefreshCw size={18} /> Try Another
                    </Button>
                </CardFooter>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
                <button
                    onClick={() => setShowReview(!showReview)}
                    className="w-full p-6 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                >
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">Review Answers</h3>
                        <p className="text-slate-500 text-sm">Check your mistakes and view explanations</p>
                    </div>
                    {showReview ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </button>

                {showReview && (
                    <CardContent className="p-0">
                        <div className="divide-y divide-slate-100">
                            {questions.map((q, i) => {
                                const userAnswer = answers[q.id];
                                const isCorrect = userAnswer === q.answer;

                                return (
                                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 mt-1">
                                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-200 text-slate-600 font-bold text-sm">
                                                    {i + 1}
                                                </span>
                                            </div>
                                            <div className="flex-grow space-y-3">
                                                <h4 className="font-semibold text-slate-800 text-lg">{q.question}</h4>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div className={`p-3 rounded-lg border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                                                        <span className="text-xs font-bold uppercase tracking-wider mb-1 block text-slate-400">Your Answer</span>
                                                        <div className="flex items-center gap-2">
                                                            {isCorrect ? <CheckCircle size={18} className="text-green-600" /> : <XCircle size={18} className="text-red-600" />}
                                                            <span className={`font-medium ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                                                                {userAnswer || "(Skipped)"}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {!isCorrect && (
                                                        <div className="p-3 rounded-lg border bg-green-50 border-green-200">
                                                            <span className="text-xs font-bold uppercase tracking-wider mb-1 block text-slate-400">Correct Answer</span>
                                                            <div className="flex items-center gap-2">
                                                                <CheckCircle size={18} className="text-green-600" />
                                                                <span className="font-medium text-green-700">{q.answer}</span>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>

                                                {q.explanation && (
                                                    <div className="mt-3 text-sm text-slate-600 bg-slate-100 p-3 rounded-lg border border-slate-200">
                                                        <span className="font-bold text-slate-700">Explanation: </span>
                                                        {q.explanation}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                )}
            </Card>
        </div>
    );
}
