import React from 'react';

const NewsItem = ({ index }) => {
  return (
    <div className="news-item">
      News #{index}
    </div>
  );
};

export default NewsItem;