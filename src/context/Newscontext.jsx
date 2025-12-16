import { createContext, useContext, useState } from "react";

const Newscontext = createContext();

const Newscontextprovider = ({ children }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("india");

  const fetchNews = async (query = "india") => {
    setLoading(true);
    try {
     const API_KEY = "b0ebe700c3aa4fd89471af19fa4c94a2";

      const url = `https://newsapi.org/v2/everything?q=${query}&pageSize=100&language=en&sortBy=publishedAt&apiKey=${API_KEY}`;

      const res = await fetch(url);
      const data = await res.json();

      console.log("FULL RESPONSE:", data);
      console.log("NEWS COUNT:", data.articles?.length);

      // ✅ REMOVE NEWS WITHOUT IMAGE
      const filteredNews = (data.articles || []).filter(
        item => item.urlToImage && item.title
      );

      console.log("FILTERED NEWS COUNT:", filteredNews.length);

      setNews(filteredNews);
      setCategory(query);
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Newscontext.Provider value={{ news, fetchNews, loading, category }}>
      {children}
    </Newscontext.Provider>
  );
};

const useNewscontext = () => useContext(Newscontext);

export { Newscontextprovider, useNewscontext };
