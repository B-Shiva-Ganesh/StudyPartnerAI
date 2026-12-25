import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import AppLayout from "../layouts/AppLayout";
import GeneratorPanel from "../components/toolkit/GeneratorPanel";
import EmptyState from "../components/common/EmptyState";
import { generateTool, listResources, saveResource } from "../services/api";
import { useMaterialsStore } from "../store/materialsStore";
import { useMaterialSelection } from "../hooks/useMaterialSelection";
import type { FlashcardItem } from "../types";
import { isFlashcards } from "../utils/validate";
import { getErrorMessage } from "../utils/errors";

export default function Flashcards() {
  const materials = useMaterialsStore((state) => state.materials);
  const { selectedIds, toggle } = useMaterialSelection();

  const [topic, setTopic] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [cards, setCards] = useState<FlashcardItem[] | null>(null);
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [deckId, setDeckId] = useState<string | undefined>();
  const [known, setKnown] = useState<string[]>([]);
  const [notKnown, setNotKnown] = useState<string[]>([]);

  useEffect(() => {
    listResources().then(({ resources }) => {
      const saved = resources.find((item) => item.type === "flashcards");
      if (saved && Array.isArray(saved.content)) { setCards(saved.content as FlashcardItem[]); setDeckId(saved.id); }
      const progress = resources.find((item) => item.type === "flashcard_progress");
      if (progress && (progress.content as any)?.deckId === saved?.id) {
        setKnown((progress.content as any).known ?? []);
        setNotKnown((progress.content as any).notKnown ?? []);
      }
    }).catch((error) => console.warn("Could not load saved flashcards:", error));
  }, []);

  async function handleGenerate() {
    setIsGenerating(true);
    setCards(null);
    setIndex(0);
    setIsFlipped(false);

    const activeMaterials = materials
      .filter((m) => selectedIds.includes(m.id))
      .map((m) => ({ name: m.name, parsedText: m.parsedText }));

    try {
      const result = await generateTool<FlashcardItem[]>(
        { toolType: "flashcards", topic, activeMaterials },
        isFlashcards
      );
      setCards(result);
      const { resource } = await saveResource("flashcards", result, deckId);
      setDeckId(resource.id);
      setKnown([]);
      setNotKnown([]);
    } catch (error) {
      console.error(error);
      toast.error(getErrorMessage(error, "Couldn't generate flashcards — please try again."));
    } finally {
      setIsGenerating(false);
    }
  }

  function next() {
    if (!cards) return;
    setIsFlipped(false);
    setIndex((i) => (i + 1) % cards.length);
  }

  function prev() {
    if (!cards) return;
    setIsFlipped(false);
    setIndex((i) => (i - 1 + cards.length) % cards.length);
  }

  async function markCard(remembered: boolean) {
    if (!currentCard) return;
    const nextKnown = remembered ? Array.from(new Set([...known, currentCard.id])) : known.filter((id) => id !== currentCard.id);
    const nextNotKnown = remembered ? notKnown.filter((id) => id !== currentCard.id) : Array.from(new Set([...notKnown, currentCard.id]));
    setKnown(nextKnown);
    setNotKnown(nextNotKnown);
    try { await saveResource("flashcard_progress", { deckId, known: nextKnown, notKnown: nextNotKnown }); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Review progress could not be saved."); }
    next();
  }

  function shuffleDeck() {
    setCards((current) => current ? [...current].sort(() => Math.random() - 0.5) : current);
    setIndex(0);
    setIsFlipped(false);
  }

  const currentCard = cards?.[index] ?? null;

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
            generateLabel="Generate flashcards"
          />
        </aside>

        <div className="toolkit-main">
          {!cards && !isGenerating && (
            <EmptyState>
              Set a topic and/or pick materials, then generate a deck of flashcards.
            </EmptyState>
          )}

          {isGenerating && <EmptyState>Building your flashcard deck…</EmptyState>}

          {currentCard && (
            <div className="flashcard-viewer">
              <p className="flashcard-progress">
                Card {index + 1} of {cards!.length} · Know {known.length} · Review {notKnown.length}
              </p>

              <div
                className={`flashcard ${isFlipped ? "flipped" : ""}`}
                onClick={() => setIsFlipped((f) => !f)}
              >
                <div className="flashcard-inner">
                  <div className="flashcard-face flashcard-front">
                    <span className="flashcard-label">Question</span>
                    <p>{currentCard.question}</p>
                    {currentCard.hint && (
                      <p className="flashcard-hint-text">Hint: {currentCard.hint}</p>
                    )}
                    <span className="flashcard-hint">Tap to reveal answer</span>
                  </div>
                  <div className="flashcard-face flashcard-back">
                    <span className="flashcard-label">Answer</span>
                    <p>{currentCard.answer}</p>
                  </div>
                </div>
              </div>

              <div className="flashcard-controls">
                <button type="button" onClick={prev}>
                  ← Previous
                </button>
                <button type="button" onClick={() => setIsFlipped((f) => !f)}>
                  Flip
                </button>
                <button type="button" onClick={() => void markCard(false)}>
                  Don’t know
                </button>
                <button type="button" onClick={() => void markCard(true)}>
                  Know
                </button>
                <button type="button" onClick={next}>
                  Next →
                </button>
                <button type="button" onClick={shuffleDeck}>Shuffle</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
