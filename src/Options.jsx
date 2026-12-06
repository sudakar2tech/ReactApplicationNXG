function Options({ options , selected, onChange}) {
  return (
    <div>
      <h2>Options</h2>
      <p>This is the Options component.</p>

      {options.map((option)=>(
        <div key={option} className="form-check mb-2">
            <input
                type="radio"
                id={'opt-${option}'}
                name="option"
                value={option}
                checked={selected === option}
                onChange={(e) => onChange(e.target.value)}
                className="form-check-input"
            />
            <label className="form-check-label" htmlFor={option}>
                {option}
            </label>
        </div>
      ))}
    </div>
  );
}

export default Options;