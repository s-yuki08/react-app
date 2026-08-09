import { useState } from 'react';
import classes from './Contact.module.css'

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm({
      ...form,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log(form)

    alert('お問い合わせを送信しました')
  }

  const handleClear = () => {
    setForm({
      name: '',
      email: '',
      message: '',
    })
  }

  return (
    <div className={classes.contact}>
      <h1 className={classes.contact__title}>
        お問い合わせフォーム
      </h1>

      <form
        className={classes.contact__form}
        onSubmit={handleSubmit}
      >
        <div className={classes.contact__item}>
          <label
            htmlFor="name"
            className={classes.contact__label}
          >
            お名前
          </label>

          <input
            id="name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className={classes.contact__input}
            required
          />
        </div>

        <div className={classes.contact__item}>
          <label
            htmlFor="email"
            className={classes.contact__label}
          >
            メールアドレス
          </label>

          <input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={classes.contact__input}
            required
          />
        </div>

        <div className={classes.contact__item}>
          <label
            htmlFor="message"
            className={classes.contact__label}
          >
            本文
          </label>

          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            className={classes.contact__textarea}
            required
          />
        </div>

        <div className={classes.contact__buttons}>
          <button
            type="submit"
            className={classes.contact__button}
          >
            送信
          </button>


          <button
            type="button"
            className={classes.contact__button}
            onClick={handleClear}
          >
            クリア
          </button>
        </div>

      </form>
    </div>
  )
}

export default Contact