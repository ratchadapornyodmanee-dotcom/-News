import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {
  const navigate = useNavigate(); // สร้างตัวนำทาง
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // ตรวจสอบเงื่อนไขตามโจทย์ (admin / 1234)
    if (username === "admin" && password === "1234") {
      const userData = { name: "Administrator", role: "admin" };
      
      // บันทึกสถานะลง State และ LocalStorage (เพื่อทำ Persistence)
      setUser(userData);
      localStorage.setItem("s_tech_user", JSON.stringify(userData));
      
      alert("✅ เข้าสู่ระบบสำเร็จ!");
      
      // 💡 โจทย์: พาไปหน้า /admin ทันที
      navigate("/admin"); 
    } else {
      alert("❌ รหัสผ่านผิด กรุณาลองใหม่ (admin/1234)");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="bg-white p-10 rounded-3xl shadow-2xl border w-full max-w-md">
        <h2 className="text-3xl font-black text-center mb-8 text-blue-900">Admin Login</h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <input 
            type="text" placeholder="Username" 
            className="w-full p-4 border rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setUsername(e.target.value)}
          />
          <input 
            type="password" placeholder="Password" 
            className="w-full p-4 border rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 shadow-lg">
            เข้าสู่ระบบ
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;