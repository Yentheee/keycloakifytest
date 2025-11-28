// KcContext.ts
export const kcContext = {
    tokenParsed: {
        preferred_username: "basic_user",
        groups: ["/finance", "/admins"] // let op: groepen komen met '/' van Keycloak
    },
    realm: {
        realm: "my-keycloak-realm",
        clients: [
            { clientId: "my-app", allowedGroups: ["basic_users"] },
            { clientId: "dashboard", allowedGroups: ["admins"] },
            { clientId: "finance-tool", allowedGroups: ["finance"] }
        ]
    }
};


// import type { KcContext } from "keycloakify";

// // Voor productie kun je dit weghalen; Keycloak injecteert dit automatisch
// export const kcContext: KcContext = {
//     tokenParsed: {
//         preferred_username: "finance_user",
//         groups: ["/finance"], // Keycloak geeft groepen als "/groupName"
//     },
//     realm: {
//         realm: "my-keycloak-realm",
//         clients: [
//             { clientId: "my-app", allowedGroups: ["basic_users"] },
//             { clientId: "dashboard", allowedGroups: ["admins"] },
//             { clientId: "finance-tool", allowedGroups: ["finance"] }
//         ]
//     }
// } as any; // type assertion voor testdoeleinden
