// Write your JS code here
import BlogItem from '../BlogItem'
import './index.css'

const BlogList = ({blogsData}) => (
  <ul className="blog-list">
    {blogsData.map(blog => (
      <BlogItem key={blog.id} blogDetails={blog} />
    ))}
  </ul>
)

export default BlogList
