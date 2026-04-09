import React from 'react';
import './ApiDocs.css';

const apiModules = [
  {
    title: '1. Authentication',
    endpoints: [
      {
        method: 'POST',
        path: '/auth/admin/login',
        description: 'Authenticates an admin user and returns an access token.',
        body: '{\n  "email": "admin@gmail.com",\n  "password": "admin123"\n}',
        response: '{\n  "token": "bearer-token-string",\n  "role": "ADMIN"\n}'
      },
      {
        method: 'POST',
        path: '/auth/student/login',
        description: 'Authenticates a student user and returns a token.',
        body: '{\n  "email": "test@gmail.com",\n  "password": "1234",\n  "captchaToken": "dummy"\n}',
        response: '{\n  "token": "bearer-token-string",\n  "studentId": 1\n}'
      },
      {
        method: 'GET',
        path: '/auth/me',
        description: 'Returns details of the currently authenticated user.',
        body: 'Authorization Header Required',
        response: '{\n  "id": 1,\n  "email": "test@gmail.com",\n  "role": "STUDENT"\n}'
      }
    ]
  },
  {
    title: '2. Student Management',
    endpoints: [
      {
        method: 'POST',
        path: '/student/add',
        description: 'Creates a new student record.',
        body: '{\n  "name": "test",\n  "email": "test@gmail.com",\n  "password": "1234",\n  "rollno": "21CS001"\n}',
        response: '201 Created'
      },
      {
        method: 'GET',
        path: '/student/all',
        description: 'Fetches the list of all students.',
        body: 'None',
        response: '[\n  { "id": 1, "name": "test", "rollno": "21CS001" }\n]'
      },
      {
        method: 'DELETE',
        path: '/student/delete/:id',
        description: 'Deletes a student by ID.',
        body: 'Path Parameter: id',
        response: '"Student deleted successfully"'
      }
    ]
  },
  {
    title: '3. Course Management',
    endpoints: [
      {
        method: 'GET',
        path: '/course/all',
        description: 'Fetches all available courses.',
        body: 'None',
        response: '[\n  { "id": 1, "courseName": "Mathematics", "courseCode": "MATH101" }\n]'
      },
      {
        method: 'POST',
        path: '/course/add',
        description: 'Creates a new course.',
        body: '{\n  "courseName": "Mathematics",\n  "courseCode": "MATH101"\n}',
        response: '201 Created'
      },
      {
        method: 'DELETE',
        path: '/course/delete/:id',
        description: 'Deletes a course by ID.',
        body: 'Path Parameter: id',
        response: '"Course deleted successfully"'
      }
    ]
  },
  {
    title: '4. Enrollment Management',
    endpoints: [
      {
        method: 'POST',
        path: '/enrollment/add',
        description: 'Enrolls a student into a course.',
        body: '{\n  "studentId": "...",\n  "courseId": "..."\n}',
        response: '"Enrolled successfully"'
      },
      {
        method: 'GET',
        path: '/enrollment/list',
        description: 'Returns all enrollment records.',
        body: 'None',
        response: '[List of Enrollments]'
      }
    ]
  },
  {
    title: '5. Schedule Module',
    endpoints: [
      {
        method: 'POST',
        path: '/schedule/check',
        description: 'Checks the schedule details for a given student.',
        body: '{\n  "studentId": "..."\n}',
        response: '{ "status": "No Conflicts", "details": [...] }'
      }
    ]
  }
];

const ApiDocs = () => {
  return (
    <div className="api-docs-container">
      <header className="docs-header">
        <h1>Eumelos API</h1>
        <div className="docs-meta info-card">
          <p><strong>Base URL:</strong> <code>{'{'}{'{'}baseUrl{'}'}{'}'}</code></p>
          <p><strong>Authentication:</strong> Bearer token required in Authorization header.</p>
          <p><strong>Format:</strong> <code>Authorization: Bearer {'{'}token{'}'}</code></p>
        </div>
        <p className="docs-intro">
          This documentation provides a reference for faculty review of project progress. 
          The Eumelos API supports Authentication, Student/Course management, and Enrollment workflows.
        </p>
      </header>
      
      <div className="docs-content">
        {apiModules.map((module, mIdx) => (
          <section key={mIdx} className="module-section">
            <h2 className="module-title">{module.title}</h2>
            <div className="endpoint-list">
              {module.endpoints.map((endpoint, eIdx) => (
                <div key={eIdx} className="glass-panel endpoint-card">
                  <div className="endpoint-header">
                    <span className={`method-badge method-${endpoint.method.toLowerCase()}`}>
                      {endpoint.method}
                    </span>
                    <h3 className="endpoint-path">{endpoint.path}</h3>
                  </div>
                  <p className="endpoint-desc">{endpoint.description}</p>
                  <div className="code-split">
                    <div className="code-block">
                      <h4>Request</h4>
                      <pre><code>{endpoint.body}</code></pre>
                    </div>
                    <div className="code-block">
                      <h4>Response</h4>
                      <pre><code>{endpoint.response}</code></pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <footer className="docs-footer">
        <div className="progress-summary info-card">
          <h2>Current Progress Summary</h2>
          <ul>
            <li>Admin & Student authentication implemented.</li>
            <li>Student record creation, listing, and deletion completed.</li>
            <li>Course & Enrollment management modules fully integrated.</li>
            <li>Schedule conflict checking logic operational.</li>
          </ul>
          <p className="postman-note">
            <em>Testing Work:</em> Status code validation, token extraction, and result structure verification 
            have been automated in the Postman collection.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ApiDocs;

