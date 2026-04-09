import { createContext, useContext } from 'react';

/**
 * Shared Context and Hook to ensure React Fast Refresh compatibility.
 * By putting these in a non-component file, we avoid mixing components 
 * and regular function exports which breaks Vite's Fast Refresh.
 */
export const UserContext = createContext();

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
