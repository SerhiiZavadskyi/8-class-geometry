import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "./styles.css";
import App from "./App";

// Preserve previously shared lesson URLs without adding another history entry.
const url = new URL(window.location.href);
if (url.searchParams.get("lesson") === "right-triangle-similarity") {
  url.hash ||= "/right-triangle-similarity";
  url.searchParams.delete("lesson");
  window.history.replaceState(null, "", url);
}

createRoot(document.getElementById("root")).render(<App />);
