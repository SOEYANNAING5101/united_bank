import { StrictMode} from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ClerkProvider } from "@clerk/clerk-react";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
  </StrictMode>,
);
const splash = document.getElementById("splash");
if (splash) {
  const wait = Math.max(0, 500 - performance.now()); 
  setTimeout(() => {
    splash.style.opacity = "0";                       
    setTimeout(() => splash.remove(), 300);            
  }, wait);
}
