import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

import ArticleCard from "./components/ArticleCard";
import ArticleDetail from "./components/ArticleDetail";

const ARTICLES_API =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api/articles";

function App() {
  const [articleList, setArticleList] = useState([]);
  const [activeArticle, setActiveArticle] = useState(null);
  const [screen, setScreen] = useState("list"); // list | original | updated
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    loadArticles();
  }, []);

  async function loadArticles() {
    try {
      setIsLoading(true);
      setErrorMsg("");

      const { data } = await axios.get(ARTICLES_API);
      setArticleList(data);
    } catch (err) {
      console.error(err);
      setErrorMsg(
        "Unable to load articles. Please check if the backend is running."
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function triggerScrape() {
    try {
      setIsLoading(true);
      setErrorMsg("");

      await axios.post("http://localhost:5000/api/scrape");

      // give backend some time to store data
      setTimeout(loadArticles, 2000);
    } catch (err) {
      setErrorMsg(
        err.response?.data?.error || "Article scraping failed. Try again later."
      );
      setIsLoading(false);
    }
  }
  function openArticle(article) {
    setActiveArticle(article);
    setScreen("original");
  }

  function goBack() {
    setActiveArticle(null);
    setScreen("list");
  }
  if (isLoading) {
    return (
      <div className="app-container center">
        <div className="loading">
          <div className="spinner" />
          <p>Fetching data…</p>
        </div>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="app-container center">
        <div className="error-message">
          <h2>Something went wrong</h2>
          <p>{errorMsg}</p>
          <button onClick={loadArticles} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (activeArticle) {
    return (
      <ArticleDetail
        article={activeArticle}
        viewMode={screen}
        setViewMode={setScreen}
        onBack={goBack}
      />
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>BeyondChats Articles</h1>
          <p className="subtitle">Read original and enhanced blog posts</p>
        </div>

        <button onClick={loadArticles} className="refresh-btn">
          Refresh
        </button>
      </header>

      <main className="main-content">
        {articleList.length === 0 ? (
          <div className="empty-state">
            <p>No articles available.</p>

            <button onClick={triggerScrape} className="scrape-btn">
              Scrape Articles
            </button>

            <small>This will collect the oldest blogs from BeyondChats</small>
          </div>
        ) : (
          <div className="articles-grid">
            {articleList.map((item) => (
              <ArticleCard
                key={item._id}
                article={item}
                onClick={() => openArticle(item)}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Article Management Dashboard</p>
      </footer>
    </div>
  );
}

export default App;
