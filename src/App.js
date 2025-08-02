import './App.css';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
function App() {
  console.log("App component rendered");
  
  return (
        <>
        <Header/>
          <Main/>
          <Footer/>
        </>
          
  );
}





export default App;
