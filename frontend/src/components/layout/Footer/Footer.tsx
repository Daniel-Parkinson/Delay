import "./Footer.scss";


function Footer() {
  return (
    <footer className="footer">
      <p>A React E-commerce platform.</p>
      <p>Backend written in TypeScript using Apollo GraphQL, running in Node. Search functionality provided by Meilisearch and Sequin.</p>
      <p>Feel free to log in with a Google account to explore.</p>
      <a href="https://danparkinson.dev">danparkinson.dev</a>
    </footer>
  )
}

export default Footer;
