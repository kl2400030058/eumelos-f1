/**
 * Eumelos.AI - UI Utility Functions
 * These are shared helpers for the frontend dashboard components.
 */

/**
 * Formats a 24-hour time string (HH:MM:SS or HH:MM) to a human-readable 12-hour format with AM/PM.
 */
export function formatTo12Hour(time24) {
    if (!time24) return '';
    const [hour, minute] = time24.split(":");
    let h = parseInt(hour, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12;
    h = h ? h : 12; // Convert 0 to 12
    return `${h}:${minute} ${ampm}`;
}

/**
 * Converts a time string (HH:MM) into minutes for numerical comparison.
 */
export function toMinutes(time) {
    if (!time) return 0;
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
}

/**
 * Helper to get the full names of days based on a shorthand or binary string.
 */
export const getTargetDays = (dayString) => {
    if (!dayString) return [];
    
    // Support for binary strings like '110000' (Mon-Sat)
    if (/^[01]{6}$/.test(dayString)) {
        const fullDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return fullDays.filter((_, idx) => dayString.charAt(idx) === '1');
    }

    if (dayString === 'Mon-Fri') return ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    
    let targetDays = [];
    if (dayString.includes('Mon')) targetDays.push('Monday');
    if (dayString.includes('Tue')) targetDays.push('Tuesday');
    if (dayString.includes('Wed')) targetDays.push('Wednesday');
    if (dayString.includes('Thu')) targetDays.push('Thursday');
    if (dayString.includes('Fri')) targetDays.push('Friday');
    return targetDays;
};

/**
 * Frontend conflict checker (optional secondary validation).
 */
export function hasConflict(newCourse, enrolledCourses) {
    const newStart = toMinutes(newCourse.startTime);
    const newEnd = toMinutes(newCourse.endTime);
    const newDays = getTargetDays(newCourse.days || newCourse.day);

    return enrolledCourses.some(e => {
        const course = e.course || e; // Support both enrollment objects and course objects
        const existingDays = getTargetDays(course.days || course.day);

        const shareDay = newDays.some(day => existingDays.includes(day));
        if (!shareDay) return false;

        const existingStart = toMinutes(course.startTime);
        const existingEnd = toMinutes(course.endTime);

        return newStart < existingEnd && newEnd > existingStart;
    });
}
