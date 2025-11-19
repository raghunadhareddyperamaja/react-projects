import logo from './logo.svg';
import './App.css';
import Student from './components/Student';

function App() {
  return (
    <div className="App">
      <Student name="Raghu" course="Java"/>
      <Student name="Nadha" course="Python"/>
      <Student name="Reddy" course="SQL"/>
    </div>
  );
}

export default App;
