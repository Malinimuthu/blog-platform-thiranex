import { useState, useEffect } from 'react';
import API from './api';

export default function Blog({ token, handleLogout }) {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [commentText, setCommentText] = useState({});
  const currentUsername = localStorage.getItem('username');

  // 1. Fetch all posts from Backend
  const fetchPosts = async () => {
    try {
      const res = await API.get('/posts');
      setPosts(res.data);
    } catch (err) {
      console.error("Posts fetch panna mudiyala", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // 2. Create a New Blog Post
  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      await API.post('/posts', newPost);
      setNewPost({ title: '', content: '' });
      alert("Post successful-ah create aairuchu!");
      fetchPosts(); // Refresh list
    } catch (err) {
      alert("Post create pannuvadhil error!");
    }
  };

  // 3. Add Comment to a specific Post
  const handleAddComment = async (postId) => {
    if (!commentText[postId]) return;
    try {
      await API.post(`/posts/${postId}/comment`, { text: commentText[postId] });
      setCommentText({ ...commentText, [postId]: '' }); // Clear input box
      fetchPosts(); // Refresh list to show comment
    } catch (err) {
      alert("Comment add panna mudiyala!");
    }
  };

  // 4. Delete Post (Sondha post-ah mattum)
  const handleDeletePost = async (postId) => {
    if (window.confirm("Intha post-ah delete panna poringa, okay-va?")) {
      try {
        await API.delete(`/posts/${postId}`);
        alert("Post deleted!");
        fetchPosts();
      } catch (err) {
        alert("Delete panna mudiyala!");
      }
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>📝 Blog Platform</h2>
        <button onClick={handleLogout} style={{ padding: '5px 10px', background: 'red', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </div>

      {/* --- Create Post Form --- */}
      <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ddd' }}>
        <h3>Create New Post</h3>
        <form onSubmit={handleCreatePost}>
          <input type="text" placeholder="Blog Title" value={newPost.title} required style={{ width: '96%', padding: '10px', marginBottom: '10px' }}
            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} />
          <textarea placeholder="Write your content here..." value={newPost.content} required rows="4" style={{ width: '96%', padding: '10px', marginBottom: '10px' }}
            onChange={(e) => setNewPost({ ...newPost, content: e.target.value })} />
          <button type="submit" style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Publish Post</button>
        </form>
      </div>

      {/* --- Blog Feed --- */}
      <h3>Recent Stories</h3>
      {posts.length === 0 ? <p>No posts available. Be the first to write!</p> : (
        posts.map((post) => (
          <div key={post._id} style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '20px', borderRadius: '8px', marginBottom: '25px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h2 style={{ margin: '0 0 10px 0', color: '#333' }}>{post.title}</h2>
              {post.authorName === currentUsername && (
                <button onClick={() => handleDeletePost(post._id)} style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', fontWeight: 'bold' }}>Delete</button>
              )}
            </div>
            <p style={{ color: '#666', fontSize: '14px' }}>By <b>{post.authorName}</b> on {new Date(post.createdAt).toLocaleDateString()}</p>
            <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{post.content}</p>
            
            <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '20px 0' }} />

            {/* --- Comments Section --- */}
            <h4>Comments ({post.comments?.length || 0})</h4>
            <div style={{ paddingLeft: '15px', marginBottom: '15px' }}>
              {post.comments?.map((comment) => (
                <div key={comment._id} style={{ background: '#f1f1f1', padding: '8px 12px', borderRadius: '6px', marginBottom: '8px', fontSize: '14px' }}>
                  <b>{comment.username}:</b> {comment.text}
                </div>
              ))}
            </div>

            {/* Add Comment Input */}
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" placeholder="Write a comment..." value={commentText[post._id] || ''} style={{ flex: '1', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                onChange={(e) => setCommentText({ ...commentText, [post._id]: e.target.value })} />
              <button onClick={() => handleAddComment(post._id)} style={{ padding: '8px 15px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Comment</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}