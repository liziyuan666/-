import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Post } from '@/pages/Home';
import MusicPlayer from './MusicPlayer';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Format date to relative time
  const formatDate = (date: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds}秒前`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}分钟前`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}小时前`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}天前`;
    
    return date.toLocaleDateString();
  };
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
      {/* Cover image */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img 
          src={post.coverImage} 
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
          <div className="p-6 text-white">
            <h3 className="text-xl md:text-2xl font-bold mb-2">{post.title}</h3>
            <div className="flex items-center text-sm opacity-90">
              <img 
                src={post.userAvatar || 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=user%20avatar&sign=f1f81b57b203e2aa336aa3ec3f6e3f7f'} 
                alt={post.username}
                className="w-6 h-6 rounded-full mr-2 object-cover border border-white/30"
              />
              <span>{post.username}</span>
              <span className="mx-2">•</span>
              <span>{formatDate(post.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <p className="text-gray-700 dark:text-gray-300 mb-4">{post.content}</p>
        
        {/* Music player */}
        <div className="mb-4 bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-music text-purple-500 text-xl"></i>
              <span className="font-medium truncate max-w-[200px]">{post.musicTitle}</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-gray-500 hover:text-purple-600 transition-colors">
                <i className="fa-regular fa-heart"></i>
              </button>
              <button className="text-gray-500 hover:text-purple-600 transition-colors">
                <i className="fa-regular fa-bookmark"></i>
              </button>
            </div>
          </div>
          <MusicPlayer 
            audioUrl={post.musicUrl} 
            isPlaying={isPlaying} 
            onPlayPause={() => setIsPlaying(!isPlaying)} 
          />
        </div>
        
        {/* Actions */}
        <div className="flex justify-between items-center pt-2 border-t border-gray-100 dark:border-gray-700">
          <button className="flex items-center gap-1 text-gray-500 hover:text-purple-600 transition-colors text-sm">
            <i className="fa-regular fa-heart"></i>
            <span>{post.likes}</span>
          </button>
          <div className="flex gap-4">
            <button className="text-gray-500 hover:text-purple-600 transition-colors">
              <i className="fa-regular fa-comment"></i>
            </button>
            <button className="text-gray-500 hover:text-purple-600 transition-colors">
              <i className="fa-solid fa-share"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}