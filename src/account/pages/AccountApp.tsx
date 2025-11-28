import React from "react";
import { kcContext } from "./KcContext";
import AccountHome from "./AccountHome";
import Applications from "./applications";

export default function AccountApp() {
    return (
        <div style={{ padding: 20, fontFamily: "sans-serif" }}>
            <h1>Custom Account Console (local mock)</h1>
            <p>Ingelogd als: {kcContext.tokenParsed?.preferred_username ?? "demo-user"}</p>

            <AccountHome />
            <Applications />
        </div>
    );
}

// import React from "react";
// import Applications from "./applications";
// import AccountHome from "./AccountHome";
// import type { KcContext } from "keycloakify";

// export default function AccountApp({ kcContext }: { kcContext: KcContext }) {
//     return (
//         <div style={{ padding: 20, fontFamily: "sans-serif" }}>
//             <h1>Custom Account Console</h1>
//             <p>Ingelogd als: {kcContext.tokenParsed?.preferred_username}</p>

//             <AccountHome />
//             <Applications kcContext={kcContext} />
//         </div>
//     );
// }
