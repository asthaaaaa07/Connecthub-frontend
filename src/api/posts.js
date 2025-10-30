import axios from "axios";
import { authAPI } from "./auth";

// 🌐 Your deployed backend (posts routes)
const BASE_URL = "https://connecthub-backend-ark6.onrender.com/api/posts";

const postsAPI = {
  // 🔹 Get all posts (public feed)
  getAllPosts: async () => {
    try {
      const response = await axios.get(BASE_URL);
      // Backend returns: { success, posts: [...] }
      return response.data.posts || [];
    } catch (error) {
      console.error("❌ Error fetching posts:", error.response?.data || error.message);
      throw error.response?.data?.message || "Failed to fetch posts";
    }
  },

  // 🔹 Get posts by a specific user
  getPostsByUser: async (userId) => {
    try {
      const token = authAPI.getToken();
      const response = await axios.get(`${BASE_URL}/user/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.posts || [];
    } catch (error) {
      console.error("❌ Error fetching user posts:", error.response?.data || error.message);
      throw error.response?.data?.message || "Failed to fetch user posts";
    }
  },

  // 🔹 Create a new post (authenticated)
  createPost: async (postData) => {
    try {
      const token = authAPI.getToken();
      if (!token) throw new Error("No auth token found");

      // postData = { content: "...", image: "data:image/png;base64,..." }
      const response = await axios.post(BASE_URL, postData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json", // ✅ not multipart
        },
      });

      // Expected backend response: { success, post: {...} }
      return response.data;
    } catch (error) {
      console.error("❌ Error creating post:", error.response?.data || error.message);
      throw error.response?.data?.message || "Failed to create post";
    }
  },

  // 🔹 Get posts by logged-in user (for Profile page)
  getUserPosts: async () => {
    try {
      const token = authAPI.getToken();
      if (!token) throw new Error("No auth token found");

      const response = await axios.get(`${BASE_URL}/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.posts || [];
    } catch (error) {
      console.error("❌ Error fetching user posts:", error.response?.data || error.message);
      throw error.response?.data?.message || "Failed to load your posts";
    }
  },

  // 🔹 Like a post
  likePost: async (postId) => {
    try {
      const token = authAPI.getToken();
      const response = await axios.post(
        `${BASE_URL}/${postId}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("❌ Error liking post:", error.response?.data || error.message);
      throw error.response?.data?.message || "Failed to like post";
    }
  },

  // 🔹 Comment on a post
  commentPost: async (postId, commentData) => {
    try {
      const token = authAPI.getToken();
      const response = await axios.post(
        `${BASE_URL}/${postId}/comment`,
        commentData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("❌ Error commenting on post:", error.response?.data || error.message);
      throw error.response?.data?.message || "Failed to comment on post";
    }
  },
};

export default postsAPI;
