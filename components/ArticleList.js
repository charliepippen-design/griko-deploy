import Link from "next/link";
import Icon from "./Icon";

export default function ArticleList({ articles, headingLevel = "h2" }) {
  const Heading = headingLevel;
  return (
    <ul className="article-list">
      {articles.map((article) => (
        <li key={article.slug}>
          <Link href={article.path} className="article-row">
            <time dateTime={article.date}>{article.dateLabel}</time>
            <span className="article-row-body">
              <Heading>{article.title}</Heading>
              <span className="article-row-desc">{article.description}</span>
            </span>
            <Icon name="arrow" size={20} className="article-row-arrow" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
