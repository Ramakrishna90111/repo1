const ConversationModel = (sequelize, DataTypes) => {
  const Conversation = sequelize.define(
    "Conversation",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users", // table name
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      admin_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users", // same table (User)
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      job_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "jobs",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "conversations",
      timestamps: false,
    }
  );

  // ✅ ORM Associations (DO NOT REMOVE)
  Conversation.associate = (models) => {
    Conversation.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "user",
    });

    Conversation.belongsTo(models.User, {
      foreignKey: "admin_id",
      as: "admin",
    });

    Conversation.belongsTo(models.Job, {
      foreignKey: "job_id",
      as: "job",
    });

    Conversation.hasMany(models.Message, {
      foreignKey: "conversation_id",
      as: "messages",
    });
  };

  return Conversation;
};

export default ConversationModel;