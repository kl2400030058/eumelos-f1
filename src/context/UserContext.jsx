/**
 * UserContext: Bridge for legacy imports.
 * Moving actual logic to user-auth.js and Provider to UserProvider.jsx
 * This file no longer exports any React Components to satisfy Vite Fast Refresh.
 */
export { useUser } from './user-auth';
