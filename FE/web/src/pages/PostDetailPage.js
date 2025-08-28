import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import apiService, { BASE_URL } from '../api/apiService';
import Breadcrumb from '../components/ui/Breadcrumb';
import PostCard from '../components/ui/PostCard';
import SectionTitle from '../components/ui/SectionTitle';
import { useLanguage } from '../context/LanguageContext';
import { Facebook, Twitter, Linkedin, Share2 } from 'lucide-react';

const PostDetailPage = () => {
    const { t } = useLanguage();
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [relatedPosts, setRelatedPosts] = useState([]);

    useEffect(() => {
        const fetchPostData = async () => {
            try {
                const [postRes, allPostsRes] = await Promise.all([
                    apiService.getPostById(id),
                    apiService.getPosts()
                ]);
                
                const currentPost = postRes.data;
                setPost(currentPost);

                const related = allPostsRes.data.filter(p => p._id !== currentPost._id).slice(0, 3);
                setRelatedPosts(related);

            } catch (error) {
                console.error("Không thể tải chi tiết bài viết:", error);
            }
        };
        fetchPostData();
    }, [id]);

    if (!post) {
        return <div className="h-screen flex items-center justify-center">Đang tải bài viết...</div>;
    }

    const breadcrumbItems = [
        { name: t.home, path: '/' },
        { name: t.blog, path: '/blog' },
        { name: post.title }
    ];

    return (
        <div className="bg-white py-20">
            <div className="container mx-auto px-6 max-w-4xl">
                <Breadcrumb items={breadcrumbItems} />
                <article className="prose lg:prose-lg max-w-none mt-8">
                    <h1>{post.title}</h1>
                    <p className="text-sm text-gray-500">{t.postDetailDate}: {new Date(post.createdAt).toLocaleDateString()}</p>
                    <p>{post.content}</p>
                    <img src={`${BASE_URL}${post.imageUrl}`} alt={post.title} className="rounded-lg my-8" />
                </article>
                
                <div className="mt-12 flex items-center space-x-4 border-t pt-6">
                    <span className="font-semibold">{t.share}:</span>
                    <a href="#" className="text-gray-500 hover:text-blue-600"><Facebook size={20} /></a>
                    <a href="#" className="text-gray-500 hover:text-sky-500"><Twitter size={20} /></a>
                    <a href="#" className="text-gray-500 hover:text-blue-700"><Linkedin size={20} /></a>
                    <button className="text-gray-500 hover:text-gray-800"><Share2 size={20} /></button>
                </div>
            </div>

            <div className="bg-gray-50 py-20 mt-20">
                <div className="container mx-auto px-6">
                    <SectionTitle>{t.relatedPosts}</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
                        {relatedPosts.map(p => (
                            <Link key={p._id} to={`/blog/${p._id}`}>
                                <PostCard post={p} align="center" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default PostDetailPage;