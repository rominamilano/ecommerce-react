import { Navigator, Sidebar } from "./layout"
import { useGlobalContext } from "./context/context"
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Sale from './pages/Sale';
import Contact from './pages/Contact';
import About from './pages/About';

function App() {
  const { state } = useGlobalContext()

  return (

    <div className="App">
      <Navigator />
      <Sidebar isShowing={state.showSidebar} />
      <Routes>
        {/* Define routes with a path and the element to render */}
        <Route path="/" element={<Home />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
