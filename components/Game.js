"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Face from "./Face";

const ROUNDS = 10;

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Five real startups and five fake ones, in a random order.
function newGame(reals, fakes) {
  const half = ROUNDS / 2;
  return shuffle([
    ...shuffle(reals).slice(0, half).map((s) => ({ ...s, real: true })),
    ...shuffle(fakes).slice(0, half).map((s) => ({ ...s, real: false })),
  ]);
}

function verdict(score) {
  if (score === ROUNDS) return "Perfect. Nothing gets past you.";
  if (score >= 8) return "Sharp. You can smell a made-up startup.";
  if (score >= 5) return "Not bad. Reality is weirder than it looks.";
  return "Reality fooled you. That's the whole point of this site.";
}

export default function Game({ reals, fakes }) {
  const [rounds, setRounds] = useState(null);
  const [turn, setTurn] = useState(0);
  const [guess, setGuess] = useState(null);
  const [score, setScore] = useState(0);
  const [copied, setCopied] = useState(false);

  // Picked in the browser so every visit gets a different game.
  useEffect(() => setRounds(newGame(reals, fakes)), []);

  function answer(saysReal) {
    if (guess !== null) return;
    setGuess(saysReal);
    if (saysReal === rounds[turn].real) setScore((s) => s + 1);
  }

  function next() {
    setGuess(null);
    setTurn((t) => t + 1);
  }

  function restart() {
    setRounds(newGame(reals, fakes));
    setTurn(0); setGuess(null); setScore(0); setCopied(false);
  }

  async function share() {
    const text = `I got ${score}/${ROUNDS} on Real or Made Up? Can you tell real startups from fake ones?`;
    const url = `${window.location.origin}/game`;
    try {
      if (navigator.share) await navigator.share({ text, url });
      else { await navigator.clipboard.writeText(`${text} ${url}`); setCopied(true); }
    } catch {}
  }

  if (!rounds) return <div className="game" aria-busy="true" />;

  if (turn === ROUNDS) {
    return (
      <div className="game">
        <p className="game-count">Final score</p>
        <p className="game-score">{score}/{ROUNDS}</p>
        <h2>{verdict(score)}</h2>
        <div className="game-buttons">
          <button type="button" className="game-real" onClick={restart}>Play again</button>
          <button type="button" className="game-fake" onClick={share}>{copied ? "Link copied" : "Share your score"}</button>
        </div>
        <p><Link href="/">Read about all the real ones</Link></p>
      </div>
    );
  }

  const round = rounds[turn];
  const right = guess !== null && guess === round.real;

  return (
    <div className="game">
      <p className="game-count">{turn + 1} of {ROUNDS} · Score {score}</p>
      <p className="game-hook">{round.hook}</p>

      {guess === null ? (
        <div className="game-buttons">
          <button type="button" className="game-real" onClick={() => answer(true)}>Real</button>
          <button type="button" className="game-fake" onClick={() => answer(false)}>Made up</button>
        </div>
      ) : (
        <div className={`game-reveal ${right ? "right" : "wrong"}`} role="status">
          <Face />
          <div>
            <h2>{right ? "Correct!" : "Nope!"} {round.real ? "It's real." : "It's made up."}</h2>
            {round.real ? (
              <p><b>{round.name}</b>, {round.place}. <Link href={`/startups/${round.slug}`} target="_blank">Read about it (opens a new tab)</Link></p>
            ) : (
              <p>{round.reveal}</p>
            )}
            <button type="button" className="game-next" onClick={next}>
              {turn + 1 === ROUNDS ? "See your score" : "Next"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
