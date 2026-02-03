export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4">🚀 MERN Course Platform</h1>
          <p className="text-xl text-slate-300">
            A complete, production-ready full-stack application with MongoDB, Express, React, and Node.js
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-slate-700 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4">📁 Project Structure</h2>
            <pre className="bg-black p-4 rounded text-sm overflow-x-auto mb-4">
{`project-root/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── context/
│   │   └── App.jsx
│   └── package.json
└── README.md`}
            </pre>
          </div>

          <div className="bg-slate-700 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4">🚦 Quick Start</h2>
            <ol className="space-y-3 text-sm">
              <li><strong>1. Install Dependencies:</strong>
                <pre className="bg-black p-2 mt-1 rounded text-xs">cd backend && npm install
cd ../frontend && npm install</pre>
              </li>
              <li><strong>2. Setup Environment:</strong>
                <pre className="bg-black p-2 mt-1 rounded text-xs">cp .env.example .env</pre>
              </li>
              <li><strong>3. Seed Database:</strong>
                <pre className="bg-black p-2 mt-1 rounded text-xs">cd backend && npm run seed</pre>
              </li>
              <li><strong>4. Run Both:</strong>
                <pre className="bg-black p-2 mt-1 rounded text-xs">Terminal 1: npm run dev (backend)
Terminal 2: npm run dev (frontend)</pre>
              </li>
            </ol>
          </div>
        </div>

        <div className="bg-slate-700 rounded-lg p-6 mb-12">
          <h2 className="text-2xl font-bold mb-4">✨ Features</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <h3 className="font-bold mb-2">🔐 Authentication</h3>
              <p className="text-sm text-slate-300">JWT tokens, bcrypt password hashing, secure sessions</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">📚 Course Management</h3>
              <p className="text-sm text-slate-300">Create, edit, delete courses with lessons and pricing</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">👥 Role-Based Access</h3>
              <p className="text-sm text-slate-300">Admin and user roles with protected routes</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">📊 Progress Tracking</h3>
              <p className="text-sm text-slate-300">Track user progress through course lessons</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">🎓 Enrollment System</h3>
              <p className="text-sm text-slate-300">Users can enroll and track their learning</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">🎨 Responsive Design</h3>
              <p className="text-sm text-slate-300">Tailwind CSS with mobile-first approach</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-700 rounded-lg p-6 mb-12">
          <h2 className="text-2xl font-bold mb-4">📡 API Endpoints</h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h3 className="font-bold mb-3">Auth</h3>
              <ul className="space-y-1 text-slate-300">
                <li>POST /api/auth/signup</li>
                <li>POST /api/auth/login</li>
                <li>GET /api/auth/me</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3">Courses</h3>
              <ul className="space-y-1 text-slate-300">
                <li>GET /api/courses</li>
                <li>GET /api/courses/:slug</li>
                <li>POST /api/courses (admin)</li>
                <li>PUT /api/courses/:id (admin)</li>
                <li>DELETE /api/courses/:id (admin)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3">Enrollments</h3>
              <ul className="space-y-1 text-slate-300">
                <li>POST /api/enroll</li>
                <li>GET /api/enrollments/me</li>
                <li>PUT /api/enrollments/:id/progress</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3">Admin</h3>
              <ul className="space-y-1 text-slate-300">
                <li>GET /api/admin/users</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-blue-900 rounded-lg p-6 mb-12">
          <h2 className="text-2xl font-bold mb-4">🔑 Demo Credentials</h2>
          <div className="bg-black p-4 rounded">
            <p className="text-sm"><strong>Admin Account:</strong></p>
            <p className="text-slate-400 text-sm">Email: admin@example.com</p>
            <p className="text-slate-400 text-sm">Password: admin123</p>
          </div>
        </div>

        <div className="bg-slate-700 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">🛠️ Tech Stack</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold mb-2">Backend</h3>
              <ul className="space-y-1 text-slate-300 text-sm">
                <li>✓ Node.js & Express.js</li>
                <li>✓ MongoDB & Mongoose</li>
                <li>✓ JWT Authentication</li>
                <li>✓ bcryptjs</li>
                <li>✓ CORS</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2">Frontend</h3>
              <ul className="space-y-1 text-slate-300 text-sm">
                <li>✓ React 18</li>
                <li>✓ Vite</li>
                <li>✓ React Router DOM</li>
                <li>✓ Axios</li>
                <li>✓ Tailwind CSS</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-slate-400 text-sm">
          <p>Download the complete project via the Download ZIP button to get started immediately.</p>
          <p className="mt-2">All files are production-ready with no TODOs or placeholders.</p>
        </div>
      </div>
    </main>
  );
}
