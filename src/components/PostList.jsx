import { posts } from '../data/posts'
import '../App.css'

const App = () => (
    <main>
        <div className="posts">
            <div className="posts__inner inner">
                <h1 className='posts__title'>記事一覧</h1>
                <div className="posts__lists">
                    {posts.map((post) => (
                        <a
                            href={`/posts/${post.id}`}
                            className="posts__list-archive-link"
                        >
                            <div className="posts__list-archive" key={post.id}>
                                <div className="posts__list-img">
                                    <img
                                        src={post.thumbnailUrl}
                                        alt={post.title}
                                    />
                                </div>
                                <div className="posts__list-body">
                                    <div className="posts__list-body-top">
                                        <time
                                            className="posts__list-body-time"
                                            dateTime={post.createdAt}
                                        >
                                            {new Date(post.createdAt).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })}
                                        </time>
                                        <div className="posts__list-body-categories">
                                            {post.categories.map((category) => (
                                                <span
                                                    className='posts__list-body-category'
                                                    key={category}
                                                >
                                                    {category}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="posts__list-body-title">
                                        {post.title}
                                    </div>
                                    <div
                                        className="posts__list-body-text"
                                        dangerouslySetInnerHTML={{ __html: post.content }}
                                    ></div>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    </main>
)

export default App