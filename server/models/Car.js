//Автомобили: марка и модель 

module.exports = (sequelize, DataTypes) => {
  const Car = sequelize.define('Car', {
    brand: { 
      type: DataTypes.STRING, 
      allowNull: false 
    },
    model: { 
      type: DataTypes.STRING, 
      allowNull: false 
    }
  });

  return Car;
};