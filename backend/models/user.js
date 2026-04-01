const UserModel = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      first_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      last_name: {
        type: DataTypes.STRING(100),
      },

      email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },

      password: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },

      role: {
        type: DataTypes.ENUM("user", "admin", "superadmin"),
        defaultValue: "user",
      },

      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "users",
      timestamps: false,
    }
  );

  // ✅ Associations (VERY IMPORTANT)
  User.associate = (models) => {
    // One user → one profile
    User.hasOne(models.Profile, {
      foreignKey: "user_id",
      as: "profile",
    });

    // One user → many applications
    User.hasMany(models.Application, {
      foreignKey: "user_id",
      as: "applications",
    });

    // One user → many conversations (as normal user)
    User.hasMany(models.Conversation, {
      foreignKey: "user_id",
      as: "userConversations",
    });

    // One user → many conversations (as admin)
    User.hasMany(models.Conversation, {
      foreignKey: "admin_id",
      as: "adminConversations",
    });

    // One user → many messages
    User.hasMany(models.Message, {
      foreignKey: "sender_id",
      as: "messages",
    });

    // One user → many jobs posted (admin)
    User.hasMany(models.Job, {
      foreignKey: "posted_by",
      as: "postedJobs",
    });
  };

  return User;
};

export default UserModel;