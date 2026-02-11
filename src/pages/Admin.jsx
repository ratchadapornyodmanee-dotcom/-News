import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Admin = () => {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts').then(res => setPosts(res.data.slice(0, 5)));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !body) return alert("กรุณากรอกข้อมูลให้ครบ");
    
    try {
      if (editId) {
        const res = await axios.put(`https://jsonplaceholder.typicode.com/posts/${editId}`, { title, body, userId: 1 });
        setPosts(posts.map(p => p.id === editId ? res.data : p));
        alert("✅ แก้ไขข้อมูลเรียบร้อย");
      } else {
        const res = await axios.post('https://jsonplaceholder.typicode.com/posts', { title, body, userId: 1 });
        setPosts([res.data, ...posts]);
        alert("✅ เพิ่มข้อมูลเรียบร้อย");
      }
      cancelEdit();
    } catch (err) { alert("Error!"); }
  };

  const startEdit = (post) => {
    setEditId(post.id); setTitle(post.title); setBody(post.body);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditId(null); setTitle(""); setBody("");
  };

  // 🔥 แก้ไขฟังก์ชัน deletePost ตรงนี้
  const deletePost = async (id) => {
    if (window.confirm("🗑️ ยืนยันการลบ?")) {
      try {
        await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
        setPosts(posts.filter(p => p.id !== id));
        alert("🗑️ ลบข้อมูลเรียบร้อยแล้ว"); // <--- ข้อความแจ้งเตือน
      } catch (err) {
        alert("เกิดข้อผิดพลาดในการลบข้อมูล");
      }
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-black mb-8 text-gray-800">Admin Dashboard</h2>
      
      {/* Form CRUD */}
      <div className={`p-8 rounded-3xl border-2 mb-10 transition-all shadow-lg ${editId ? 'border-orange-500 bg-orange-50' : 'border-blue-500 bg-white'}`}>
        <h3 className="font-bold text-xl mb-4">{editId ? "✏️ แก้ไขข้อมูล" : "📢 เพิ่มประกาศใหม่"}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input value={title} onChange={e => setTitle(e.target.value)} className="w-full p-4 border rounded-2xl outline-none" placeholder="หัวข้อประกาศ..." />
          <textarea value={body} onChange={e => setBody(e.target.value)} className="w-full p-4 border rounded-2xl outline-none" placeholder="เนื้อหาประกาศ..." rows="3" />
          <div className="flex gap-3">
            <button className={`flex-1 py-4 rounded-2xl text-white font-bold ${editId ? 'bg-orange-500' : 'bg-blue-600'}`}>
              {editId ? "บันทึกการแก้ไข" : "ลงประกาศ"}
            </button>
            {editId && (
              <button type="button" onClick={cancelEdit} className="px-8 py-4 bg-gray-400 text-white rounded-2xl font-bold">ยกเลิก</button>
            )}
          </div>
        </form>
      </div>

      {/* List CRUD */}
      <div className="space-y-4">
        {posts.map(post => (
          <div key={post.id} className="bg-white p-6 rounded-2xl border flex justify-between items-center hover:shadow-md transition-shadow">
            <div className="flex-1"><h4 className="font-bold text-gray-700 capitalize">{post.title}</h4></div>
            <div className="flex gap-4 ml-6">
              <button onClick={() => startEdit(post)} className="text-orange-500 font-black hover:scale-110 transition-transform">EDIT</button>
              <button onClick={() => deletePost(post.id)} className="text-red-500 font-black hover:scale-110 transition-transform">DELETE</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;