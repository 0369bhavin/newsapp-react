import { useEffect } from "react";
import { useNewscontext } from "../context/Newscontext";
import Loader from "../component/Loder";
import Wriper from "../component/Wriper";
import Newscard from "../component/Newscard";

const Newspage = () => {
  const { fetchNews, news, loading } = useNewscontext();
  console.log("NEWS LENGTH:", news.length);

  useEffect(() => {
    fetchNews("general"); // 👈 loads default "general"
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader />
      </div>
    );
  }

  return (
    <Wriper>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {news.length === 0 && (
          <p className="text-center col-span-full">No news found</p>
        )}

        {news
          .filter((item) => item.urlToImage) // ✅ only keep items with an image
          .map((item, i) => (
            <Newscard
              key={item.url || i}
              details={{
                title: item.title,
                description: item.description,
                url: item.url,
                urlToImage: item.urlToImage,
                source: item.source?.name,
              }}
            />
          ))}
      </div>
    </Wriper>
  );
};

export default Newspage;