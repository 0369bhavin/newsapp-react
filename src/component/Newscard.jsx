function Newscard({ details }) {
  return (
    <div className="card bg-base-100 shadow">
      <figure>
        <img
          src={details.urlToImage}
          alt={details.title}
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title line-clamp-2">{details.title}</h2>
        <p className="line-clamp-3">{details.description}</p>

        <a
          href={details.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 font-semibold"
        >
          Read more →
        </a>
      </div>
    </div>
  );
}

export default Newscard;
