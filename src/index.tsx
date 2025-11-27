// src/index.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import AccountHome from "./keycloak-theme/account/AccountHome";
import Applications from "./keycloak-theme/account/applications";
import { kcContext } from "./kcContext";

function App() {
    return (
        <div style={{ padding: 20, fontFamily: "Arial, Helvetica, sans-serif" }}>
            <h1>Custom Account Console (local mock)</h1>
            <p>Ingelogd als: <b>{kcContext.tokenParsed.preferred_username}</b></p>

            <AccountHome />
            <Applications />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(<App />);
