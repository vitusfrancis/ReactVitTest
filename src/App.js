import logo from './logo.svg';
import './App.css';
import ProfileCard from "./ProfileCard";
import Counter from './Counter';

function App() {
  const name="Vitus";
  const age=34;
  return (
    <div className="App">
      <Counter/>
      <header className="App-header">
        <div>
          <h1>Hello {name}!</h1>
          <h2>Age: {age}</h2>
          <p>2+2 ={2+2}</p>
        </div>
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
          Learn React123556
        </a>
      </header>

      <div>
      <h1>My Friends</h1>
      <ProfileCard name="Claudia" role="Designer" city="Hyderabad" />
      <ProfileCard name="Conall" role="Engineer" city="Atlanta" />
    </div>
    </div>
  );
}

export default App;
