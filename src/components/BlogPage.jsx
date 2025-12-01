import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import postsData from '../blog-posts.json'; 

const BlogPage = ({ navigateToPost }) => {
  const { t } = useTranslation();
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 8; // Define cuántos posts mostrar por página

  useEffect(() => {
    // Ordenar los posts por fecha, del más reciente al más antiguo
    const sortedPosts = [...postsData].sort((a, b) => new Date(b.date) - new Date(a.date));
    setPosts(sortedPosts);
  }, []);

  // Lógica de paginación
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo(0, 0); // Opcional: lleva al usuario al tope de la página
  };

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="page-container">
      <h1 className="page-title">{t('nav.blog')}</h1>
      <div className="blog-posts-list">
        {currentPosts.map(post => (
          <div key={post.id} className="blog-post-preview">
            <div className="post-thumbnail-container">
              <img src={post.thumbnail} alt={post.title} className="post-thumbnail" />
            </div>
            <div className="post-preview-content">
              <h2>{post.title}</h2>
              <p className="post-meta">{new Date(post.date).toLocaleDateString()} - {post.author}</p>
              <p className="post-excerpt">{post.excerpt}</p>
              <button onClick={() => navigateToPost(post.slug)} className="read-more-btn">
                {t('blog.read_more')}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Controles de Paginación */}
      {totalPages > 1 && (
        <div className="pagination-controls">
          <button
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
            className="pagination-btn"
          >
            &laquo; {t('blog.previous')}
          </button>
          {pageNumbers.map(number => (
            <button
              key={number}
              onClick={() => paginate(number)}
              className={`pagination-btn ${currentPage === number ? 'active' : ''}`}
            >
              {number}
            </button>
          ))}
          <button
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="pagination-btn"
          >
            {t('blog.next')} &raquo;
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogPage;