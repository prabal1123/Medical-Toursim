import '../styles/Blog.css';
import blog1 from '../assets/blog-1.jpg';
import blog2 from '../assets/blog-2.jpg';
import blog3 from '../assets/blog-3.jpg';

const posts = [
  {
    image: blog1,
    date: 'MAY 12, 2026',
    title: 'Why a Second Medical Opinion Changes Everything',
    excerpt: 'Before any major surgery, an independent expert review can clarify options and prevent overtreatment.',
  },
  {
    image: blog2,
    date: 'MAY 03, 2026',
    title: 'The Medical Visa Guide for India in 2026',
    excerpt: 'Documents, timelines and concierge support to make your travel paperwork effortless.',
  },
  {
    image: blog3,
    date: 'APR 24, 2026',
    title: 'Choosing Your Recovery Stay After Surgery',
    excerpt: 'From hospital-adjacent suites to wellness retreats — how to plan a calm, dignified recovery.',
  },
];

const Blog = () => {
  return (
    <section className="blog">
      <div className="blog-top">
        <div className="blog-top-left">
          <p className="blog-tag">JOURNAL</p>
          <h2 className="blog-title">From the Editor's Desk</h2>
        </div>
        <a href="#" className="blog-all">All articles →</a>
      </div>

      <div className="blog-grid">
        {posts.map((post, i) => (
          <div className="blog-card" key={i}>
            <div className="blog-img-wrap">
              <img src={post.image} alt={post.title} className="blog-img" />
            </div>
            <div className="blog-info">
              <p className="blog-date">{post.date}</p>
              <h3 className="blog-post-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>
              <a href="#" className="blog-read">Read more →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;