import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Home from './components/Home';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/about">AboutUs</Link></li>
        <li><Link to="/contact">ContactUs</Link></li>
      </ul>
      <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="/services" element={<Services></Services>}></Route>
      <Route path="/about" element={<AboutUs></AboutUs>}></Route>
      <Route path="/contact" element={<ContactUs></ContactUs>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
