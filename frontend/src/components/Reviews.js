import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import {
  GET_REVIEWS,
  GET_GAMES,
  GET_AUTHORS,
  REVIEW_MUTATIONS,
} from "../graphql/operations";
import Status from "../components/Status";
const empty = { rating: 8, content: "", authorId: "", gameId: "" };
export default function Reviews() {
  const reviews = useQuery(GET_REVIEWS);
  const games = useQuery(GET_GAMES);
  const authors = useQuery(GET_AUTHORS);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const refetch = [GET_REVIEWS];
  const [createReview] = useMutation(REVIEW_MUTATIONS.create, {
    refetchQueries: refetch,
  });
  const [updateReview] = useMutation(REVIEW_MUTATIONS.update, {
    refetchQueries: refetch,
  });
  const [deleteReview] = useMutation(REVIEW_MUTATIONS.delete, {
    refetchQueries: refetch,
  });
  const submit = async (e) => {
    e.preventDefault();
    const input = {
      rating: Number(form.rating),
      content: form.content.trim(),
      authorId: form.authorId,
      gameId: form.gameId,
    };
    if (!input.content || !input.authorId || !input.gameId) return;
    try {
      if (editingId)
        await updateReview({ variables: { id: editingId, input } });
      else await createReview({ variables: { input } });
      setForm(empty);
      setEditingId(null);
    } catch (e) {
      alert(e.message);
    }
  };
  const edit = (r) => {
    setEditingId(r.id);
    setForm({
      rating: r.rating,
      content: r.content,
      authorId: r.authorId,
      gameId: r.gameId,
    });
  };
  const remove = async (id) => {
    if (window.confirm("Delete this review?"))
      try {
        await deleteReview({ variables: { id } });
      } catch (e) {
        alert(e.message);
      }
  };
  const busy = reviews.loading || games.loading || authors.loading;
  const error = reviews.error || games.error || authors.error;
  return (
    <section>
      <h2>Reviews</h2>
      <form className="form" onSubmit={submit}>
        <label>
          Rating (1–10)
          <input
            type="number"
            min="1"
            max="10"
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: e.target.value })}
            required
          />
        </label>
        <label>
          Review content
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
          />
        </label>
        <label>
          Author
          <select
            value={form.authorId}
            onChange={(e) => setForm({ ...form, authorId: e.target.value })}
            required
          >
            <option value="">Select author</option>
            {authors.data?.authors.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Game
          <select
            value={form.gameId}
            onChange={(e) => setForm({ ...form, gameId: e.target.value })}
            required
          >
            <option value="">Select game</option>
            {games.data?.games.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </select>
        </label>
        <div>
          <button
            disabled={
              !games.data?.games.length || !authors.data?.authors.length
            }
          >
            {editingId ? "Update review" : "Add review"}
          </button>
          {editingId && (
            <button
              type="button"
              className="secondary"
              onClick={() => {
                setEditingId(null);
                setForm(empty);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
      <Status loading={busy} error={error} />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Rating</th>
              <th>Content</th>
              <th>Author</th>
              <th>Game</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.data?.reviews.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.rating}/10</td>
                <td>{r.content}</td>
                <td>{r.author.name}</td>
                <td>{r.game.title}</td>
                <td>
                  <button className="small" onClick={() => edit(r)}>
                    Edit
                  </button>{" "}
                  <button className="small danger" onClick={() => remove(r.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
