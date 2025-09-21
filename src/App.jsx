import { useState } from "react";
import "./App.css";
import Header from "./Header";
import Game from "./game";

function App() {
  const [secretNumber, setSecretNumber] = useState(generateRandomNumber());
  const [message, setMessage] = useState("Start guessing...");
  const [score, setScore] = useState(20);
  const [highScore, setHighScore] = useState(0);
  const [isWinner, setIsWinner] = useState(false);

  function generateRandomNumber() {
    return Math.trunc(Math.random() * 20) + 1;
  }

  function handleOnCheck(guess) {
    if (!guess) {
      setMessage("⛔No number");
    } else if (guess === secretNumber) {
      setMessage("🎉Correct Number");
      setIsWinner(true);
      if (score > highScore) {
        setHighScore(score);
        document.documentElement.classList.add("winner");
      }
    } else if (guess > secretNumber) {
      setMessage("📈Too high");
      setScore((prevScore) => prevScore - 1);
    } else if (guess < secretNumber) {
      setMessage("📉Too low");
      setScore((prevScore) => prevScore - 1);
    } else {
      setMessage("💥You Lost");
    }
  }

  function handleAgain(reset) {
    secretNumber(generateRandomNumber());
    setScore(20);
    setMessage("Start guessing...");
    setHighScore(0);
    document.documentElement.classList.remove("winner");
    reset();
  }
  return (
    <>
      <Header
        onAgain={handleAgain}
        isWinner={isWinner}
        secretNumber={secretNumber}
      />
      <Game
        message={message}
        score={score}
        highScore={highScore}
        onCheck={handleOnCheck}
        resetGame={handleAgain}
      />
    </>
  );
}

export default App;
