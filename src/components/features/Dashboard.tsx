"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/Card";
import { TrendingUp, History, Star, ArrowRight } from "lucide-react";
import { useQuiz, type SavedResult } from "@/context/QuizContext";


export default function Dashboard() {
    const [history, setHistory] = useState<SavedResult[]>([]);
    const { loadResult } = useQuiz();

    useEffect(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("exam-prep-history");
            if (saved) {
                try {
                    setHistory(JSON.parse(saved));
                } catch (e) {
                    console.error("Failed to parse history", e);
                }
            }
        }
    }, []);

    if (history.length === 0) {
        return (
            <Card className="bg-white/50 border-dashed border-2 border-slate-200 shadow-none">
                <CardContent className="flex flex-col items-center justify-center py-12 text-slate-400">
                    <Star size={48} className="mb-4 text-slate-200" />
                    <p>No exams taken yet. Start exploring!</p>
                </CardContent>
            </Card>
        );
    }

    const recent = history.slice(0, 5);

    // Simple insight
    const totalCorrect = history.reduce((acc, curr) => acc + curr.score, 0);
    const totalQuestions = history.reduce((acc, curr) => acc + curr.total, 0);
    const averageAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-indigo-600 text-white border-none shadow-indigo-200">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-2 opacity-80">
                            <TrendingUp size={20} />
                            <span className="font-medium">Total Accuracy</span>
                        </div>
                        <div className="text-4xl font-bold">{averageAccuracy}%</div>
                        <p className="text-sm opacity-70 mt-1">Across {history.length} exams</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <History size={18} className="text-slate-400" /> Recent Activity
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {recent.map((item, i) => {
                                const pct = Math.round((item.score / item.total) * 100);
                                return (
                                    <button
                                        key={i}
                                        onClick={() => loadResult(item)}
                                        className="w-full flex justify-between items-center text-sm border-b border-slate-50 last:border-0 pb-3 last:pb-0 pt-3 first:pt-0 hover:bg-slate-50 transition-colors rounded p-2 -mx-2 bg-transparent"
                                    >
                                        <div className="text-left">
                                            <p className="font-semibold text-slate-700">{item.topic}</p>
                                            <p className="text-xs text-slate-400">{new Date(item.date).toLocaleDateString()} • {item.total} Qs</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="text-right">
                                                <span className={`font-bold block ${pct >= 70 ? 'text-green-600' : 'text-slate-600'}`}>
                                                    {pct}%
                                                </span>
                                            </div>
                                            <ArrowRight size={16} className="text-slate-300" />
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
