import posts from "../posts";       // import the static data
import PostCard from "../components/PostCard";

function Home() {
  return (
    <div id="home">
      <h2>My Blog</h2>
      <p className="subtitle">random things i've learned</p>

      {/* map over every post and render a card for each one */}
      <div id="grid">
        {posts.map(post => (
          // key is required by React when rendering lists
          // we pass the whole post object as a prop to PostCard
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export default Home;