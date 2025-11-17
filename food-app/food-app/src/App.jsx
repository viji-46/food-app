import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Homepage } from "./pages/home-page";

export const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
      </Routes>
    </Router>
  );
};
