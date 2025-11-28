import { kcContext } from "./KcContext";
import React from "react";

export default function Applications() {
    // Haal gebruikersgroepen op uit de Keycloak-context
    const userGroups: string[] = kcContext.tokenParsed?.groups?.map(g => g.replace(/^\//, "")) || [];

    // Alle clients uit de mock-context
    const apps = kcContext.realm.clients;

    // Filterlogica: Toon alleen applicaties waarvoor de gebruiker de juiste group heeft
    const visibleApps = apps.filter(app => {
        if (app.allowedGroups) {
            const matchGroup = app.allowedGroups.some(group =>
                userGroups.includes(group)
            );
            if (!matchGroup) return false;
        }
        return true;
    });

    return (
        <div style={{ marginTop: 40, borderTop: "1px solid #ddd", paddingTop: 20 }}>
            <h2 style={{ color: "#333", borderBottom: "2px solid #007bff", paddingBottom: 10 }}>
                🚀 Jouw Beschikbare Applicaties
            </h2>

            {visibleApps.length === 0 ? (
                <p style={{ fontStyle: "italic", color: "#666" }}>
                    Er zijn momenteel geen applicaties beschikbaar voor jouw account.
                </p>
            ) : (
                <div style={{ 
                    display: "grid", 
                    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
                    gap: "25px" 
                }}>
                    {visibleApps.map(a => (
                        <div 
                            key={a.clientId} 
                            style={{ 
                                border: "1px solid #e0e0e0", 
                                padding: "20px", 
                                borderRadius: "10px",
                                boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                                backgroundColor: "#ffffff"
                            }}
                        >
                            <h3 style={{ marginTop: 0, color: "#007bff" }}>{a.clientId}</h3>
                            <p style={{ fontSize: "0.9em", color: "#555" }}>
                                Toegang vereist: 
                                <b>
                                    {a.allowedGroups ? ` Groups: ${a.allowedGroups.join(', ')}` : " Algemene toegang"}
                                </b>
                            </p>
                            <a 
                                href={`/realms/${kcContext.realm.realm}/account/#/applications/${a.clientId}`}
                                style={{ 
                                    display: "inline-block", 
                                    padding: "10px 20px", 
                                    backgroundColor: "#28a745", 
                                    color: "white", 
                                    textDecoration: "none",
                                    borderRadius: "5px",
                                    fontWeight: "bold",
                                    marginTop: "10px"
                                }}
                            >
                                Start Applicatie
                            </a>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}



// import React from "react";
// import type { KcContext } from "keycloakify";

// export default function Applications({ kcContext }: { kcContext: KcContext }) {
//     const userGroups: string[] = kcContext.tokenParsed?.groups?.map(g => g.replace(/^\//, "")) || [];
//     const apps = kcContext.realm.clients;

//     const visibleApps = apps.filter(app => {
//         if (app.allowedGroups) {
//             const matchGroup = app.allowedGroups.some(group => userGroups.includes(group));
//             if (!matchGroup) return false;
//         }
//         return true;
//     });

//     return (
//         <div style={{ marginTop: 40, borderTop: "1px solid #ddd", paddingTop: 20 }}>
//             <h2>🚀 Jouw Beschikbare Applicaties</h2>
//             {visibleApps.length === 0 ? (
//                 <p style={{ fontStyle: "italic", color: "#666" }}>Er zijn momenteel geen applicaties beschikbaar voor jouw account.</p>
//             ) : (
//                 <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "25px" }}>
//                     {visibleApps.map(a => (
//                         <div key={a.clientId} style={{ border: "1px solid #e0e0e0", padding: "20px", borderRadius: "10px", boxShadow: "0 4px 8px rgba(0,0,0,0.05)", backgroundColor: "#fff" }}>
//                             <h3 style={{ marginTop: 0, color: "#007bff" }}>{a.clientId}</h3>
//                             <p style={{ fontSize: "0.9em", color: "#555" }}>
//                                 Toegang vereist: <b>{a.allowedGroups?.join(", ")}</b>
//                             </p>
//                             <a
//                                 href={`/realms/${kcContext.realm.realm}/account/#/applications/${a.clientId}`}
//                                 style={{ display: "inline-block", padding: "10px 20px", backgroundColor: "#28a745", color: "white", textDecoration: "none", borderRadius: "5px", fontWeight: "bold", marginTop: "10px" }}
//                             >
//                                 Start Applicatie
//                             </a>
//                         </div>
//                     ))}
//                 </div>
//             )}
//         </div>
//     );
// }
