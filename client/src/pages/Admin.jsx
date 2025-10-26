import { useState, useEffect } from 'react';
import './Admin.css';

export const Admin = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const sessionId = localStorage.getItem('sessionId');
      const response = await fetch('http://localhost:5000/api/admin/applications', {
        headers: {
          'Authorization': sessionId
        }
      });

      if (response.ok) {
        const data = await response.json();
        setApplications(data);
      } else {
        alert('Ошибка загрузки заявок');
      }
    } catch {
      alert('Ошибка соединения с сервером');
    } finally {
      setLoading(false);
    }
  };

  const updateApplicationStatus = async (applicationId, status, rejectionReason = '') => {
    try {
      const sessionId = localStorage.getItem('sessionId');
      const response = await fetch(`http://localhost:5000/api/admin/applications/${applicationId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': sessionId
        },
        body: JSON.stringify({
          status,
          rejectionReason
        })
      });

      if (response.ok) {
        alert('Статус заявки обновлен');
        loadApplications();
      } else {
        alert('Ошибка обновления статуса');
      }
    } catch {
      alert('Ошибка соединения с сервером');
    }
  };

  const handleReject = (applicationId) => {
    const reason = prompt('Введите причину отказа:');
    if (reason) {
      updateApplicationStatus(applicationId, 'rejected', reason);
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      'pending': '⏳ Ожидание',
      'approved': '✅ Одобрено',
      'completed': '🎉 Выполнено',
      'rejected': '❌ Отклонено'
    };
    return statusMap[status] || status;
  };

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  return (
    <div className="admin-page">
      <div className="page-header">
        <h2>📊 Панель администратора</h2>
        <div className="stats">
          <span>Всего заявок: {applications.length}</span>
          <span>Ожидание: {applications.filter(app => app.status === 'pending').length}</span>
        </div>
      </div>

      <div className="applications-grid">
        {applications.map(application => (
          <div key={application.id} className="admin-application-card">
            <div className="application-info">
              <div className="user-info">
                <h4>{application.User.fullName}</h4>
                <p>📞 {application.User.phone}</p>
                <p>📧 {application.User.email}</p>
                <p>👤 Логин: {application.User.login}</p>
              </div>

              <div className="car-info">
                <h4>🚗 {application.Car.brand} {application.Car.model}</h4>
                <p>📅 {application.desiredDate} в {application.desiredTime}</p>
                <p>🏠 {application.address}</p>
                <p>📞 {application.contactPhone}</p>
              </div>

              <div className="license-info">
                <p>📋 ВУ: {application.licenseSeries} {application.licenseNumber}</p>
                <p>🗓️ Выдано: {application.licenseIssueDate}</p>
                <p>💳 Оплата: {application.paymentType === 'cash' ? 'Наличные' : 'Карта'}</p>
              </div>

              <div className="application-status">
                <strong>Статус:</strong>
                <span className={`status status-${application.status}`}>
                  {getStatusText(application.status)}
                </span>
              </div>

              {application.rejectionReason && (
                <div className="rejection-reason">
                  <strong>Причина отказа:</strong>
                  <p>{application.rejectionReason}</p>
                </div>
              )}
            </div>

            <div className="admin-actions">
              <button
                onClick={() => updateApplicationStatus(application.id, 'approved')}
                className="btn btn-success"
                disabled={application.status === 'approved'}
              >
                Одобрить
              </button>
              
              <button
                onClick={() => updateApplicationStatus(application.id, 'completed')}
                className="btn btn-info"
                disabled={application.status === 'completed'}
              >
                Выполнено
              </button>
              
              <button
                onClick={() => handleReject(application.id)}
                className="btn btn-danger"
                disabled={application.status === 'rejected'}
              >
                Отклонить
              </button>
            </div>
          </div>
        ))}
      </div>

      {applications.length === 0 && (
        <div className="no-applications">
          <p>Нет заявок для отображения</p>
        </div>
      )}
    </div>
  );
};