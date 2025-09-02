import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/contexts/authContext';
import PostCard from '@/components/PostCard';
import { Empty } from '@/components/Empty';
import { Link } from 'react-router-dom';

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar?: string;
  title: string;
  content: string;
  musicUrl: string;
  musicTitle: string;
  coverImage: string;
  createdAt: Date;
  likes: number;
}

export default function Home() {
  const { isAuthenticated } = useContext(AuthContext);
  const [posts, setPosts] = useState<Post[]>([]);
  
  // Load posts from localStorage
  useEffect(() => {
    const savedPosts = localStorage.getItem('melody_pig_posts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts).map((post: any) => ({
        ...post,
        createdAt: new Date(post.createdAt)
      })));
    } else {
      // Create some demo posts if none exist
      const demoPosts: Post[] = [
        {
          id: '1',
          userId: 'demo',
          username: '音乐达人',
          userAvatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=music%20lover%20avatar&sign=68253b4e360fa145d489c2069d2d215a',
          title: '夏日微风',
          content: '这首曲子灵感来源于夏日的微风，希望能给大家带来清凉的感觉。',
          musicUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=music%20file&sign=5ec8d10739c2e411677fcf8e9ccf4ba7',
          musicTitle: '夏日微风.mp3',
          coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=summer%20landscape%20music%20album&sign=3ef6782b695ebbffec49cb8249f6634d',
          createdAt: new Date(Date.now() - 86400000 * 2),
          likes: 24
        },
        {
          id: '2',
          userId: 'demo2',
          username: '旋律小猪',
          userAvatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=cartoon%20pig%20avatar&sign=cf1e8670f140127c9b88b481c47e24d1',
          title: '雨夜冥想',
          content: '在下雨的夜晚创作的这首曲子，适合冥想和放松。',
          musicUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=music%20file&sign=5ec8d10739c2e411677fcf8e9ccf4ba7',
          musicTitle: '雨夜冥想.mp3',
          coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=rainy%20night%20music%20album&sign=154fc32d6bd565a722b3ec2878dfcea2',
          createdAt: new Date(Date.now() - 86400000),
          likes: 18
        }
      ];
      
      setPosts(demoPosts);
      localStorage.setItem('melody_pig_posts', JSON.stringify(demoPosts));
    }
  }, []);
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-[clamp(1.8rem,4vw,2.5rem)] font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
          旋律猪
        </h1>
        
        {isAuthenticated && (
          <Link 
            to="/create" 
            className="bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 text-white px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <i className="fa-solid fa-plus"></i>
            <span>发布音乐</span>
          </Link>
        )}
      </div>
      
      {!isAuthenticated ? (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold mb-4">欢迎来到旋律猪</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
            注册账号，分享你的音乐创作，发现更多美妙旋律
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-full transition-all">
              登录
            </Link>
            <Link to="/register" className="bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 text-white px-6 py-3 rounded-full transition-all">
              注册
            </Link>
          </div>
        </div>
      ) : posts.length > 0 ? (
        <div className="grid gap-6">
          {posts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <Empty />
      )}
    </div>
  );
}