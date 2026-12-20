
 
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
 
import Sidebar from './components/Sidebar';
 
import 'bootstrap/dist/css/bootstrap.min.css';
 
import { Routes,Route } from 'react-router-dom';
import NotFound from './components/NotFound';
 
 
import Games from './components/Games';
import Authors from './components/Authors';
import Reviews from './components/Reviews';

function App() {

  return (
    <div className="App">

      {/* Full Height Sidebar */}
      <Sidebar />

      {/* Right Side Application Layout */}
      <div className="app-main">

        <Header />

        {/* Content Area */}
        <div className="main-layout">

          <div className="content">

            <Routes>
              <Route path="/" element={<Games />} />
              <Route path="/authors" element={<Authors />} />
              <Route path="/reviews" element={<Reviews />} />           
              <Route path="*" element={<NotFound />} />
            </Routes>

          </div>

        </div>

        <Footer />

      </div>

    </div>
  );
}

export default App;
