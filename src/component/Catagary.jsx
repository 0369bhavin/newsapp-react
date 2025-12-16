import { useNewscontext } from "../context/Newscontext";

function Catagary({ className = "" }) {
  const { fetchNews, category } = useNewscontext();

  const categories = [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
  ];

  return (
    <div className={className}>
      <div className="max-w-full m-auto flex overflow-x-auto px-4 gap-3 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => fetchNews(cat)}
            className={`btn whitespace-nowrap ${
              category === cat
                ? "btn-primary"
                : "btn-soft btn-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Catagary;
