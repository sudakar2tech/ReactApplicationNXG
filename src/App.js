import logo from './logo.svg';
import './App.css';
import Classcomponent from './Classcomponent';
import DocViewer, { DocViewerRenderers } from "@iamjariwala/react-doc-viewer";
import "@iamjariwala/react-doc-viewer/dist/index.css";
import Todo from './todo';
import Reactcoll from './Reactcoll';
import Reactfruit from './Reactfruit';
import Reactfetch from './Reactfetch';
import Reactfetchfakapi from './Reactfetchfakapi';
import ReactForm from './ReactForm';
import ReactProp from './ReactProp';
import Reactstate from './Reactstate';
import Reactstatearray from './Reactstatearray';
import Reactupdate from './Reactupdate';
import Reactusestate from './Reactusestate';
import {BrowserRouter , Route , Link, Switch} from 'react-router-dom';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Question from './Question';
import Options from './Options';
import Score from './Score';
import { useState } from 'react';
import  questionBank  from './questionbank';

function App() {
  const docs = [
    { uri: "/resume.docx" }, // Loads from public/sample.pdf
  ];
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
 
    const handleSubmit = () => {
    if (selected === questionBank[current].answer) {
      setScore((s) => s + 1);
    }
    if (current + 1 < questionBank.length) {
      setCurrent(current + 1);
      setSelected("");
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected("");
    setScore(0);
    setFinished(false);
  };
  
  return (
    <div className="App">

      <h1 className="app-title">QUIZ APP</h1>
      <div className="quiz-card">
        {finished ? (
          <Score score={score} total={questionBank.length} onRestart={restart} />
        ) : (
          <Question
            question={questionBank[current]}
            number={current + 1}
            total={questionBank.length}
            selected={selected}
            onSelect={setSelected}
            onSubmit={handleSubmit}
          />
        )}
      </div>



      <h1>Function Component</h1>
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>

      
      <div style={{ height: "100vh" }}>
      <DocViewer documents={docs} pluginRenderers={DocViewerRenderers} />
    </div>
    <Mark />
      <Todo />
      <Reactcoll />
      <Reactfruit />
      <Reactfetch />
      <Reactfetchfakapi />
      <ReactForm />
      <ReactProp/>
      <Reactstate />
      <Reactstatearray />
      <Reactupdate />
      <Reactusestate />

     <BrowserRouter>
     <nav>
       <ul>
        <li>      <Link to="/">Home</Link>       </li>
        <li>       <Link to="/About">About</Link>       </li>
        <li>       <Link to="/Contact">Contact</Link>       </li>
      </ul>
     </nav>
     <Switch>
         <Route exact path="/">  <Home />   </Route>
      <Route path="/about">       <About />   </Route>
        <Route path="/contact">       <Contact />   </Route>


     </Switch>
     
     </BrowserRouter>


     <Classcomponent />
    </div>
  );
}
function Mark()
{
  return(
    <div>
      <h1>Score: 100</h1>
    </div>
  );
}



export default App;
