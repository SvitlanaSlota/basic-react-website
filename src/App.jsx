import React from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import BlogItem from './components/BlogItem';
import NewsItem from './components/NewsItem';

const App = () => {
  const blogNotes = [1, 2, 3, 4];
  const newsItems = [1, 2, 3];

  return (
    <div className="page-wrapper">

      <Header />
      <Banner />
      <div className="content-area">

        <section className="blog-section">
          <h2>Blog</h2>
          <div className="blog-items-list">
            {blogNotes.map(index => (
              <BlogItem key={index} index={index} />
            ))}
          </div>
        </section>

        <section className="news-section">
          <h2>News</h2>
          <div className="news-items-list">
            {newsItems.map(index => (
              <NewsItem key={index} index={index} />
            ))}
          </div>
        </section>

      </div>

    </div>
  );
};

export default App;