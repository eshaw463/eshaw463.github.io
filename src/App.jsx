import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Socials from "./pages/Socials";
import Photos from "./pages/Photos";
import 'bootstrap/dist/css/bootstrap.min.css';

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Sidebar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/socials" element={<Socials />} />
                <Route path="/photos" element={<Photos />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;