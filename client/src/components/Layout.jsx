import './Layout.css';

export const Layout = ({ children }) => {
  const isLoggedIn = localStorage.getItem('sessionId');
  
  const handleLogout = () => {
    localStorage.removeItem('sessionId');
    window.location.href = '/';
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <h1 className="logo">🚗 Едем, но это не точно</h1>
            <nav className="nav">
              <a href="/" className="nav-link">Главная</a>
              {isLoggedIn && (
                <>
                  <a href="/applications" className="nav-link">Мои заявки</a>
                  <a href="/admin" className="nav-link">Админ-панель</a>
                  <button 
                    onClick={handleLogout}
                    className="nav-link logout-btn"
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Выйти
                  </button>
                </>
              )}
              {!isLoggedIn && (
                <>
                  <a href="/register" className="nav-link">Регистрация</a>
                  <a href="/login" className="nav-link">Войти</a>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>
      
      <main className="main">
        <div className="container">
          {children}
        </div>
      </main>
    </div>
  );
};