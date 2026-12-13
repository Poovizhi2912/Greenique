import { BLOG_POSTS, BLOG_TOOLS, getBlogPost } from "@/data/blogs";
import { useBlogNavigation, useCartState, useNavigationState } from "@/store";
import { formatInr, usdToInr } from "@/utils/currency";
import { CartIcon } from "../assets/icons/Icons";

export default function Blogs() {
  const { setCurrentPage } = useNavigationState();
  const { activeArticleId, articlePlantContext, openArticle, closeArticle } = useBlogNavigation();
  const addItem = useCartState((state) => state.addItem);

  const article = activeArticleId ? getBlogPost(activeArticleId) : null;

  if (article) {
    const morePosts = BLOG_POSTS.filter((post) => post.id !== article.id);
    const tools =
      article.relatedToolIds
        ?.map((toolId) => BLOG_TOOLS[toolId])
        .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool)) ?? [];

    return (
      <div className="gs-page-container blog-page">
        <div className="blog-article-topbar">
          <nav className="gs-breadcrumb" aria-label="Breadcrumb">
            <button type="button" onClick={() => setCurrentPage("home")}>
              Home
            </button>
            <span>›</span>
            <button type="button" onClick={closeArticle}>
              Blogs
            </button>
            <span>›</span>
            <strong>{article.title}</strong>
          </nav>
          <button type="button" className="blog-back-link" onClick={closeArticle}>
            ‹ Back to Blogs
          </button>
        </div>

        <div className="blog-article-layout">
          <article className="blog-article-main">
            {articlePlantContext && (
              <p className="blog-article-plant-context">
                Full guide for <strong>{articlePlantContext.name}</strong> (from Plant Care)
              </p>
            )}
            <span className="gs-badge-green">
              {article.featured ? "Featured Story" : "Story"} · {article.readTimeMin} min read
            </span>
            <h1>{article.title}</h1>
            <p className="blog-article-meta">
              {article.author} – {article.authorRole} · {article.published}
            </p>
            <div className="blog-article-hero">
              <img
                src={articlePlantContext?.image ?? article.heroImage}
                alt=""
              />
            </div>
            <p className="blog-article-intro">{article.intro}</p>

            {article.sections.map((section) => (
              <section key={section.heading} className="blog-article-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}

            {article.proTip && (
              <aside className="blog-pro-tip">
                <span className="blog-pro-tip-label">Nursery Pro Tip</span>
                <p>{article.proTip}</p>
              </aside>
            )}
          </article>

          <aside className="blog-article-sidebar">
            {tools.length > 0 && (
              <div className="blog-sidebar-card">
                <h3>Tools Mentioned in This Guide</h3>
                <ul className="blog-tool-list">
                  {tools.map((tool) => (
                    <li key={tool.cartId}>
                      <img src={tool.image} alt="" />
                      <div>
                        <strong>{tool.name}</strong>
                        <span>{formatInr(usdToInr(tool.priceUsd))}</span>
                      </div>
                      <button
                        type="button"
                        className="plant-add-btn blog-tool-add"
                        onClick={() => {
                          addItem({
                            id: tool.cartId,
                            name: tool.name,
                            subtitle: tool.subtitle,
                            sku: tool.sku,
                            price: usdToInr(tool.priceUsd),
                            quantity: 1,
                            image: tool.image,
                          });
                          setCurrentPage("shop");
                        }}
                      >
                        <CartIcon />
                        Add
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="blog-sidebar-card">
              <h3>More from Green Shop</h3>
              <ul className="blog-more-list">
                {morePosts.map((post) => (
                  <li key={post.id}>
                    <button type="button" onClick={() => openArticle(post.id)}>
                      {post.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="gs-page-container blog-page">
      <nav className="gs-breadcrumb" aria-label="Breadcrumb">
        <button type="button" onClick={() => setCurrentPage("home")}>
          Home
        </button>
        <span>›</span>
        <strong>Blogs</strong>
      </nav>

      <header className="blog-list-header">
        <span className="pc-eyebrow">GREEN SHOP JOURNAL</span>
        <h1>Plant stories, care guides &amp; inspiration</h1>
        <p>Read featured guides from our botanical editors. Open an article only when you are ready.</p>
      </header>

      <div className="blog-list-grid">
        {BLOG_POSTS.map((post) => (
          <article key={post.id} className="blog-list-card">
            <img src={post.heroImage} alt="" className="blog-list-card-img" />
            <div className="blog-list-card-body">
              {post.featured && <span className="gs-badge-green">Featured</span>}
              <h2>{post.title}</h2>
              <p className="blog-list-card-meta">
                {post.readTimeMin} min read · {post.published}
              </p>
              <p className="blog-list-card-excerpt">{post.excerpt}</p>
              <button type="button" className="gs-btn-primary" onClick={() => openArticle(post.id)}>
                Read full article
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}