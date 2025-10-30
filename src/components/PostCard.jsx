import React from 'react';

// ✅ Define backend base URL (use your Render deployment)
const BASE_URL = "https://connecthub-backend-ark6.onrender.com";

const PostCard = ({ post }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // ✅ Construct full image URL safely
  const imageUrl = post.image
    ? post.image.startsWith("http")
      ? post.image
      : `${BASE_URL}${post.image}`
    : null;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4 hover:shadow-lg transition-shadow duration-200">
      {/* User info */}
      <div className="flex items-center mb-3">
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
          {post.user?.name?.charAt(0)?.toUpperCase() || 'U'}
        </div>
        <div className="ml-3">
          <h3 className="font-semibold text-gray-900">{post.user?.name || 'Unknown User'}</h3>
          <p className="text-sm text-gray-500">{formatDate(post.createdAt)}</p>
        </div>
      </div>

      {/* Post content */}
      {post.content && (
        <p className="mt-3 text-gray-800 whitespace-pre-line break-words">
          {post.content}
        </p>
      )}

      {/* ✅ Post image (fixed) */}
      {imageUrl && (
        <div className="mb-4">
          <img
            src={imageUrl}
            alt="Post content"
            className="w-full h-auto rounded-lg object-cover max-h-96"
          />
        </div>
      )}

      {/* Action buttons */}
      <div className="flex items-center space-x-6 pt-3 border-t border-gray-100">
        <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors duration-200">
          <span className="text-xl">❤️</span>
          <span className="text-sm font-medium">Like</span>
        </button>
        <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors duration-200">
          <span className="text-xl">💬</span>
          <span className="text-sm font-medium">Comment</span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;
