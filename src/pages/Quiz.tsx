import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import AppLayout from "../layouts/AppLayout";
import GeneratorPanel from "../components/toolkit/GeneratorPanel";
import EmptyState from "../components/common/EmptyState";
import { generateTool, listResources, saveResource } from "../services/api";
import { useMaterialsStore } from "../store/materialsStore";
import { useMaterialSelection } from "../hooks/useMaterialSelection";
import type { QuizQuestion } from "../types";
import { isQuiz } from "../utils/validate";
import { getErrorMessage } from "../utils/errors";

export default function Quiz() {
  const materials = useMaterialsStore((state) => state.materials);
  const { selectedIds, toggle } = useMaterialSelection();

  const [topic, setTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    listResources().then(({ resources }) => {
      const saved = resources.find((item) => item.type === "quiz");
      if (saved && Array.isArray(saved.content)) setQuestions(saved.content as QuizQuestion[]);
    }).catch((error) => console.warn("Could not load saved quiz:", error));
  }, []);

  function resetRun() {
    setIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  }

  async function handleGenerate() {
    setIsGenerating(true);
    setQuestions(null);
    resetRun();

    const activeMaterials = materials
      .filter((m) => selectedIds.includes(m.id))
      .map((m) => ({ name: m.name, parsedText: m.parsedText }));

    try {
      const result = await generateTool<QuizQuestion[]>(
        { toolType: "quiz", topic, activeMaterials },
        isQuiz
      );
      setQuestions(result);
      await saveResource("quiz", result);
    } catch (error) {
      console.error(error);
      toast.error(getErrorMessage(error, "Couldn't generate a quiz — please try again."));
    } finally {
      setIsGenerating(false);
    }
  }

  function selectOption(optionIndex: number) {
    if (selectedOption !== null || !questions) return;
    setSelectedOption(optionIndex);
    if (optionIndex === questions[index].correctAnswerIndex) {
      setScore((s) => s + 1);
    }
  }

  function nextQuestion() {
    if (!questions) return;
    if (index + 1 >= questions.length) {
      setIsFinished(true);
      void saveResource("quiz_result", { topic, score, total: questions.length, questions, completedAt: new Date().toISOString() })
        .catch((error) => toast.error(`Quiz completed, but the result could not be saved: ${error.message}`));
      return;
    }
    setIndex((i) => i + 1);
    setSelectedOption(null);
  }

  const currentQuestion = questions?.[index] ?? null;

  return (
    <AppLayout>
      <div className="toolkit-page">
        <aside className="chat-sidebar">
          <GeneratorPanel
            topic={topic}
            onTopicChange={setTopic}
            selectedMaterialIds={selectedIds}
            onToggleMaterial={toggle}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
            generateLabel="Generate quiz"
          />
        </aside>

        <div className="toolkit-main">
          {!questions && !isGenerating && (
            <EmptyState>
              Set a topic and/or pick materials, then generate a 5-question quiz.
            </EmptyState>
          )}

          {isGenerating && <EmptyState>Writing your quiz…</EmptyState>}

          {questions && !isFinished && currentQuestion && (
            <div className="quiz-viewer">
              <p className="flashcard-progress">
                Question {index + 1} of {questions.length} · Score {score}
              </p>

              <h3 className="quiz-question">{currentQuestion.question}</h3>

              <div className="quiz-options">
                {currentQuestion.options.map((option, optionIndex) => {
                  const isCorrect = optionIndex === currentQuestion.correctAnswerIndex;
                  const isSelected = optionIndex === selectedOption;
                  let stateClass = "";
                  if (selectedOption !== null) {
                    if (isCorrect) stateClass = "quiz-option-correct";
                    else if (isSelected) stateClass = "quiz-option-incorrect";
                  }

                  return (
                    <button
                      key={optionIndex}
                      type="button"
                      className={`quiz-option ${stateClass}`}
                      onClick={() => selectOption(optionIndex)}
                      disabled={selectedOption !== null}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="ai-card quiz-explanation">
                  <h3>Explanation</h3>
                  <p>{currentQuestion.explanation}</p>

                  {currentQuestion.steps && currentQuestion.steps.length > 0 && (
                    <ol>
                      {currentQuestion.steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  )}

                  <button type="button" className="generate-btn" onClick={nextQuestion}>
                    {index + 1 >= questions.length ? "See results" : "Next question"}
                  </button>
                </div>
              )}
            </div>
          )}

          {isFinished && questions && (
            <div className="ai-card quiz-results">
              <h3>Quiz complete</h3>
              <p className="quiz-score">
                {score} / {questions.length} correct
              </p>
              <button type="button" className="generate-btn" onClick={resetRun}>
                Retake this quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
