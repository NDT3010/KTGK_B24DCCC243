// src/components/PostCard.tsx

import React, { useContext } from 'react';
import { RouterContext } from '../context/RouterContext';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const { navigate } = useContext(RouterContext);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img 
        src={post.thumbnail} 
        alt={post.title}
        className="w-full h-48 object-cover cursor-pointer"
        onClick={() => navigate('detail', post.id)}
      />
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">
            {post.category}
          </span>
          <span className="text-xs text-gray-500">{post.date}</span>
        </div>
        <h3 
          className="text-lg font-bold text-gray-800 mb-2 cursor-pointer hover:text-blue-600 transition line-clamp-2"
          onClick={() => navigate('detail', post.id)}
        >
          {post.title}
        </h3>
        <p className="text-sm text-gray-600 mb-1">
          <span className="font-semibold">Tác giả:</span> {post.author}
        </p>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {post.content.substring(0, 100)}...
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => navigate('detail', post.id)}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition text-sm font-medium"
          >
            Đọc thêm
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition text-sm font-medium"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
