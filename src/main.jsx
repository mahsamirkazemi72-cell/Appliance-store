import { createRoot } from "react-dom/client";
import "./styles.css";
import App from "./App";

/* StrictMode is left off on purpose: it would create the WebGL renderer twice in development. */
createRoot(document.getElementById("root")).render(<App />);
