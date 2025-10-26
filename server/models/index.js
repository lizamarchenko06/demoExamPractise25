const Sequelize = require('sequelize');

//подключаемся к SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: '../database.sqlite',  
  logging: false // убираем лишние логи в консоли
});
const User = require('./User')(sequelize, Sequelize.DataTypes);
const Car = require('./Car')(sequelize, Sequelize.DataTypes);
const Application = require('./Application')(sequelize, Sequelize.DataTypes);

// Создаем связи между таблицами
User.hasMany(Application);
Application.belongsTo(User);
Car.hasMany(Application);
Application.belongsTo(Car);

module.exports = { 
  sequelize, 
  User, 
  Car, 
  Application 
};