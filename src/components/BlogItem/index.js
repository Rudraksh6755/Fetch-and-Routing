// Write your JS code here
import {Link} from 'react-router-dom'
import './index.css'

const BlogItem = ({blogDetails}) => {
  const {id, title, imageUrl, author, topic} = blogDetails

  return (
    <li className="blog-item">
      <Link to={`/blogs/${id}`} className="blog-link">
        <img src={imageUrl} alt={title} className="blog-image" />
        <p className="blog-topic">{topic}</p>
        <h1 className="blog-title">{title}</h1>
        <p className="blog-author">{author}</p>
      </Link>
    </li>
  )
}

export default BlogItem
