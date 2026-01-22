import {Component} from 'react'
import Loader from 'react-loader-spinner'
import BlogList from '../BlogList'
import './index.css'

const blogsApiUrl = 'https://apis.ccbp.in/blogs'

class Home extends Component {
  state = {
    blogsData: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getBlogsData()
  }

  getBlogsData = async () => {
    const response = await fetch(blogsApiUrl)
    const data = await response.json()

    const updatedData = data.map(each => ({
      id: each.id,
      title: each.title,
      imageUrl: each.image_url,
      avatarUrl: each.avatar_url,
      author: each.author,
      topic: each.topic,
    }))

    this.setState({blogsData: updatedData, isLoading: false})
  }

  render() {
    const {blogsData, isLoading} = this.state

    if (isLoading) {
      return (
        <div data-testid="loader">
          <Loader type="TailSpin" color="#00bfff" height={50} width={50} />
        </div>
      )
    }

    return (
      <div className="home-container">
        {/* Profile Header for Test Cases 12 & 13 */}
        <div className="profile-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/profile-img.png"
            alt="profile"
            className="profile-image"
          />
          <h1 className="profile-name">Wade Warren</h1>
          <p className="profile-role">Software Developer at UK</p>
        </div>

        {/* Blog list */}
        <BlogList blogsData={blogsData} />
      </div>
    )
  }
}

export default Home
