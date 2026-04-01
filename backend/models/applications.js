const ApplicationModel = (sequelize, DataTypes) => {
  const Application = sequelize.define(
    "Application",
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
          model: "users",   // table name (NOT model name)
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      job_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "jobs",   // table name
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      status: {
        type: DataTypes.ENUM(
          "applied",
          "screening",
          "interview",
          "selected",
          "rejected"
        ),
        defaultValue: "applied",
      },

      applied_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "applications",
      timestamps: false,
    }
  );

  // ✅ Associations (used for queries, not table creation alone)
  Application.associate = (models) => {
    Application.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "user",
    });

    Application.belongsTo(models.Job, {
      foreignKey: "job_id",
      as: "job",
    });
  };

  return Application;
};

export default ApplicationModel;