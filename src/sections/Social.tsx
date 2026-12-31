export default function Social() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" id="social">
      <p>© {currentYear} Kiran Adhikari</p>
      <p>Designed &amp; built with React and TypeScript.</p>
    </footer>
  );
}
