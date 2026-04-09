/**
 * PURPOSE: Custom React hook for student management and profile state.
 * ALGORITHMS: Async effect hooks for student listing; State-driven loading indicators.
 * PROS: Encapsulates student data lifecycle; Reusable across management and profile views; Simplifies UI-side state logic.
 */
import { useState, useCallback } from 'react';
import { apiService } from '../services/apiService';

export const useStudents = () => {
    const [directory, setDirectory] = useState([]);
    const [isFetching, setIsFetching] = useState(false);

    const pullStudentData = useCallback(async () => {
        setIsFetching(true);
        try {
            const list = await apiService.fetchAllStudents();
            // Optional data transformation: Add labels or status
            const mapped = list.map(s => ({ ...s, displayName: `${s.firstName || ''} ${s.lastName || ''}`.trim() }));
            setDirectory(mapped);
        } catch (error) {
            console.error("Student sync error:", error);
        } finally {
            setIsFetching(false);
        }
    }, []);

    const purgeStudent = async (id) => {
        try {
            await apiService.removeStudentRecord(id);
            setDirectory(prev => prev.filter(s => s.id !== id));
            return true;
        } catch (error) {
            console.error("Removal failed:", error);
            return false;
        }
    };

    return {
        directory,
        isFetching,
        pullStudentData,
        purgeStudent
    };
};
