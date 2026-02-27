// components/Header.jsx
const Header = () => {
  return (
    <header className="header">
      <h2>My Project</h2>

      <div className="header_right">
        <div className="search_box">
          <input type="text" placeholder="Search" />
        </div>
        <img src="/avatar.png" className="avatar" />
      </div>
    </header>
  );
};

export default Header;
