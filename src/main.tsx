import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Dynamically load Google Analytics if VITE_GA_ID is provided
const GA_ID = import.meta.env.VITE_GA_ID as string | undefined;
if (GA_ID) {
	const script = document.createElement("script");
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
	document.head.appendChild(script);

	const inline = document.createElement("script");
	inline.textContent = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}');`;
	document.head.appendChild(inline);
}

createRoot(document.getElementById("root")!).render(<App />);
