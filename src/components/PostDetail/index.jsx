import { useParams, Link } from 'react-router-dom'
import { posts } from '../../data/posts'
import classes from './PostDetail.module.css'
import Category from '../Category'

const PostDetail = () => {

  const { id } = useParams();
  const post = posts.find((post) => String(post.id) === id)

  if (!post) {
    return (
      <main>
        <p>記事がありませんでした</p>
      </main>
    );
  }

  return (
    <div className={classes.detail} >
      <div className="inner">
        <div className={classes.detail__img}>
          <img
            src={post.thumbnailUrl}
            alt={post.title}
          />
        </div>

        <div className={classes['detail__body']}>
          <div className={classes['detail__body-top']}>
            <time
              className={classes['detail__body-time']}
              dateTime={post.createdAt}
            >
              {new Date(post.createdAt).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })}
            </time>
            <div className={classes['detail__body-categories']}>
              {post.categories.map((category) => (
                <Category key={category}>{category}</Category>
              ))}
            </div>
          </div>
          <div className={classes['detail__body-title']}>
            {post.title}
          </div>
          <div
            className={classes['detail__body-text']}
            dangerouslySetInnerHTML={{ __html: post.content }}
          ></div>

          <div className={classes['detail__back']}>
            <Link to="/" className={classes['detail__back-link']}>
              記事一覧へ戻る
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;