import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';

// Import หน้า Page ต่างๆ จากโฟลเดอร์ pages
import Home from './pages/Home';
import Login from './pages/Login';
import Admin from './pages/Admin';

export default function App() {
  // 💡 แก้ไขจุดนี้: ใช้ "Lazy Initializer" เพื่อดึงข้อมูลมาทันทีที่เริ่มรันแอป
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("s_tech_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // useEffect ส่วนนี้ยังคงไว้เพื่อช่วยซิงค์ข้อมูล (หรือจะลบออกก็ได้ถ้าไม่ได้ใช้ดึงข้อมูลจากที่อื่นแล้ว)
  useEffect(() => {
    const savedUser = localStorage.getItem("s_tech_user");
    if (savedUser && !user) {
      setUser(JSON.parse(savedUser));
    }
  }, [user]);

  // 3. ฟังก์ชันออกจากระบบ (Logout)
  const handleLogout = () => {
    if (window.confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) {
      setUser(null);
      localStorage.removeItem("s_tech_user");
      alert("ออกจากระบบเรียบร้อยแล้ว");
    }
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        
        {/* --- Navigation Bar --- */}
        <nav className="bg-white shadow-md p-4 sticky top-0 z-50 border-b border-gray-100">
          <div className="max-w-6xl mx-auto flex justify-between items-center font-sans">
            <div className="flex gap-8 font-black text-blue-900 uppercase tracking-tighter items-center">
              <Link to="/" className="text-2xl hover:text-blue-600 transition-colors">S.Tech News</Link>
              <div className="hidden md:flex gap-6 text-sm">
                <Link to="/" className="hover:text-blue-500">หน้าหลัก</Link>
                <Link to="/admin" className="hover:text-blue-500">จัดการข่าวสาร</Link>
              </div>
            </div>

            <div>
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-gray-500 hidden sm:block">
                    Admin: <span className="text-blue-600">{user.name}</span>
                  </span>
                  <button 
                    onClick={handleLogout} 
                    className="bg-red-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-red-600 transition-all"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold shadow-md hover:bg-blue-700 transition-all"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </nav>

        {/* --- Route Configuration --- */}
        <div className="container mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            
            {/* ตอนนี้ user จะมีค่าทันทีที่รีเฟรชหน้าจอ ทำให้ไม่หลุดไปหน้า Login แล้วครับ */}
            <Route 
              path="/admin" 
              element={user ? <Admin /> : <Navigate to="/login" replace />} 
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}