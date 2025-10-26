import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Register } from './pages/Register';
import { Login } from './pages/Login';
import { Applications } from './pages/Applications';
import { Admin } from './pages/Admin';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={
            <div className="card">
              <h2>Добро пожаловать на портал "Едем, но это не точно"! 🚗</h2>
              <p>Записывайтесь на тест-драйв понравившегося автомобиля!</p>
              <div style={{ marginTop: '2rem' }}>
                <a href="/register" className="btn btn-primary" style={{marginRight: '1rem'}}>
                  Зарегистрироваться
                </a>
                <a href="/login" className="btn btn-secondary">
                  Войти
                </a>
              </div>
              
              <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <h4>Тестовые доступы:</h4>
                <p><strong>Админ:</strong> login: avto2024, password: pochali</p>
                <p><strong>Пользователь:</strong> login: testuser, password: 123456</p>
              </div>
            </div>
          } />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;