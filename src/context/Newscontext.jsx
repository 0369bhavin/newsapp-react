import { createContext, useContext, useState } from "react";

const Newscontext = createContext();

const Newscontextprovider = ({ children }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("india");

const fetchNews = async (query = "general") => {
  setLoading(true);
  try {
    const API_KEY = "pub_d2b5fa877c4d448d924e8385d36979bf";

    // 👇 category string is passed as q
    const url = `https://newsdata.io/api/1/news?apikey=${API_KEY}&q=${query}&language=en&country=in`;

    const res = await fetch(url);
    const data = await res.json();

    console.log("FULL RESPONSE:", data);
    console.log("NEWS COUNT:", data.results?.length);

    const filteredNews = (data.results || []).filter(
      item => item.image_url && item.title
    );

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