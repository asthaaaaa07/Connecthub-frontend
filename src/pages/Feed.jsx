import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../api/auth";
import postsAPI from "../api/posts";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

const Feed = () => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [postsLoading, setPostsLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Add your deployed backend URL here
  const BASE_URL = "https://connecthub-backend-ark6.onrender.com";

  useEffect(() => {
    if (!authAPI.isAuthenticated()) {
      navigate("/login");
      return;
    }
    const currentUser = authAPI.getCurrentUser();
    setUser(currentUser);
    loadPosts();
  }, [navigate]);

  const loadPosts = async () => {
    try {
      setPostsLoading(true);
      const response = await postsAPI.getAllPosts();
      let allPosts = response.posts || response || [];

      // ✅ Ensure image paths are full URLs
      allPosts = allPosts.map((p) => ({
        ...p,
        image: p.image
          ? p.image.startsWith("http")
            ? p.image
            : `${BASE_URL}${p.image}`
          : null,
      }));

      allPosts = allPosts.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setPosts(allPosts);
    } catch (error) {
      toast.error("Failed to load posts");
      console.error("Error loading posts:", error);
    } finally {
      setPostsLoading(false);
    }
  };

  // 🖼️ Handle Image Upload
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);
      const res = await fetch(`${BASE_URL}/api/upload`, { // ✅ FIX
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.imageUrl) {
        // ✅ Prepend backend URL for image preview
        const fullUrl = data.imageUrl.startsWith("http")
          ? data.imageUrl
          : `${BASE_URL}${data.imageUrl}`;
        setImageUrl(fullUrl);
        toast.success("Image uploaded!");
      } else {
        toast.error("Image upload failed");
      }
    } catch (error) {
      toast.error("Error uploading image");
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  // 📝 Handle Post Creation
  const handleCreatePost = async (e) => {
    e.preventDefault();

    if (!newPost.trim() && !imageUrl) {
      return toast.error("Write something or upload an image");
    }

    try {
      setLoading(true);
      const postData = {};

      if (newPost.trim()) postData.content = newPost.trim();
      if (imageUrl) postData.image = imageUrl;

      const response = await postsAPI.createPost(postData);

      const createdPost = response.post || response;
      createdPost.user = user;
      createdPost.createdAt = new Date().toISOString();

      // ✅ Ensure full image URL is stored
      if (createdPost.image && !createdPost.image.startsWith("http")) {
        createdPost.image = `${BASE_URL}${createdPost.image}`;
      }

      setPosts([createdPost, ...posts]);
      setNewPost("");
      setImageUrl("");
      toast.success("Post created successfully!");
    } catch (error) {
      toast.error("Failed to create post");
      console.error("Error creating post:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    navigate("/login");
  };

  // ❤️ Like handler (frontend mock)
  const handleLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p._id === postId ? { ...p, likes: (p.likes || 0) + 1 } : p
      )
    );
  };

  // 💬 Comment handler (frontend mock)
  const handleComment = (postId) => {
    toast("Comment feature coming soon!");
  };

  // Loader for feed
  if (postsLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-black to-gray-800">
        <Navbar user={user} onLogout={handleLogout} />
        <div className="flex-1 flex flex-col justify-center items-center text-indigo-400">
          <div className="border-4 border-indigo-500 border-t-transparent rounded-full w-14 h-14 animate-spin mb-4"></div>
          <p className="text-lg font-semibold">Loading feed...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <Navbar user={user} onLogout={handleLogout} />

      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* ✍️ Create Post */}
        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 shadow-lg mb-8">
          <form onSubmit={handleCreatePost}>
            <h2 className="text-2xl font-bold text-indigo-400 mb-4">
              What's on your mind?
            </h2>

            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Share your thoughts..."
              rows={4}
              maxLength={500}
              className="w-full bg-gray-800 border border-gray-700 text-gray-200 rounded-xl px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />

            <div className="mt-3 flex items-center justify-between">
              <label className="cursor-pointer bg-gray-800 text-gray-400 hover:text-indigo-400 rounded-lg px-3 py-2 border border-gray-700 transition">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                {uploading ? "Uploading..." : "Upload Image"}
              </label>

              {imageUrl && (
                <img
                  src={imageUrl}
                  alt="preview"
                  className="h-16 w-16 object-cover rounded-lg border border-gray-600"
                />
              )}
            </div>

            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-gray-500">{newPost.length}/500</span>
              <button
                type="submit"
                disabled={loading || uploading}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Posting...
                  </div>
                ) : (
                  "Post"
                )}
              </button>
            </div>
          </form>
        </div>

        {/* 📰 Posts Feed */}
        <div className="space-y-5">
          {posts.length === 0 ? (
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-10 text-center shadow-lg">
              <div className="text-gray-500 text-6xl mb-4">📝</div>
              <h3 className="text-lg font-semibold text-gray-200 mb-2">
                No posts yet
              </h3>
              <p className="text-gray-500">
                Be the first to share something with the community!
              </p>
            </div>
          ) : (
            posts.map((post) => (
              <div
                key={post._id}
                className="bg-gray-900 border border-gray-700 rounded-2xl p-6 shadow-lg"
              >
                {/* 🧑 User Info */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold uppercase">
                    {post.user?.name?.[0] || "U"}
                  </div>
                  <div>
                    <h3 className="font-semibold text-indigo-400">
                      {post.user?.name || "Anonymous"}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {new Date(post.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* 📝 Post Content */}
                {post.content && (
                  <p className="text-gray-200 mb-3 leading-relaxed whitespace-pre-wrap">
                    {post.content}
                  </p>
                )}

                {/* 🖼️ Post Image */}
                {post.image && (
                  <img
                    src={post.image}
                    alt="post"
                    className="rounded-xl border border-gray-700 max-h-96 w-full object-cover mb-3"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                )}

                {/* ❤️ Like & 💬 Comment */}
                <div className="flex items-center justify-between mt-3 text-gray-400">
                  <button
                    onClick={() => handleLike(post._id)}
                    className="flex items-center gap-2 hover:text-indigo-400 transition"
                  >
                    ❤️ {post.likes || 0}
                  </button>
                  <button
                    onClick={() => handleComment(post._id)}
                    className="flex items-center gap-2 hover:text-indigo-400 transition"
                  >
                    💬 Comment
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Feed;
