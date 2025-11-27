export const kcContext = {
    tokenParsed: {
        preferred_username: "demo-user",
        realm_access: { roles: ["basic_user"] },
        attributes: { department: "finance" }
    },
    realm: {
        // VOEG DIT TOE:
        realm: "my-keycloak-realm", // Naam van de realm voor de URL
        
        clients: [
            { clientId: "my-app", allowedRoles: ["basic_user", "admin"] },
            { clientId: "dashboard", allowedRoles: ["admin"] },
            { clientId: "finance-tool", allowedAttributes: [{ key: "department", value: "finance" }] }
        ]
    }
};