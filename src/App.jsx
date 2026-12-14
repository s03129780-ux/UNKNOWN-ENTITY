import { useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "н9известны1",
      text: "живы ли м9?",
      image: null,
    },
    {
      id: 2,
      author: "с1стемный_объект",
      text: "я в1жу.",
      image: null,
    },
  ]);

  const [message, setMessage] = useState("");
  const [photo, setPhoto] = useState(null);

  function addPost() {
    if (!message.trim() && !photo) return;

    setPosts([
      {
        id: Date.now(),
        author: "неизвестный_пользователь",
        text: message,
        image: photo,
      },
      ...posts,
    ]);

    setMessage("");
    setPhoto(null);
  }

  return (
    <div className="app">
      <div className="code-rain" aria-hidden="true">

{Array.from({ length: 5 }, (_, i) => (
  <span key={i}>
    {"10100101011010100101\n".repeat(12)}
  </span>
))}

</div>
      <header className="topbar">
        <h1>UNKNOWN ENTITY<span>_</span></h1>
        <div>СТАТУС: В СЕТИ</div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <h3>НАВИГАЦИЯ</h3>
          <button>ЛЕНТА</button>
          <button>ПРОФИЛИ</button>
          <button>СООБЩЕНИЯ</button>
          <button>ЧАТ-К0МНАТА</button>
          <button>АРХИВ</button>
          <button>ПОТЕРЯННЫЕ ФАЙЛЫ</button>

          <div className="system">
            <p>СИСТЕМНОЕ СООБЩЕНИЕ</p>
            <span>Ты действительно здесь?</span>
          </div>
        </aside>

        <main className="feed">
          <h2>network feed</h2>

          <div className="composer">
            <textarea
              placeholder="Напишите что-нибудь..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <label className="upload">
              ПРИКРЕПИТЬ Ф0ТО
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) setPhoto(URL.createObjectURL(file));
                }}
                hidden
              />
            </label>

            {photo && <img src={photo} className="preview" alt="Предпросмотр" />}

            <button onClick={addPost}>0ПУБЛИК0ВАТЬ</button>
          </div>

          {posts.map((post) => (
            <article className="post" key={post.id}>
              <h3>◉ {post.author}</h3>
              <p>{post.text}</p>
              {post.image && (
                <img src={post.image} className="post-image" alt="Фото публикации" />
              )}
              <small>ЗАПИСЬ в СИСТЕМ1 // {post.id}</small>
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}

export default App;