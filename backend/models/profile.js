const ProfileModel = (sequelize, DataTypes) => {
  const Profile = sequelize.define(
    "Profile",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true, // one profile per user
        references: {
          model: "users", // table name
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      resume_url: {
        type: DataTypes.STRING(500),
      },

      skills: {
        type: DataTypes.TEXT,
      },

      education: {
        type: DataTypes.TEXT,
      },
    },
    {
      tableName: "profiles",
      timestamps: false,
    }
  );

  // ✅ ORM Association (DO NOT REMOVE)
  Profile.associate = (models) => {
    Profile.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "user",
    });
  };

  return Profile;
};

export default ProfileModel;