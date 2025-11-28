import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import AccountApp from "./account/pages/AccountApp";
import { kcContext } from "./account/pages/KcContext"; // ✅ gebruik alleen kcContext

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        {kcContext ? (
            <AccountApp /> // ✅ AccountApp gebruikt kcContext direct
        ) : (
            <h1>No Keycloak Context</h1>
        )}
    </StrictMode>
);

// import { createRoot } from "react-dom/client";
// import { StrictMode } from "react";
// import Keycloak from "keycloak-js";
// import AccountApp from "./account/pages/AccountApp";

// // Keycloak configuratie
// const keycloak = new Keycloak({
//     url: "https://keycloak.keycloak.local/", // Keycloak URL
//     realm: "test",
//     clientId: "account"
// });

// // Initialisatie
// keycloak.init({
//     onLoad: "login-required",
//     checkLoginIframe: false // voorkomt iframe timeout lokaal
// }).then(authenticated => {
//     if (!authenticated) {
//         window.location.reload();
//         return;
//     }

//     // Adapted kcContext voor je app
//     const adaptedKcContext = {
//         tokenParsed: keycloak.tokenParsed,
//         realm: {
//             realm: "my-keycloak-realm",
//             clients: [
//                 { clientId: "my-app", allowedGroups: ["basic_users"] },
//                 { clientId: "dashboard", allowedGroups: ["admins"] },
//                 { clientId: "finance-tool", allowedGroups: ["finance"] }
//             ]
//         }
//     };

//     createRoot(document.getElementById("root")!).render(
//         <StrictMode>
//             <AccountApp kcContext={adaptedKcContext} />
//         </StrictMode>
//     );
// });
