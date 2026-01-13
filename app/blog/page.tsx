const posts = [
  {
    id: "1",
    title: "Noaptea campionilor",
    content: "Match highlight cu POV cinematic și recapitulare de strategie.",
    media: "Video + galerie foto",
    likes: 128,
    dislikes: 4,
    hearts: 18,
    comments: [
      {
        id: "c1",
        author: "Mira",
        text: "Montajul e insane!",
        edited: false,
        likes: 12,
      },
      {
        id: "c2",
        author: "Zed",
        text: "Am editat după feedback. (edited)",
        edited: true,
        likes: 4,
      },
    ],
  },
  {
    id: "2",
    title: "Tutorial loadout secret",
    content: "Setări, sensibilitate și macro de movement pentru speedrun.",
    media: "Text + imagine",
    likes: 92,
    dislikes: 2,
    hearts: 9,
    comments: [
      {
        id: "c3",
        author: "Rina",
        text: "Mulțumesc!",
        edited: false,
        likes: 6,
      },
    ],
  },
];

export default function BlogPage() {
  return (
    <div className="grid">
      <section>
        <h1 className="section-title">Blog cu media și reacții</h1>
        <p style={{ color: "var(--muted)", marginBottom: 24 }}>
          Postezi text, video, imagini. Utilizatorii pot da like/dislike, comenta, edita sau șterge comentarii.
        </p>
      </section>
      {posts.map((post) => (
        <article key={post.id} className="card blog-post">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 8 }}>{post.title}</h2>
              <p style={{ color: "var(--muted)", marginBottom: 12 }}>{post.content}</p>
              <span className="badge">{post.media}</span>
            </div>
            <div style={{ textAlign: "right" }}>
              <div>❤️ {post.hearts}</div>
              <div>👍 {post.likes} · 👎 {post.dislikes}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="button" type="button">
              Like
            </button>
            <button className="button secondary" type="button">
              Dislike
            </button>
            <button className="button secondary" type="button">
              Heart (owner)
            </button>
          </div>
          <div>
            <strong>Comentarii</strong>
            {post.comments.map((comment) => (
              <div key={comment.id} className="comment">
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>
                    <strong>{comment.author}</strong> {comment.edited && <em style={{ color: "var(--muted)" }}>edited</em>}
                  </span>
                  <span style={{ color: "var(--muted)" }}>👍 {comment.likes}</span>
                </div>
                <p>{comment.text}</p>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="button secondary" type="button">
                    Like
                  </button>
                  <button className="button secondary" type="button">
                    Edit
                  </button>
                  <button className="button secondary" type="button">
                    Șterge
                  </button>
                </div>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
