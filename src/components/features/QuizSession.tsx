"use client";

import { useState } from "react";
import { useQuiz } from "@/context/QuizContext";
import { Button } from "@/components/shared/Button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/shared/Card";
import { CheckCircle, XCircle, Eye, EyeOff, AlertCircle } from "lucide-react";
import { clsx } from "clsx";

export default function QuizSession() {
    const {
        questions,
        currentIndex,
        nextQuestion,
        submitAnswer,
        finishQuiz,
        answers,
    } = useQuiz();

    const [instantFeedback, setInstantFeedback] = useState(false);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);

    const currentQuestion = questions[currentIndex];
    // Calculate progress percentage
    const progress = ((currentIndex) / questions.length) * 100;

    if (!currentQuestion) return <div>Loading...</div>;

    const handleOptionClick = (option: string) => {
        if (isAnswered && instantFeedback) return; // Prevent changing if feedback is on
        setSelectedOption(option);
    };

    const handleConfirm = () => {
        if (!selectedOption) return;

        submitAnswer(currentQuestion.id, selectedOption);

        if (instantFeedback) {
            setIsAnswered(true);
        } else {
            goToNext();
        }
    };

    const goToNext = () => {
        setIsAnswered(false);
        setSelectedOption(null);
        if (currentIndex === questions.length - 1) {
            finishQuiz();
        } else {
            nextQuestion();
        }
    };

    const isCorrect = selectedOption === currentQuestion.answer;

    return (
        <div className="w-full max-w-3xl mx-auto space-y-6">
            {/* Top Bar */}
            <div className="flex justify-between items-center text-slate-500 font-medium bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
                <span className="flex items-center gap-2">
                    Question <span className="text-slate-900 font-bold">{currentIndex + 1}</span> of {questions.length}
                </span>
                <button
                    onClick={() => setInstantFeedback(!instantFeedback)}
                    className="flex items-center gap-2 text-xs uppercase tracking-wider hover:text-indigo-600 transition-colors"
                >
                    {instantFeedback ? <Eye size={16} /> : <EyeOff size={16} />}
                    Feedback: {instantFeedback ? "On" : "Off"}
                </button>
            </div>

            {/* Progress Bar */}
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <div
                    className="h-full bg-indigo-500 transition-all duration-500 ease-out"
                    style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                />
            </div>

            <Card className="shadow-2xl shadow-slate-200/50 border-0">
                <CardHeader className="bg-slate-50/50 border-b border-slate-100 pb-6 rounded-t-2xl">
                    <div className="flex justify-between items-start mb-4">
                        <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                            {currentQuestion.topic}
                        </span>
                        <span className={clsx("text-xs font-medium px-2 py-1 rounded", {
                            "bg-green-100 text-green-700": currentQuestion.difficulty === 'Easy',
                            "bg-yellow-100 text-yellow-700": currentQuestion.difficulty === 'Medium',
                            "bg-red-100 text-red-700": currentQuestion.difficulty === 'Hard',
                        })}>
                            {currentQuestion.difficulty}
                        </span>
                    </div>
                    <CardTitle className="text-xl md:text-2xl leading-relaxed text-slate-800 font-serif">
                        {currentQuestion.question}
                    </CardTitle>
                </CardHeader>

                <CardContent className="pt-8 pb-8 space-y-4">
                    <div className="grid gap-3">
                        {currentQuestion.options.map((option) => {
                            // Determine styling based on state
                            let stateStyles = "hover:bg-slate-50 border-slate-200 hover:border-indigo-300";

                            if (selectedOption === option) {
                                stateStyles = "bg-indigo-50 border-indigo-500 ring-1 ring-indigo-500 text-indigo-900 font-semibold shadow-md";
                            }

                            if (instantFeedback && isAnswered) {
                                if (option === currentQuestion.answer) {
                                    stateStyles = "bg-green-50 border-green-500 text-green-900 ring-1 ring-green-500 font-bold";
                                } else if (selectedOption === option) {
                                    stateStyles = "bg-red-50 border-red-500 text-red-900 ring-1 ring-red-500";
                                } else {
                                    stateStyles = "opacity-50 border-slate-100";
                                }
                            }

                            return (
                                <button
                                    key={option}
                                    onClick={() => handleOptionClick(option)}
                                    disabled={instantFeedback && isAnswered}
                                    className={clsx(
                                        "w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 flex justify-between items-center group",
                                        stateStyles
                                    )}
                                >
                                    <span className="text-lg">{option}</span>
                                    {instantFeedback && isAnswered && option === currentQuestion.answer && (
                                        <CheckCircle className="text-green-600" size={24} />
                                    )}
                                    {instantFeedback && isAnswered && selectedOption === option && option !== currentQuestion.answer && (
                                        <XCircle className="text-red-500" size={24} />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {instantFeedback && isAnswered && (
                        <div className={clsx("p-4 rounded-xl flex gap-3 text-sm", isCorrect ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800")}>
                            <AlertCircle size={20} className="shrink-0 pt-0.5" />
                            <div>
                                <p className="font-bold mb-1">{isCorrect ? "Correct!" : "Incorrect"}</p>
                                <p>{currentQuestion.explanation}</p>
                            </div>
                        </div>
                    )}

                </CardContent>

                <CardFooter className="flex justify-between items-center bg-slate-50 border-t border-slate-100 rounded-b-2xl p-6">
                    <Button
                        variant="ghost"
                        onClick={() => window.confirm("Quit exam?") ? finishQuiz() : null}
                        className="text-slate-400 hover:text-red-600"
                    >
                        Quit
                    </Button>

                    {!isAnswered || !instantFeedback ? (
                        <Button
                            onClick={handleConfirm}
                            disabled={!selectedOption}
                            className="px-8"
                            size="lg"
                        >
                            {instantFeedback ? "Check Answer" : (currentIndex === questions.length - 1 ? "Finish Exam" : "Next Question")}
                        </Button>
                    ) : (
                        <Button onClick={goToNext} size="lg" className="px-10">
                            {currentIndex === questions.length - 1 ? "See Results" : "Next Question"}
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}
