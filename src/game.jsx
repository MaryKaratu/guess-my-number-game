import { useState } from "react";

export default function Game({ message, score, highScore, onCheck, reset }) {
  const [guess, setGuess] = useState("");

  function handleOnChange(event) {
    setGuess(event.target.value);
  }
  console.log(guess);

  function handleCheck() {
    const numGuess = +guess;
    onCheck(numGuess);
  }

  return (
    <main>
      <section className="left">
        <input type="number" className="guess" onChange={handleOnChange} />
        <button className="btn check" onClick={handleCheck}>
          Check!
        </button>
      </section>

      <section className="right">
        <p className="message">{message}</p>
        <p className="label-score">
          Score: <span className="score">{score}</span>
        </p>
        <p className="label-highscore">
          Highscore: <span className="highscore">{highScore}</span>
        </p>
      </section>
    </main>
  );
}
