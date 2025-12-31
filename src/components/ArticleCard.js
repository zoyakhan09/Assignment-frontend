import "./ArticleCard.css";
function ArticleCard({ article, onClick }) {
  const isEnhanced =
    typeof article.updatedContent === "string" &&
    article.updatedContent.trim() !== "";

  const publishedDate = article.createdAt
    ? new Date(article.createdAt).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Unknown date";

  function getPreviewText(text, limit = 150) {
    if (!text) return "Content not available.";
    return text.length > limit ? `${text.slice(0, limit)}...` : text;
  }

  return (
    <article className="article-card" onClick={onClick}>
      <header className="article-card-header">
        <h3 className="article-title">
          {article.title?.trim() || "Untitled Article"}
        </h3>

        {isEnhanced && <span className="badge updated-badge">Enhanced</span>}
      </header>

      <section className="article-card-body">
        <p className="article-preview">{getPreviewText(article.content)}</p>

        <div className="article-meta">
          <span className="date">Published on {publishedDate}</span>

          {isEnhanced && (
            <span className="status">Updated version available</span>
          )}
        </div>
      </section>

      <footer className="article-card-footer">
        {Array.isArray(article.references) && article.references.length > 0 && (
          <span className="references-count">
            {article.references.length} reference
            {article.references.length > 1 ? "s" : ""}
          </span>
        )}

        <button className="read-more-btn">View Article</button>
      </footer>
    </article>
  );
}
export default ArticleCard;
