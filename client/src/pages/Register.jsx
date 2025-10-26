import { useState } from 'react';
import { authAPI } from '../../utils/api';
import '../styles/global.css';
import './Auth.css';

export const Register = () => {
  const [form, setForm] = useState({
    login: '',
    password: '',
    fullName: '',
    phone: '',
    email: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const response = await authAPI.register(form);
      setMessage(response.data.message);
      localStorage.setItem('sessionId', response.data.sessionId);
      setTimeout(() => {
        window.location.href = '/applications';
      }, 2000);
      
    } catch (error) {
      setError(error.response?.data?.error || 'Ошибка регистрации');
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Регистрация</h2>
        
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
              placeholder="Пароль (минимум 6 символов)"
              required
              minLength={6}
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              name="fullName"
              placeholder="ФИО"
              required
              pattern="[А-Яа-яЁё\s]+"
              title="Только русские буквы и пробелы"
              value={form.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="tel"
              name="phone"
              placeholder="Телефон: +7(XXX)-XXX-XX-XX"
              required
              pattern="\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}"
              title="Формат: +7(XXX)-XXX-XX-XX"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
            Зарегистрироваться
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Уже есть аккаунт? <a href="/login" style={{color: '#667eea'}}>Войти</a>
        </p>
      </div>
    </div>
  );
};