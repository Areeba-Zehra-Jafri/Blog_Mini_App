// useNavigate is react-router's hook for changing the URL from code
import { useNavigate } from "react-router-dom";
import "./PostCard.css";

function PostCard({ post }) {
  const navigate = useNavigate();

  return (
    // clicking the whole card navigates to /post/1 or /post/2 etc
    <div className="card" onClick={() => navigate(`/post/${post.id}`)}>
      <span className="tag">{post.tag}</span>
      <h3>{post.title}</h3>
      <p className="date">{post.date}</p>
      <p className="summary">{post.summary}</p>
      <span className="read">Read more →</span>
    </div>
  );
}

export default PostCard;