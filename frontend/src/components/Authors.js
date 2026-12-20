import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_AUTHORS, AUTHOR_MUTATIONS } from "../graphql/operations";
import Status from "../components/Status";
const empty = { name: "", verified: false };
export default function Authors() {
  const { data, loading, error } = useQuery(GET_AUTHORS);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [createAuthor] = useMutation(AUTHOR_MUTATIONS.create, {
    refetchQueries: [GET_AUTHORS],
  });
  const [updateAuthor] = useMutation(AUTHOR_MUTATIONS.update, {
    refetchQueries: [GET_AUTHORS],
  });
  const [deleteAuthor] = useMutation(AUTHOR_MUTATIONS.delete, {
    refetchQueries: [GET_AUTHORS],
  });
  const submit = async (e) => {
    e.preventDefault();
    const input = { name: form.name.trim(), verified: form.verified };
    if (!input.name) return;
    try {
      if (editingId)
        await updateAuthor({ variables: { id: editingId, input } });
      else await createAuthor({ variables: { input } });
      setForm(empty);
      setEditingId(null);
    } catch (e) {
      alert(e.message);
    }
  };
  const edit = (a) => {
    setEditingId(a.id);
    setForm({ name: a.name, verified: a.verified });
  };
  const remove = async (id) => {
    if (window.confirm("Delete this author? Their reviews will also be deleted."))
      try {
        await deleteAuthor({ variables: { id } });
      } catch (e) {
        alert(e.message);
      }
  };
  return (
    <section>
      <h2>Authors</h2>
      <form className="form" onSubmit={submit}>
        <label>
          Author name
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={form.verified}
            onChange={(e) => setForm({ ...form, verified: e.target.checked })}
          />{" "}
          Verified author
        </label>
        <div>
          <button>{editingId ? "Update author" : "Add author"}</button>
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
      <Status loading={loading} error={error} />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Verified</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.authors.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.name}</td>
                <td>{a.verified ? "Yes" : "No"}</td>
                <td>
                  <button className="small" onClick={() => edit(a)}>
                    Edit
                  </button>{" "}
                  <button className="small danger" onClick={() => remove(a.id)}>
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
