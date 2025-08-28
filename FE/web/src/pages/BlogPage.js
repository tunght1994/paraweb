import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiService from '../api/apiService';
import PageHeader from '../components/ui/PageHeader';
import Breadcrumb from '../components/ui/Breadcrumb';
import PostCard from '../components/ui/PostCard';
import { useLanguage } from '../context/LanguageContext';

const BlogPage = () => {
    const { t } = useLanguage();
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await apiService.getPosts();
                setPosts(res.data);
            } catch (error) {
                console.error("Lỗi khi tải bài viết:", error);
            }
        };
        fetchPosts();
    }, []);

    const breadcrumbItems = [
        { name: t.home, path: '/' },
        { name: t.blog }
    ];

    return (
        <div>
            <PageHeader 
                title={t.blogTitle} 
                imageUrl="https://placehold.co/1920x1080/6b5e51/ffffff?text=Our+Blog" 
            />
            <Breadcrumb items={breadcrumbItems} />
            <div className="bg-white py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {posts.map(post => (
                            <Link key={post._id} to={`/blog/${post._id}`}>
                                <PostCard post={post} />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default BlogPage;
