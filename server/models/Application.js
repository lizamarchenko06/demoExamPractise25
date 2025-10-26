//Заявки: адрес, телефон и тд. данные водительского удостоверения. тип оплаты. статус. причина отказа. 

module.exports = (sequelize, DataTypes) => {
  const Application = sequelize.define('Application', {
    address: { 
      type: DataTypes.STRING, 
      allowNull: false 
    },
    contactPhone: { 
      type: DataTypes.STRING, 
      allowNull: false 
    },
    desiredDate: { 
      type: DataTypes.DATEONLY, 
      allowNull: false 
    },
    desiredTime: { 
      type: DataTypes.TIME, 
      allowNull: false 
    },
    licenseSeries: { 
      type: DataTypes.STRING, 
      allowNull: false 
    },
    licenseNumber: { 
      type: DataTypes.STRING, 
      allowNull: false 
    },
    licenseIssueDate: { 
      type: DataTypes.DATEONLY, 
      allowNull: false 
    },
    paymentType: { 
      type: DataTypes.ENUM('cash', 'card'), 
      allowNull: false 
    },
    status: { 
      type: DataTypes.ENUM('pending', 'approved', 'completed', 'rejected'), 
      defaultValue: 'pending' 
    },
    rejectionReason: { 
      type: DataTypes.TEXT 
    }
  });

  return Application;
};