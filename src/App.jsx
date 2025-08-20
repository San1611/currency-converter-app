import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ExchangeRate from './forms/ExchangeRate';

function App() {
  return (
    <div className="App">
      <Navbar />
      <ExchangeRate />
      
      <Footer />
    </div>
  );
}

export default App;
