import classes from './Header.module.css'

const Header = () => (
  <header className={classes.header}>
    <div className={classes.header__inner}>
      <a
        href=""
        className={classes.header__logo}>
        blog
      </a>
      <nav className={classes['header__nav-lists']}>
        <a
          href=''
          className={classes['header__nav-list']}
        >
          お問い合わせ
        </a>
      </nav>
    </div>
  </header>
)

export default Header
