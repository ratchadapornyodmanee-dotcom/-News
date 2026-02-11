import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(res => {
        setPosts(res.data.slice(0, 9));
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-black text-blue-900">S.Tech News Portal</h1>
        <p className="text-gray-500 mt-2 text-lg">ข่าวสารและประกาศล่าสุดจากวิทยาลัยเทคโนโลยีภาคใต้</p>
      </header>

      {loading ? (
        <div className="text-center py-20 text-blue-500 animate-pulse font-bold">กำลังโหลดข่าว...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map(post => (
            <div key={post.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <span className="text-xs font-bold text-blue-500 uppercase">Announcement</span>
              <h3 className="font-bold text-gray-800 my-2 capitalize line-clamp-1">{post.title}</h3>
              <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;