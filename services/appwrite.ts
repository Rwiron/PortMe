
import { Client, Account, Databases, Storage, ID, Query } from 'appwrite';

// Initialize the Appwrite Client
export const client = new Client();

// Changed to global endpoint to prevent region-mismatch errors
const ENDPOINT = 'https://cloud.appwrite.io/v1';

// SECURITY NOTE: Use your PROJECT ID found in Appwrite Console -> Settings.
const PROJECT_ID = process.env.APPWRITE_PROJECT_ID || 'YOUR_PROJECT_ID_HERE'; 

// CONFIGURATION: Update these with your actual Appwrite IDs
export const APPWRITE_CONFIG = {
    DATABASE_ID: 'portfolio_db', // Create a database named 'portfolio_db' or put ID here
    COLLECTIONS: {
        PROJECTS: 'projects', // Create collection 'projects'
        SKILLS: 'skills',     // Create collection 'skills'
        EXPERIENCE: 'experience' // Create collection 'experience'
    }
};

// Helper to check if Appwrite is properly configured
const isConfigured = () => PROJECT_ID !== 'YOUR_PROJECT_ID_HERE';

if (isConfigured()) {
    client
        .setEndpoint(ENDPOINT)
        .setProject(PROJECT_ID);
}

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

// --- Auth Helpers ---

export const login = async (email: string, password: string) => {
    if (!isConfigured()) throw new Error("Appwrite Project ID is not configured in services/appwrite.ts");
    try {
        return await account.createEmailPasswordSession(email, password);
    } catch (error) {
        console.error("Login error:", error);
        throw error;
    }
};

export const logout = async () => {
    if (!isConfigured()) return;
    try {
        return await account.deleteSession('current');
    } catch (error) {
        console.error("Logout error:", error);
        throw error;
    }
};

export const getCurrentUser = async () => {
    if (!isConfigured()) return null;
    try {
        return await account.get();
    } catch (error) {
        return null;
    }
};

// --- Database Helpers ---

export const getDocuments = async (collectionId: string) => {
    // If not configured, return empty array to trigger fallback to static data silently
    if (!isConfigured()) {
        return [];
    }

    try {
        const response = await databases.listDocuments(
            APPWRITE_CONFIG.DATABASE_ID,
            collectionId
        );
        return response.documents;
    } catch (error) {
        // Downgrade to warn to avoid scary red console errors if API is unreachable or unconfigured
        console.warn(`[Appwrite] Failed to fetch ${collectionId} (using static data). Error:`, error);
        return [];
    }
};

export const createDocument = async (collectionId: string, data: any) => {
    if (!isConfigured()) throw new Error("Appwrite not configured");
    try {
        return await databases.createDocument(
            APPWRITE_CONFIG.DATABASE_ID,
            collectionId,
            ID.unique(),
            data
        );
    } catch (error) {
        console.error(`Error creating document in ${collectionId}:`, error);
        throw error;
    }
};

export const deleteDocument = async (collectionId: string, documentId: string) => {
    if (!isConfigured()) throw new Error("Appwrite not configured");
    try {
        await databases.deleteDocument(
            APPWRITE_CONFIG.DATABASE_ID,
            collectionId,
            documentId
        );
    } catch (error) {
        console.error(`Error deleting document ${documentId}:`, error);
        throw error;
    }
};
