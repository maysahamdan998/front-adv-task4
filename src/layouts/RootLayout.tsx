import { Outlet, NavLink } from "react-router-dom";
import "./RootLayout.css";

const RootLayout = () => {
  return (
    <div className="fx-main-wrapper">
      
      {/* Sidebar */}
      <aside className="fx-sidebar-container">
        <div className="fx-logo-section">
          focal <span style={{color: '#000'}}>X</span>
        </div>

        <div className="fx-user-profile">
          <img 
            src="https://via.placeholder.com/120" 
            alt="User" 
            className="fx-avatar-img" 
          />
          <div className="fx-user-name">Mohammed Alkordy</div>
        </div>

        <nav className="fx-nav-menu">
          <NavLink to="/products" className={({isActive}) => isActive ? "fx-nav-item fx-active-link" : "fx-nav-item"}>
            <img src="/images/products.png" alt="" />
            Products
          </NavLink>
          <NavLink to="/favorites" className="fx-nav-item">
          <img src="/images/bookmark.png" alt="" />
          Favorites</NavLink>
          <NavLink to="/order-list" className="fx-nav-item">
          <img src="/images/bookmark.png" alt="" />
          order list</NavLink>
        </nav>

        <a href="#logout" className="fx-logout-btn">
          Logout <span>➜</span>
        </a>
      </aside>

      {/* Main Content Area */}
      <div className="fx-right-layout">
        
        {/* <header className="fx-top-navbar">
  
        </header> */}

        <main className="fx-page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default RootLayout;