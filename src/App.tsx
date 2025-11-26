import { BrowserRouter, Routes, Route } from "react-router-dom";
import { EnokiProvider } from "./providers/EnokiProvider";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  return (
    <EnokiProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </EnokiProvider>
  );
}

export default App;

