import Options from './Options';

function Question({question,number,total,selected,onSelect, onSubmit}){
    const submit =(e)=>{
        e.preventDefault();
        if(selected){
            onSubmit();
        }
}
return(
     <div>
      <h3>
        Question {number} <small className="text-secondary">of {total}</small>
      </h3>
      <h5 className="mt-2">{question.question}</h5>
      <form onSubmit={submit} className="mt-3">
        <Options options={question.options} selected={selected} onChange={onSelect} />
        <button type="submit" className="btn btn-primary mt-3" disabled={!selected}>
          {number === total ? "FINISH" : "SUBMIT"}
        </button>
      </form>
    </div>
);
}

export default Question;