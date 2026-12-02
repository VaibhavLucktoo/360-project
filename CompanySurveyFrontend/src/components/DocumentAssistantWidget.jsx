import { useEffect, useRef } from "react";
import { useAuth } from "../context/useAuth";

const WIDGET_ID = "document-widget-5394b005-20c9-48d8-8879-c74ef3c8fcd3";
const LOADER_ID = "document-assistant-widget-loader";

export default function DocumentAssistantWidget() {
    const { user, loading } = useAuth();
    const authenticated = Boolean(user) && !loading;
    const authenticatedRef = useRef(authenticated);

    useEffect(() => {
        authenticatedRef.current = authenticated;

        const widget = document.getElementById(WIDGET_ID);
        if (!authenticated) {
            widget?.style.setProperty("display", "none");
            return;
        }

        if (widget) {
            widget.style.removeProperty("display");
            return;
        }

        if (document.getElementById(LOADER_ID)) return;

        const script = document.createElement("script");
        script.id = LOADER_ID;
        script.src = "https://ai-chatbot-rag-njyf.onrender.com/widget-assets/loader.js";
        script.dataset.widget = "5394b005-20c9-48d8-8879-c74ef3c8fcd3";
        script.dataset.title = "Document Assistant";
        script.dataset.color = "#2563eb";
        script.dataset.position = "right";
        script.defer = true;
        script.addEventListener("load", () => {
            if (!authenticatedRef.current) {
                document.getElementById(WIDGET_ID)?.style.setProperty("display", "none");
            }
        }, { once: true });
        script.addEventListener("error", () => {
            console.error("Failed to load the document assistant widget.");
            script.remove();
        }, { once: true });
        document.body.appendChild(script);
    }, [authenticated]);

    return null;
}
