import React from 'react';
import { useTranslation } from 'react-i18next';
import postsData from '../blog-posts.json';

// Recibe el 'slug' del post y la función para navegar como props
const SinglePostPage = ({ slug, navigateTo }) => {
  const { t } = useTranslation();
  const post = postsData.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="page-container">
        <h1 className="page-title">Post no encontrado</h1>
        <button onClick={() => navigateTo('blog')} className="read-more-btn">
          {t('blog.back_to_blog')}
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 className="page-title">{post.title}</h1>
      <p className="post-meta">{new Date(post.date).toLocaleDateString()} - {post.author}</p>
      <div className="post-content" dangerouslySetInnerHTML={{ __html: post.content }}></div>
      <br />
      <button onClick={() => navigateTo('blog')} className="read-more-btn">
        {t('blog.back_to_blog')}
      </button>
    </div>
  );
};

export default SinglePostPage;