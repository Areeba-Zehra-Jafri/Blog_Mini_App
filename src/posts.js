// this is just a plain array, no useState needed
// it never changes so we keep it in its own file
const posts = [
  {
    id: 1,
    title: "Why I Started Coding",
    date: "March 1, 2025",
    tag: "Personal",
    summary: "A little story about how I got into programming and why I never looked back.",
    body: "I started coding in my second year. Honestly I had no idea what I was doing at first. Hours were spent just staring at errors. But slowly things started clicking — a loop working, a function returning the right value. That feeling became addictive. Now I can't imagine doing anything else."
  },
  {
    id: 2,
    title: "React useState Explained Simply",
    date: "March 8, 2025",
    tag: "React",
    summary: "useState confused me for weeks. Here's the explanation I wish I had.",
    body: "useState is just a way to make React remember something. When you write const [count, setCount] = useState(0), you're saying: remember the number 0, and give me a way to change it. Every time setCount is called, React re-renders the component with the new value. That's it."
  },
  {
    id: 3,
    title: "CSS Flexbox Cheatsheet",
    date: "March 14, 2025",
    tag: "CSS",
    summary: "The properties I always forget and have to Google every single time.",
    body: "justify-content aligns things horizontally. align-items aligns things vertically. flex-direction decides if children go in a row or column. gap adds spacing between children without touching margin. These four properties alone solve 90% of layout problems."
  },
  {
    id: 4,
    title: "How React Router Works",
    date: "March 20, 2025",
    tag: "React",
    summary: "Routing sounds scary but it's really just showing different components for different URLs.",
    body: "React Router watches the URL in your browser. When it matches a path you defined, it renders the component you told it to. BrowserRouter wraps everything. Routes holds all your Route definitions. Each Route has a path and an element. useNavigate lets you change the URL from code. useParams lets you read values from the URL."
  }
];

export default posts;