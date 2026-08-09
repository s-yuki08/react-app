import { Link } from 'react-router-dom';
import { posts } from '../../data/posts'
import classes from './Home.module.css'
import Category from '../Category'

const App = () => (
  <div className={classes.posts}>
    <div className="inner">
      <h1 className={classes.posts__title}>記事一覧</h1>
      <div className={classes.posts__lists}>
        {posts.map((post) => (
          <Link
            to={`/posts/${post.id}`}
            className={classes['posts__list-archive-link']}
            key={post.id}
          >
            <div className={classes['posts__list-archive']}>
              <div className={classes['posts__list-img']}>
                <img
                  src={post.thumbnailUrl}
                  alt={post.title}
                />
              </div>
              <div className={classes['posts__list-body']}>
                <div className={classes['posts__list-body-top']}>
                  <time
                    className={classes['posts__list-body-time']}
                    dateTime={post.createdAt}
                  >
                    {new Date(post.createdAt).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </time>
                  <div className={classes['posts__list-body-categories']}>
                    {post.categories.map((category) => (
                      <Category key={category}>{category}</Category>
                    ))}
                  </div>
                </div>
                <div className={classes['posts__list-body-title']}>
                  {post.title}
                </div>
                <div
                  className={classes['posts__list-body-text']}
                  dangerouslySetInnerHTML={{ __html: post.content }}
                ></div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </div>
)

export default App
