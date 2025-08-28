import React from 'react';
import { BASE_URL } from '../../api/apiService';

const PostCard = ({ post, align = 'left' }) => {
    const textAlignClass = align === 'center' ? 'text-center' : 'text-left';

    return (
        <div className="group">
            <div className="overflow-hidden rounded-lg">
                <img 
                    src={`${BASE_URL}${post.imageUrl}`} 
                    alt={post.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className={`mt-4 ${textAlignClass}`}>
                <p className="text-xs text-gray-500 mb-1">{new Date(post.createdAt).toLocaleDateString()}</p>
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                    {post.title}
                </h3>
            </div>
        </div>
    );
};
export default PostCard;