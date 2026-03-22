// BrowserRouter — wraps everything, watches the URL
// Routes — container for all your Route definitions
// Route — maps a URL path to a component
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* :id is a URL parameter — it can be any value like 1, 2, 3 */}
        <Route path="/post/:id" element={<PostDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;