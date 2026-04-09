/**
 * PURPOSE: Centralized API communication layer for the Student Course Management System.
 * ALGORITHMS: Promise-based fetch abstraction; Dynamic header injection for JWT security; Standardized response processing.
 * PROS: Decouples UI from API implementation; Simplifies error handling; Enhances code reusability across modules.
 */
const BASE_URL = import.meta.env.VITE_API_BASE || '';

const processResponse = async (response) => {
    if (response.status === 401 || response.status === 403) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        throw new Error('Authentication failure. Redirecting...');
    }
    if (!response.ok) {
        const errorDetail = await response.json().catch(() => ({}));
        throw new Error(errorDetail.message || `API Error: ${response.status}`);
    }
    return response.json();
};

const secureHeaders = () => {
    const activeToken = localStorage.getItem('token');
    return activeToken ? { 'Authorization': `Bearer ${activeToken}` } : {};
};

export const apiService = {
    // Auth
    async authenticateStudent(credentials) {
        const resp = await fetch(`${BASE_URL}/auth/student/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });
        return processResponse(resp);
    },

    async authenticateAdmin(credentials) {
        const resp = await fetch(`${BASE_URL}/auth/admin/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });
        return processResponse(resp);
    },

    async fetchCurrentUser() {
        const resp = await fetch(`${BASE_URL}/auth/me`, {
            headers: { ...secureHeaders() }
        });
        return processResponse(resp);
    },

    async removeStudentRecord(studentId) {
        const resp = await fetch(`${BASE_URL}/student/delete/${studentId}`, {
            method: 'DELETE',
            headers: { ...secureHeaders() }
        });
        return resp.text();
    },

    async createAdminAccount(adminData) {
        const resp = await fetch(`${BASE_URL}/admin/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(adminData)
        });
        return processResponse(resp);
    },

    // Students
    async onboardStudent(studentData) {
        const resp = await fetch(`${BASE_URL}/student/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
        });
        return processResponse(resp);
    },

    async fetchAllStudents() {
        const resp = await fetch(`${BASE_URL}/student/all`, {
            headers: { ...secureHeaders() }
        });
        return processResponse(resp);
    },

    // Courses
    async fetchCatalog() {
        const resp = await fetch(`${BASE_URL}/course/all`, {
            headers: { ...secureHeaders() }
        });
        return processResponse(resp);
    },

    async saveNewCourse(courseData) {
        const resp = await fetch(`${BASE_URL}/course/add`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                ...secureHeaders()
            },
            body: JSON.stringify(courseData)
        });
        return processResponse(resp);
    },

    async archiveCourse(courseId) {
        const resp = await fetch(`${BASE_URL}/course/delete/${courseId}`, {
            method: 'DELETE',
            headers: { ...secureHeaders() }
        });
        if (!resp.ok) throw new Error('Action failed');
        return resp.text();
    },

    // Enrollments
    async registerForCourse(studentId, courseId) {
        const resp = await fetch(`${BASE_URL}/enrollment/add?studentId=${studentId}&courseId=${courseId}`, {
            method: 'POST',
            headers: { ...secureHeaders() }
        });
        if (!resp.ok) throw new Error('Enrollment phase failed');
        return resp.text();
    },

    async fetchStudentEnrollments(studentId) {
        if (!studentId) return [];
        const resp = await fetch(`${BASE_URL}/enrollment/list?studentId=${studentId}`, {
            headers: { ...secureHeaders() }
        });
        return processResponse(resp);
    },

    // Utilities
    async validateCourseSchedule(studentId, courseInfo) {
        const resp = await fetch(`${BASE_URL}/schedule/check?studentId=${studentId}`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                ...secureHeaders()
            },
            body: JSON.stringify(courseInfo)
        });
        if (!resp.ok) throw new Error('Availability check encountered issues');
        return resp.text();
    },

    getSocialAuthLink() {
        return `${BASE_URL}/oauth2/authorization/google`;
    }
};
