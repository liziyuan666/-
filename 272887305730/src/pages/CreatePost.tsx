import { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { Post } from './Home';

// Form validation schema
const postSchema = z.object({
  title: z.string().min(2, '标题至少需要2个字符').max(100, '标题不能超过100个字符'),
  content: z.string().min(5, '内容至少需要5个字符').max(500, '内容不能超过500个字符'),
  musicFile: z.any().refine(file => file && file.length > 0, '请选择音乐文件'),
  coverImage: z.any().refine(file => file && file.length > 0, '请选择封面图片')
});

type PostFormData = z.infer<typeof postSchema>;

export default function CreatePost() {
  const { user } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const navigate = useNavigate();
  
  const { register, handleSubmit, watch, formState: { errors } } = useForm<PostFormData>({
    resolver: zodResolver(postSchema)
  });
  
  // Watch for cover image changes to show preview
  const coverImage = watch('coverImage');
  if (coverImage && coverImage[0]) {
    const file = coverImage[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }
  
  const onSubmit = async (data: PostFormData) => {
    if (!user) return;
    
    setIsLoading(true);
    
    try {
      // Create a mock music URL (in real app, this would be the upload URL)
      const musicUrl = `https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=music%20file%20${Date.now()}`;
      
      // Create a mock cover image URL
      const coverImageUrl = previewImage || `https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=music%20album%20cover%20${data.title}`;
      
      // Create new post
      const newPost: Post = {
        id: Date.now().toString(),
        userId: user.id,
        username: user.username,
        userAvatar: user.avatar,
        title: data.title,
        content: data.content,
        musicUrl,
        musicTitle: data.musicFile[0].name,
        coverImage: coverImageUrl,
        createdAt: new Date(),
        likes: 0
      };
      
      // Save to localStorage
      const savedPosts = JSON.parse(localStorage.getItem('melody_pig_posts') || '[]');
      savedPosts.push(newPost);
      localStorage.setItem('melody_pig_posts', JSON.stringify(savedPosts));
      
      toast.success('音乐发布成功！');
      navigate('/');
    } catch (error) {
      toast.error('发布失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="max-w-2xl mx-auto mt-8">
      <div className="flex items-center mb-8">
        <button 
          onClick={() => navigate('/')}
          className="mr-4 text-gray-500 hover:text-purple-500 transition-colors"
        >
          <i className="fa-solid fa-arrow-left text-xl"></i>
        </button>
        <h1 className="text-2xl font-bold">发布音乐</h1>
      </div>
      
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 dark:border-gray-700">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              标题
            </label>
            <input
              id="title"
              type="text"
              {...register('title')}
              className="block w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
              placeholder="给你的音乐起个好听的标题吧"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>
          
          {/* Content */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              内容描述
            </label>
            <textarea
              id="content"
              rows={4}
              {...register('content')}
              className="block w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
              placeholder="分享一下这首音乐的故事或灵感吧..."
            ></textarea>
            {errors.content && (
              <p className="mt-1 text-sm text-red-500">{errors.content.message}</p>
            )}
          </div>
          
          {/* Cover image upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              封面图片
            </label>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Preview */}
              <div className="flex flex-col items-center justify-center">
                <div className={`w-full h-48 rounded-xl overflow-hidden border-2 border-dashed ${previewImage ? 'border-green-500' : 'border-gray-300 dark:border-gray-600'} bg-gray-50 dark:bg-gray-700/50 flex items-center justify-center`}>
                  {previewImage ? (
                    <img 
                      src={previewImage} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-6">
                      <i className="fa-solid fa-image text-4xl text-gray-400 mb-2"></i>
                      <p className="text-sm text-gray-500 dark:text-gray-400">上传封面图片</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">支持JPG、PNG格式</p>
                    </div>
                  )}
                </div>
                {errors.coverImage && (
                  <p className="mt-1 text-sm text-red-500">{errors.coverImage.message}</p>
                )}
              </div>
              
              {/* Music upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  音乐文件
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="audio/*"
                    {...register('musicFile')}
                    className="hidden"
                    id="musicFile"
                  />
                  <label
                    htmlFor="musicFile"
                    className="flex items-center justify-center w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                  >
                    <i className="fa-solid fa-upload text-gray-500 mr-2"></i>
                    <span className="text-sm text-gray-700 dark:text-gray-300">选择音乐文件</span>
                  </label>
                </div>
                {errors.musicFile && (
                  <p className="mt-1 text-sm text-red-500">{errors.musicFile.message}</p>
                )}
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  支持MP3、WAV等格式，文件大小不超过10MB
                </p>
              </div>
            </div>
          </div>
          
          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
          >
            {isLoading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i>
                <span>发布中...</span>
              </>
            ) : (
              <>
                <i className="fa-solid fa-paper-plane"></i>
                <span>发布音乐</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}