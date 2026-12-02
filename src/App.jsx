import { Navigate, Route, Routes } from 'react-router-dom'
import GuestPage from './pages/GuestPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import { AdminLayout, ParentLayout, StudentLayout, TeacherLayout } from './layouts/RoleLayouts.jsx'
import StudentHome from './pages/student/StudentHome.jsx'
import StudentHomework from './pages/student/StudentHomework.jsx'
import StudentTests from './pages/student/StudentTests.jsx'
import StudentMaterials from './pages/student/StudentMaterials.jsx'
import ParentHome from './pages/parent/ParentHome.jsx'
import ParentPerformance from './pages/parent/ParentPerformance.jsx'
import ParentLessons from './pages/parent/ParentLessons.jsx'
import ParentPayments from './pages/parent/ParentPayments.jsx'
import ParentChat from './pages/parent/ParentChat.jsx'
import TeacherHome from './pages/teacher/TeacherHome.jsx'
import TeacherStudents from './pages/teacher/TeacherStudents.jsx'
import TeacherHomework from './pages/teacher/TeacherHomework.jsx'
import TeacherTests from './pages/teacher/TeacherTests.jsx'
import TeacherMaterials from './pages/teacher/TeacherMaterials.jsx'
import AdminHome from './pages/admin/AdminHome.jsx'
import AdminPayments from './pages/admin/AdminPayments.jsx'
import AdminPeople from './pages/admin/AdminPeople.jsx'
import AdminRequests from './pages/admin/AdminRequests.jsx'

export default function App() {
  return (
    <>
      <div className="bg" aria-hidden="true">
        <div className="orb o1" />
        <div className="orb o2" />
        <div className="orb o3" />
      </div>
      <Routes>
        <Route path="/" element={<GuestPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute role="student" />}>
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<StudentHome />} />
            <Route path="homework" element={<StudentHomework />} />
            <Route path="tests" element={<StudentTests />} />
            <Route path="materials" element={<StudentMaterials />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute role="parent" />}>
          <Route path="/parent" element={<ParentLayout />}>
            <Route index element={<ParentHome />} />
            <Route path="performance" element={<ParentPerformance />} />
            <Route path="lessons" element={<ParentLessons />} />
            <Route path="payments" element={<ParentPayments />} />
            <Route path="chat" element={<ParentChat />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute role="teacher" />}>
          <Route path="/teacher" element={<TeacherLayout />}>
            <Route index element={<TeacherHome />} />
            <Route path="students" element={<TeacherStudents />} />
            <Route path="homework" element={<TeacherHomework />} />
            <Route path="tests" element={<TeacherTests />} />
            <Route path="materials" element={<TeacherMaterials />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminHome />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="people" element={<AdminPeople />} />
            <Route path="requests" element={<AdminRequests />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
