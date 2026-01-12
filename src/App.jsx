import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Main from "./components/main";
import "./assets/PlusJakarta/importFont.css";

export default function App() {
  return (
    <Router basename="/zenapps">
      <Routes>
        <Route path="/*" element={<Main />} />
      </Routes>
    </Router>
  );
}