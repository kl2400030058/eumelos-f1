/**
 * PURPOSE: Custom React hook for academic course data management and state.
 * ALGORITHMS: Effect-driven catalog fetching; Centralized error and loading state propagation.
 * PROS: Simplifies course data access across components; Encapsulates API complexity; Reactive UI updates on data changes.
 */
import { useState, useCallback } from 'react';
import { apiService } from '../services/apiService';

export const useCourses = () => {
    const [catalog, setCatalog] = useState([]);
    const [enrolled, setEnrolled] = useState([]);
    const [operationLoading, setOperationLoading] = useState(false);
    const [syncTime, setSyncTime] = useState(null);

    const refreshCatalog = useCallback(async () => {
        setOperationLoading(true);
        try {
            const data = await apiService.fetchCatalog();
            // Data transformation: clone and sort by name
            const transformed = [...data].sort((a, b) => a.courseName.localeCompare(b.courseName));
            setCatalog(transformed);
            setSyncTime(new Date().toLocaleTimeString());
        } catch (error) {
            console.error("Catalog sync error:", error);
        } finally {
            setOperationLoading(false);
        }
    }, []);

    const fetchMyEnrollments = useCallback(async (sid) => {
        setOperationLoading(true);
        try {
            const data = await apiService.fetchStudentEnrollments(sid);
            setEnrolled(data || []);
        } catch (error) {
            console.error("Enrollment fetch error:", error);
        } finally {
            setOperationLoading(false);
        }
    }, []);

    const enrollInUnit = async (sid, cid) => {
        setOperationLoading(true);
        try {
            await apiService.registerForCourse(sid, cid);
            await fetchMyEnrollments(sid);
            return { success: true };
        } catch (error) {
            return { success: false, message: error.message };
        } finally {
            setOperationLoading(false);
        }
    };

    const dropCourse = async (cid) => {
        setOperationLoading(true);
        try {
            await apiService.archiveCourse(cid);
            await refreshCatalog();
            return { success: true };
        } catch (error) {
            return { success: false, message: error.message };
        } finally {
            setOperationLoading(false);
        }
    };

    const createUnit = async (payload) => {
        setOperationLoading(true);
        try {
            const newUnit = await apiService.saveNewCourse(payload);
            setCatalog(prev => [...prev, newUnit]);
            return { success: true };
        } catch (error) {
            return { success: false, message: error.message };
        } finally {
            setOperationLoading(false);
        }
    };

    return {
        catalog,
        enrolled,
        operationLoading,
        syncTime,
        refreshCatalog,
        fetchMyEnrollments,
        enrollInUnit,
        dropCourse,
        createUnit
    };
};
