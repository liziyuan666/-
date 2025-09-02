import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { Post } from './Home';
import { Empty } from '@/components/Empty';

export default function Profile() {
  const { user, logout } = useContext(AuthContext);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const navigate = useNavigate();
  
  // If not authenticated, redirect to login
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    // Load user posts
    const savedPosts = localStorage.getItem('melody_pig_posts');
    if (savedPosts) {
      const allPosts = JSON.parse(savedPosts).map((post: any) => ({
        ...post,
        createdAt: new Date(post.createdAt)
      }));
      
      const posts = allPosts.filter((post: Post) => post.userId === user.id);
      setUserPosts(posts);
    }
  }, [user, navigate]);
  
  if (!user) {
    return null; // Will redirect via useEffect
  }
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <Link 
          to="/" 
          className="text-gray-500 hover:text-purple-500 transition-colors flex items-center gap-1"
        >
          <i className="fa-solid fa-arrow-left"></i>
          <span>返回首页</span>
        </Link>
        
        <button 
          onClick={() => logout()}
          className="text-gray-500 hover:text-red-500 transition-colors flex items-center gap-1"
        >
          <i className="fa-solid fa-sign-out-alt"></i>
          <span>退出登录</span>
        </button>
      </div>
      
      {/* Profile header */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 md:p-8 border border-gray-100 dark:border-gray-700 mb-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-lg">
              <img 
                src={user.avatar || 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=user%20avatar&sign=f1f81b57b203e2aa336aa3ec3f6e3f7f'} 
                alt={user.username}
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-purple-500 text-white flex items-center justify-center border-2 border-white dark:border-gray-800 shadow-md hover:bg-purple-600 transition-colors">
              <i className="fa-solid fa-camera"></i>
            </button>
          </div>
          
          {/* Info */}
          <div className="text-center md:text-left flex-grow">
            <h2 className="text-2xl md:text-3xl font-bold mb-1">{user.username}</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-4">{user.email}</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4">
              <div className="text-center">
                <div className="text-xl font-bold">{userPosts.length}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">发布</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold">0</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">关注</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold">0</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">粉丝</div>
              </div>
            </div>
            
            <Link 
              to="/create"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 text-white px-6 py-2.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <i className="fa-solid fa-plus"></i>
              <span>发布新音乐</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* User posts */}
      <div>
        <h3 className="text-xl font-bold mb-6 flex items-center">
          <i className="fa-solid fa-music text-purple-500 mr-2"></i>
          我的发布
        </h3>
        
        {userPosts.length > 0 ? (
          <div className="grid gap-6">
            {userPosts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).map(post => (
              <div key={post.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={post.coverImage} 
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                    <div className="p-4 text-white">
                      <h4 className="text-lg font-bold">{post.title}</h4>
                      <div className="flex items-center text-sm opacity-90">
                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-4"><p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-2 mb-3">{post.content}</p>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <i className="fa-solid fa-music text-purple-500"></i>
                      <span className="truncate max-w-[150px]">{post.musicTitle}</span>
                    </div>
                    
                    <div className="flex gap-3">
                      <button className="text-gray-500 hover:text-purple-500 transition-colors">
                        <i className="fa-regular fa-pen-to-square"></i>
                      </button>
                      <button className="text-gray-500 hover:text-red-500 transition-colors">
                        <i className="fa-regular fa-trash-can"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border border-gray-100 dark:border-gray-700">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-500 text-2xl mb-4">
              <i className="fa-solid fa-music-slash"></i>
            </div>
            <h4 className="text-xl font-medium mb-2">暂无发布内容</h4>
            <p className="text-gray-500 dark:text-gray-400 mb-6">分享你的音乐创作，让更多人听到你的声音</p>
            
            <Link 
              to="/create"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 text-white px-6 py-2.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <i className="fa-solid fa-plus"></i>
              <span>发布首条音乐</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}