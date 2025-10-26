const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { sequelize, User, Car, Application } = require('./models');

const app = express();
const PORT = 5000;

// Настраиваем middleware
app.use(cors()); 
app.use(bodyParser.json()); 

const sessions = {};

// Middleware для проверки авторизации
const checkAuth = (req, res, next) => {
  const sessionId = req.headers.authorization;
  if (!sessionId || !sessions[sessionId]) {
    return res.status(401).json({ error: 'Не авторизован' });
  }
  req.user = sessions[sessionId];
  next();
};

// Middleware для проверки администратора
const checkAdmin = (req, res, next) => {
  if (req.user.login !== 'avto2024') {
    return res.status(403).json({ error: 'Доступ запрещен' });
  }
  next();
};

async function initDB() {
  try {
    await sequelize.sync({ force: true });
    console.log('✅ База данных синхронизирована');

    //тестовые автомобили
    await Car.bulkCreate([
      { brand: 'BMW', model: '5 Series' },
      { brand: 'Kia', model: 'Sportage' },
      { brand: 'Toyota', model: 'Camry' },
      { brand: 'Honda', model: 'CR-V' },
      { brand: 'UAZ', model: 'Patriot' },
      { brand: 'Nissan', model: 'Qashqai' }
    ]);
    console.log('✅ Автомобили добавлены в базу');

    //тестовый пользователь 
    await User.create({
      login: 'testuser',
      password: '123456',
      fullName: 'Иванов Иван Иванович',
      phone: '+7(123)-456-78-90',
      email: 'test@mail.ru'
    });
    console.log('✅ Тестовый пользователь создан');

  } catch (error) {
    console.error('❌ Ошибка инициализации БД:', error);
  }
}

initDB();


//Авторизация
app.post('/api/register', async (req, res) => {
  try {
    console.log('📝 Регистрация:', req.body);
    
    const { login, password, fullName, phone, email } = req.body;

    if (!login || !password || !fullName || !phone || !email) {
      return res.status(400).json({ error: 'Все поля обязательны для заполнения' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Пароль должен быть не менее 6 символов' });
    }

    const user = await User.create({ 
      login, 
      password, 
      fullName, 
      phone, 
      email 
    });

    const sessionId = 'session_' + Date.now();
    sessions[sessionId] = {
      userId: user.id,
      login: user.login,
      isAdmin: false
    };

    res.json({ 
      message: 'Регистрация успешна!', 
      sessionId: sessionId,
      user: { login: user.login, fullName: user.fullName }
    });

  } catch (error) {
    console.error('❌ Ошибка регистрации:', error);
    
    if (error.name === 'SequelizeUniqueConstraintError') {
      res.status(400).json({ error: 'Пользователь с таким логином уже существует' });
    } else {
      res.status(500).json({ error: 'Ошибка сервера при регистрации' });
    }
  }
});

app.post('/api/login', async (req, res) => {
  try {
    console.log('🔐 Логин:', req.body);
    
    const { login, password } = req.body;

    if (login === 'avto2024' && password === 'pochali') {
      const sessionId = 'admin_session_' + Date.now();
      sessions[sessionId] = {
        userId: 0,
        login: 'avto2024',
        isAdmin: true
      };
      return res.json({ 
        message: 'Авторизация успешна (админ)!', 
        sessionId: sessionId,
        isAdmin: true 
      });
    }

    const user = await User.findOne({ 
      where: { login, password } 
    });

    if (!user) {
      return res.status(401).json({ error: 'Неверный логин или пароль' });
    }

    const sessionId = 'session_' + Date.now();
    sessions[sessionId] = {
      userId: user.id,
      login: user.login,
      isAdmin: false
    };

    res.json({ 
      message: 'Авторизация успешна!', 
      sessionId: sessionId,
      isAdmin: false,
      user: { login: user.login, fullName: user.fullName }
    });

  } catch (error) {
    console.error('❌ Ошибка авторизации:', error);
    res.status(500).json({ error: 'Ошибка сервера при авторизации' });
  }
});


// Заявки 
app.get('/api/cars', async (req, res) => {
  try {
    const cars = await Car.findAll();
    res.json(cars);
  } catch (error) {
    console.error('❌ Ошибка получения автомобилей:', error);
    res.status(500).json({ error: 'Ошибка получения списка автомобилей' });
  }
});

app.post('/api/applications', checkAuth, async (req, res) => {
  try {
    console.log('📋 Создание заявки:', req.body);
    
    const applicationData = {
      ...req.body,
      userId: req.user.userId
    };

    const application = await Application.create(applicationData);
    
    const applicationWithCar = await Application.findByPk(application.id, {
      include: [Car]
    });

    res.json({ 
      message: 'Заявка успешно создана!', 
      application: applicationWithCar 
    });

  } catch (error) {
    console.error('❌ Ошибка создания заявки:', error);
    res.status(500).json({ error: 'Ошибка создания заявки' });
  }
});

app.get('/api/applications', checkAuth, async (req, res) => {
  try {
    const applications = await Application.findAll({
      where: { userId: req.user.userId },
      include: [Car],
      order: [['createdAt', 'DESC']]
    });
    
    res.json(applications);
  } catch (error) {
    console.error('❌ Ошибка получения заявок:', error);
    res.status(500).json({ error: 'Ошибка получения заявок' });
  }
});


// Админ панель 

app.get('/api/admin/applications', checkAuth, checkAdmin, async (req, res) => {
  try {
    const applications = await Application.findAll({
      include: [
        { model: User, attributes: ['id', 'login', 'fullName', 'phone', 'email'] },
        { model: Car }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    res.json(applications);
  } catch (error) {
    console.error('❌ Ошибка получения заявок (админ):', error);
    res.status(500).json({ error: 'Ошибка получения заявок' });
  }
});

app.put('/api/admin/applications/:id', checkAuth, checkAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, rejectionReason } = req.body;

    await Application.update(
      { status, rejectionReason },
      { where: { id } }
    );

    res.json({ message: 'Статус заявки обновлен' });
  } catch (error) {
    console.error('❌ Ошибка обновления заявки:', error);
    res.status(500).json({ error: 'Ошибка обновления заявки' });
  }
});

app.get('/api/check-auth', checkAuth, (req, res) => {
  res.json({ 
    user: req.user,
    message: 'Авторизован' 
  });
});



app.get('/', (req, res) => {
  res.json({ 
    message: 'Сервер портала "Едем, но это не точно" работает!',
    endpoints: {
      auth: ['POST /api/register', 'POST /api/login'],
      applications: ['GET /api/cars', 'POST /api/applications', 'GET /api/applications'],
      admin: ['GET /api/admin/applications', 'PUT /api/admin/applications/:id']
    }
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
  console.log(`База данных: database.sqlite`);
  console.log(`Админ доступ: login: avto2024, password: pochali`);
  console.log(`Тестовый пользователь: login: testuser, password: 123456`);
});