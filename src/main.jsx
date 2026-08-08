import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { MyProvider } from "./context/MyContext.jsx";
import { ToastContainer } from "react-toastify";
import { ThemeProvider } from "./context/ThemeContext";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <MyProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
      <ToastContainer />
    </MyProvider>
  </BrowserRouter>,
);
