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

function App() {
  const docs = [
    { uri: "/resume.docx" }, // Loads from public/sample.pdf
  ];
  return (
    <div className="App">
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
        <li>       <Link to="/about">About</Link>       </li>
        <li>       <Link to="/contact">Contact</Link>       </li>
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
