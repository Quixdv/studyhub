import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AppProvider } from "./context/AppContext";
import { Toaster } from "./components/ui/toaster";
import MainApp from "./pages/MainApp";
import UILab from "./pages/UILab";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <Toaster />
          <Routes>
            <Route path="/" element={<MainApp />} />
            <Route path="/ui-lab" element={<UILab />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;