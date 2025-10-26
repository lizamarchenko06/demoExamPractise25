import { useState, useEffect } from 'react';
import './Applications.css';

export const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [cars, setCars] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    address: '',
    contactPhone: '',
    desiredDate: '',
    desiredTime: '',
    licenseSeries: '',
    licenseNumber: '',
    licenseIssueDate: '',
    paymentType: 'cash',
    carId: ''
  });

  // Загружаем заявки и автомобили
  useEffect(() => {
    loadApplications();
    loadCars();
  }, []);

  const loadApplications = async () => {
    try {
      const sessionId = localStorage.getItem('sessionId');
      const response = await fetch('http://localhost:5000/api/applications', {
        headers: {
          'Authorization': sessionId
        }
      });

      if (response.ok) {
        const data = await response.json();
        setApplications(data);
      } else {
        console.error('Ошибка загрузки заявок');
      }
    } catch (error) {
      console.error('Ошибка:', error);
    }
  };

  const loadCars = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/cars');
      const data = await response.json();
      setCars(data);
    } catch (error) {
      console.error('Ошибка загрузки автомобилей:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const sessionId = localStorage.getItem('sessionId');
      const response = await fetch('http://localhost:5000/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': sessionId
        },
        body: JSON.stringify(form)
      });

      if (response.ok) {
        alert('Заявка успешно создана!');
        setShowForm(false);
        setForm({
          address: '',
          contactPhone: '',
          desiredDate: '',
          desiredTime: '',
          licenseSeries: '',
          licenseNumber: '',
          licenseIssueDate: '',
          paymentType: 'cash',
          carId: ''
        });
        loadApplications();
      } else {
        alert('Ошибка создания заявки');
      }
    } catch {
      alert('Ошибка соединения с сервером');
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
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

  const getStatusClass = (status) => {
    return `status-${status}`;
  };

  return (
    <div className="applications-page">
      <div className="page-header">
        <h2>Мои заявки на тест-драйв</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary"
        >
          {showForm ? 'Отмена' : '+ Новая заявка'}
        </button>
      </div>

      {/* Форма создания заявки */}
      {showForm && (
        <div className="application-form-card">
          <h3>Новая заявка на тест-драйв</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  name="address"
                  placeholder="Адрес"
                  required
                  value={form.address}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <input
                  type="tel"
                  name="contactPhone"
                  placeholder="Контактный телефон"
                  required
                  value={form.contactPhone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Желаемая дата:</label>
                <input
                  type="date"
                  name="desiredDate"
                  required
                  value={form.desiredDate}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Желаемое время:</label>
                <input
                  type="time"
                  name="desiredTime"
                  required
                  value={form.desiredTime}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  name="licenseSeries"
                  placeholder="Серия ВУ"
                  required
                  value={form.licenseSeries}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="licenseNumber"
                  placeholder="Номер ВУ"
                  required
                  value={form.licenseNumber}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Дата выдачи ВУ:</label>
                <input
                  type="date"
                  name="licenseIssueDate"
                  required
                  value={form.licenseIssueDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Выберите автомобиль:</label>
              <select
                name="carId"
                required
                value={form.carId}
                onChange={handleChange}
              >
                <option value="">-- Выберите автомобиль --</option>
                {cars.map(car => (
                  <option key={car.id} value={car.id}>
                    {car.brand} {car.model}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Способ оплаты:</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="paymentType"
                    value="cash"
                    checked={form.paymentType === 'cash'}
                    onChange={handleChange}
                  />
                  Наличные
                </label>
                <label>
                  <input
                    type="radio"
                    name="paymentType"
                    value="card"
                    checked={form.paymentType === 'card'}
                    onChange={handleChange}
                  />
                  Банковская карта
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              Отправить заявку
            </button>
          </form>
        </div>
      )}

      {/* Список заявок */}
      <div className="applications-list">
        <h3>История заявок ({applications.length})</h3>
        
        {applications.length === 0 ? (
          <div className="no-applications">
            <p>У вас пока нет заявок на тест-драйв</p>
          </div>
        ) : (
          applications.map(application => (
            <div key={application.id} className={`application-card ${getStatusClass(application.status)}`}>
              <div className="application-header">
                <h4>{application.Car.brand} {application.Car.model}</h4>
                <span className={`status-badge ${getStatusClass(application.status)}`}>
                  {getStatusText(application.status)}
                </span>
              </div>
              
              <div className="application-details">
                <p><strong>Дата и время:</strong> {application.desiredDate} в {application.desiredTime}</p>
                <p><strong>Адрес:</strong> {application.address}</p>
                <p><strong>Телефон:</strong> {application.contactPhone}</p>
                <p><strong>Водительское удостоверение:</strong> {application.licenseSeries} {application.licenseNumber}</p>
                <p><strong>Оплата:</strong> {application.paymentType === 'cash' ? 'Наличные' : 'Банковская карта'}</p>
                
                {application.rejectionReason && (
                  <p><strong>Причина отказа:</strong> {application.rejectionReason}</p>
                )}
              </div>
              
              <div className="application-date">
                Подана: {new Date(application.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};