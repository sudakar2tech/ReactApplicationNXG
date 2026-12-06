function Score({ score, total, onRestart }) {
  const percent = Math.round((score / total) * 100);

  return (
    <div className="text-center">
      <h2>Results</h2>
      <h4 className="mt-3">
        Your score: {score} / {total}
      </h4>
      <p className="text-secondary">{percent}% correct</p>
      <button className="btn btn-outline-light mt-2" onClick={onRestart}>
        TRY AGAIN
      </button>
    </div>
  );
}

export default Score;
