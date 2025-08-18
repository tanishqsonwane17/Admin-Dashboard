// App.jsx
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import BlogPost from './pages/BlogPost'
import Navbar from "./components/NavBar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<BlogPost />} />
      </Routes>
    </BrowserRouter>
  );
}
