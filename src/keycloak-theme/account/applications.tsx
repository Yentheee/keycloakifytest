import { kcContext } from "../../kcContext";
import React from "react";

export default function Applications() {
    // Haal gebruikersdata op uit de Keycloak-context
    const userRoles = kcContext.tokenParsed?.realm_access?.roles || [];
    const userAttributes = kcContext.tokenParsed?.attributes as Record<string, string> || {};

    // Alle clients uit de mock-context
    const apps = kcContext.realm.clients;

    // Filterlogica: Toon alleen applicaties waar de gebruiker de juiste rol/attributen voor heeft
    const visibleApps = apps.filter(app => {
        // 1. Controleer Rollen
        if (app.allowedRoles) {
            const matchRole = app.allowedRoles.some((role: string) =>
                userRoles.includes(role)
            );
            if (!matchRole) return false;
        }

        // 2. Controleer Attributen
        if (app.allowedAttributes) {
            const matchAttr = app.allowedAttributes.every(
                (attr: { key: string; value: string }) =>
                    userAttributes[attr.key] === attr.value
            );
            if (!matchAttr) return false;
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
                // Roostersysteem (CSS Grid) voor een kaartweergave
                <div style={{ 
                    display: "grid", 
                    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", // Responsief rooster
                    gap: "25px" 
                }}>
                    {visibleApps.map((a) => (
                        // Kaart-element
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
                                    {a.allowedRoles ? ` Rollen: ${a.allowedRoles.join(', ')}` : " Algemene toegang"}
                                </b>
                            </p>
                            
                            {/* Oplossing voor de ESLint waarschuwing: Gebruik een echte URL of een Button */}
                            <a 
                                href={`/realms/${kcContext.realm.realm}/account/#/applications/${a.clientId}`} // Voorbeeld van een dynamische, geldige URL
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