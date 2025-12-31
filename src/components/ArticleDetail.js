import "./ArticleDetail.css";

function ArticleDetail({ article, viewMode, setViewMode, onBack }) {
  const hasEnhancedContent =
    typeof article.updatedContent === "string" &&
    article.updatedContent.trim() !== "";

  const publishedAt = article.createdAt
    ? new Date(article.createdAt).toLocaleString("en-US", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Publish date unavailable";

  function renderTextBlocks(text) {
    if (!text) {
      return <p className="content-paragraph">No content available.</p>;
    }

    return text.split("\n\n").map((block, idx) => {
      const cleanedText = block.trim();

      const looksLikeHeading =
        cleanedText.startsWith("#") ||
        (cleanedText.length < 90 && cleanedText === cleanedText.toUpperCase());

      if (looksLikeHeading) {
        return (
          <h2 key={idx} className="content-heading">
            {cleanedText.replace(/^#+\s*/, "")}
          </h2>
        );
      }

      const looksLikeListItem = /^[\-\*\d]\s/.test(cleanedText);

      if (looksLikeListItem) {
        return (
          <li key={idx} className="content-list-item">
            {cleanedText}
          </li>
        );
      }

      return (
        <p key={idx} className="content-paragraph">
          {cleanedText}
        </p>
      );
    });
  }

  function resolveContent() {
    if (viewMode === "updated" && hasEnhancedContent) {
      return article.updatedContent;
    }
    return article.content;
  }

  return (
    <section className="article-detail">
      <div className="detail-header">
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>

        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === "original" ? "active" : ""}`}
            onClick={() => setViewMode("original")}
          >
            Original
          </button>

          {hasEnhancedContent && (
            <button
              className={`toggle-btn ${viewMode === "updated" ? "active" : ""}`}
              onClick={() => setViewMode("updated")}
            >
              Enhanced
            </button>
          )}
        </div>
      </div>

      <article className="article-content-wrapper">
        <header className="article-header">
          <h1 className="article-title">
            {article.title?.trim() || "Untitled Article"}
          </h1>

          <div className="article-meta-info">
            <span className="meta-item">Published on {publishedAt}</span>

            {article.url && (
              <a
                className="meta-item link"
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View source
              </a>
            )}
          </div>
        </header>

        <div className="article-body">
          <div className="content-container">
            {renderTextBlocks(resolveContent())}
          </div>

          {Array.isArray(article.references) &&
            article.references.length > 0 &&
            viewMode === "updated" && (
              <aside className="references-section">
                <h3 className="references-title">References</h3>
                <ul className="references-list">
                  {article.references.map((link, i) => (
                    <li key={i}>
                      <a href={link} target="_blank" rel="noopener noreferrer">
                        {i + 1}. {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
        </div>
      </article>
    </section>
  );
}
export default ArticleDetail;
