import React, { useState } from 'react';
import { RouterContext } from './context/RouterContext';
import { Post, Page } from './types';
import { initialPosts } from './data/data';
import Navbar from './components/Navbar';
import PostList from './components/PostList';
import PostForm from './components/PostForm';
import PostDetail from './components/PostDetail';

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [currentPage, setCurrentPage] = useState<Page>('list');
  const [currentPostId, setCurrentPostId] = useState<number | null>(null);

  const navigate = (page: Page, postId?: number) => {
    setCurrentPage(page);
    setCurrentPostId(postId || null);
  };

  const handleCreatePost = (postData: Omit<Post, 'id' | 'date'>) => {
    const newPost: Post = {
      ...postData,
      id: Math.max(...posts.map(p => p.id)) + 1,
      date: new Date().toISOString().split('T')[0]
    };
    setPosts([newPost, ...posts]);
  };

  const handleUpdatePost = (id: number, postData: Omit<Post, 'id' | 'date'>) => {
    setPosts(posts.map(post => 
      post.id === id ? { ...post, ...postData } : post
    ));
  };

  const handleDeletePost = (id: number) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  const currentPost = posts.find(p => p.id === currentPostId);

  return (
    <RouterContext.Provider value={{ currentPage, currentPostId, navigate }}>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        {currentPage === 'list' && (
          <PostList posts={posts} onDelete={handleDeletePost} />
        )}
        
        {currentPage === 'create' && (
          <PostForm onSubmit={handleCreatePost} />
        )}
        
        {currentPage === 'detail' && (
          <PostDetail 
            posts={posts} 
            onDelete={handleDeletePost}
            postId={currentPostId}
          />
        )}
        
        {currentPage === 'edit' && currentPost && (
          <PostForm 
            post={currentPost}
            onSubmit={(data) => handleUpdatePost(currentPost.id, data)}
            isEdit
          />
        )}
      </div>
    </RouterContext.Provider>
  );
};

export default App;