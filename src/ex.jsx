import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Admin from './pages/Admin';

function App() {
  return (
    <div>
      {/* ส่วนเมนูนำทาง (Navbar) */}
      <nav className="bg-blue-900 text-white p-4 flex gap-4">
        <Link to="/" className="hover:text-yellow-400">หน้าแรก</Link>
        <Link to="/login" className="hover:text-yellow-400">เข้าสู่ระบบ</Link>
        <Link to="/admin" className="hover:text-yellow-400">ผู้ดูแลระบบ</Link>
      </nav>

      {/* ส่วนแสดงผลเนื้อหา (Stage) */}
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;