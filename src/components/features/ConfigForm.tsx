"use client";

import { useState } from "react";
import { useQuiz } from "@/context/QuizContext";
import { Topic, Difficulty, QuizConfig } from "@/data/questions";
import { Button } from "@/components/shared/Button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/shared/Card";
import { BookOpen, Trophy, Clock, BrainCircuit } from "lucide-react";
import { clsx } from "clsx";

const TOPICS: (Topic | "All")[] = [
    "All",
    "Place Value & Numbers",
    "Arithmetic & Operations",
    "Fractions & Decimals",
    "Percentages",
    "Algebra & Sequences",
    "Ratio & Proportion",
    "Geometry & Coordinates",
    "Measurement",
    "Data Handling",
    "Mixed Word Problems"
];

const DIFFICULTIES: (Difficulty | "Mixed")[] = [
    "Mixed",
    "Easy",
    "Medium",
    "Hard",
];

const COUNTS = [3, 5, 10, 15];

export default function ConfigForm() {
    const { startQuiz } = useQuiz();
    const [config, setConfig] = useState<QuizConfig>({
        topic: "All",
        difficulty: "Mixed",
        count: 10,
    });

    const handleStart = () => {
        startQuiz(config);
    };

    return (
        <Card className="w-full max-w-2xl mx-auto shadow-2xl shadow-indigo-100 border-indigo-50/50 backdrop-blur-sm bg-white/90">
            <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-indigo-100 p-3 rounded-full w-fit mb-4 text-indigo-600">
                    <BookOpen size={32} />
                </div>
                <CardTitle className="text-3xl font-bold text-slate-800">
                    Adhrith, please select a topic for your math practice
                </CardTitle>
                <CardDescription className="text-lg text-slate-500">
                    Select your topics and challenge level
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-8 p-8">
                {/* Topic Selection */}
                <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                        <BrainCircuit size={16} /> Data Topic
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {TOPICS.map((t) => (
                            <button
                                key={t}
                                onClick={() => setConfig({ ...config, topic: t })}
                                className={clsx(
                                    "px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border text-left",
                                    config.topic === t
                                        ? "bg-indigo-600 text-white border-indigo-600 shadow-md transform scale-105"
                                        : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:bg-slate-50"
                                )}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Difficulty Selection */}
                <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                        <Trophy size={16} /> Difficulty
                    </label>
                    <div className="flex flex-wrap gap-3">
                        {DIFFICULTIES.map((d) => (
                            <button
                                key={d}
                                onClick={() => setConfig({ ...config, difficulty: d })}
                                className={clsx(
                                    "px-6 py-2 rounded-full text-sm font-medium transition-all border",
                                    config.difficulty === d
                                        ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                                        : "bg-white text-slate-600 border-slate-200 hover:bg-amber-50 hover:border-amber-200"
                                )}
                            >
                                {d}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Count Selection */}
                <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                        <Clock size={16} /> Number of Questions
                    </label>
                    <div className="flex gap-4">
                        {COUNTS.map((c) => (
                            <button
                                key={c}
                                onClick={() => setConfig({ ...config, count: c })}
                                className={clsx(
                                    "w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-bold transition-all border-2",
                                    config.count === c
                                        ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                                        : "border-slate-200 bg-white text-slate-400 hover:border-slate-300"
                                )}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </div>
            </CardContent>

            <CardFooter className="pt-4 pb-8 px-8">
                <Button
                    size="lg"
                    onClick={handleStart}
                    className="w-full text-lg py-6 rounded-2xl shadow-xl shadow-indigo-200 hover:shadow-2xl hover:shadow-indigo-300 transition-all duration-300"
                >
                    Start Exam
                </Button>
            </CardFooter>
        </Card>
    );
}
