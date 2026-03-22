// useParams reads values from the URL — /post/3 gives us { id: "3" }
// useNavigate lets us go back to home
import { useParams, useNavigate } from "react-router-dom";
import posts from "../posts";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // useParams gives strings, post ids are numbers, so we convert with Number()
  const post = posts.find(p => p.id === Number(id));

  // safety check — if someone types a wrong id in URL
  if (!post) return <p>Post not found.</p>;

  return (
    <div id="detail">
      <button onClick={() => navigate('/')}>← Back</button>
      <span className="tag">{post.tag}</span>
      <h2>{post.title}</h2>
      <p className="date">{post.date}</p>
      <p id="body">{post.body}</p>
    </div>
  );
}

export default PostDetail;