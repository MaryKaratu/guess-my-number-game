export default function Header({ onAgain, isWinner, secretNumber }) {
  return (
    <>
      <section className="header">
        <h1>Guess My Number!</h1>
        <p className="between">(Between 1 and 20)</p>
        <button className="btn again" onClick={onAgain}>
          Again!
        </button>
        <div className="number">{isWinner ? secretNumber : "?"}</div>
      </section>
    </>
  );
}
