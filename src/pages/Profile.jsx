import React, { useEffect, useState } from "react";
import { authAPI } from "../api/auth";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";
import toast from "react-hot-toast";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Load user + posts on mount
  useEffect(() => {
    const currentUser = authAPI.getCurrentUser();
    if (!currentUser) return;
    setUser(currentUser);
    loadUserPosts(currentUser._id);
  }, []);

  // ✅ Fetch posts from backend (using /api/posts/user/:userId)
  const loadUserPosts = async (userId) => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");
      const res = await fetch(`https://connecthub-backend-ark6.onrender.com/api/posts/user/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        const sortedPosts = (data.posts || []).sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setUserPosts(sortedPosts);
      } else {
        toast.error(data.message || "Failed to load posts");
      }
    } catch (err) {
      console.error("Error loading user posts:", err);
      toast.error("Failed to load your posts");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex justify-center items-center text-white">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <Navbar user={user} />

      <div className="max-w-3xl mx-auto p-6">
        {/* ✅ Profile Header */}
        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 shadow-lg text-center mb-10">
          <div className="w-24 h-24 mx-auto bg-indigo-600 rounded-full flex items-center justify-center text-3xl font-bold mb-4">
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
          <h2 className="text-2xl font-semibold mb-1">{user.name}</h2>
          <p className="text-gray-400 mb-1">{user.email}</p>
          <p className="text-sm text-gray-500">
            Joined:{" "}
            {user.createdAt
              ? new Date(user.createdAt).toLocaleDateString()
              : "Recently"}
          </p>
        </div>

        {/* ✅ User Posts */}
        <h3 className="text-xl font-semibold mb-4 text-center text-indigo-400">
          📝 Your Posts
        </h3>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500"></div>
          </div>
        ) : userPosts.length === 0 ? (
          <div className="text-center text-gray-400 bg-gray-900 border border-gray-700 rounded-xl py-10">
            You haven’t created any posts yet.
          </div>
        ) : (
          <div className="space-y-5">
            {userPosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
