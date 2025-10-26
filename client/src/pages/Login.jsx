import { useState } from 'react';
import './Auth.css';

export const Login = () => {
  const [form, setForm] = useState({
    login: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        localStorage.setItem('sessionId', data.sessionId);
        
        setTimeout(() => {
          if (data.isAdmin) {
            window.location.href = '/admin';
          } else {
            window.location.href = '/applications';
          }
        }, 1000);
      } else {
        setError(data.error || 'Ошибка авторизации');
      }
      
    } catch { 
      setError('Ошибка соединения с сервером');
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const testAdminLogin = () => {
    setForm({
      login: 'avto2024',
      password: 'pochali'
    });
  };

  const testUserLogin = () => {
    setForm({
      login: 'testuser',
      password: '123456'
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Вход в систему</h2>
        
        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="login"
              placeholder="Логин"
              required
              value={form.login}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Пароль"
              required
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
            Войти
          </button>
        </form>

        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <p>Тестовые доступы:</p>
          <button 
            type="button"
            onClick={testAdminLogin}
            className="btn btn-secondary"
            style={{ margin: '5px', padding: '8px 16px' }}
          >
            Войти как Админ
          </button>
          <button 
            type="button"
            onClick={testUserLogin}
            className="btn btn-secondary"
            style={{ margin: '5px', padding: '8px 16px' }}
          >
            Войти как Тестовый пользователь
          </button>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Нет аккаунта? <a href="/register" style={{color: '#667eea'}}>Зарегистрироваться</a>
        </p>
      </div>
    </div>
  );
};