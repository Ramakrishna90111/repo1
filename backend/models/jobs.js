const JobModel = (sequelize, DataTypes) => {
  const Job = sequelize.define(
    "Job",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },

      department: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },

      type: {
        type: DataTypes.ENUM("internship", "full-time"),
        allowNull: false,
      },

      description: {
        type: DataTypes.TEXT,
      },

      location: {
        type: DataTypes.STRING(255),
      },

      openings: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },

      is_open: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },

      deadline: {
        type: DataTypes.DATEONLY,
      },

      posted_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "users", // FK to users table
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },

      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "jobs",
      timestamps: false,
    }
  );

  // ✅ ORM Associations (DO NOT REMOVE)
  Job.associate = (models) => {
    Job.belongsTo(models.User, {
      foreignKey: "posted_by",
      as: "postedBy",
    });

    Job.hasMany(models.Application, {
      foreignKey: "job_id",
      as: "applications",
    });

    Job.hasMany(models.Conversation, {
      foreignKey: "job_id",
      as: "conversations",
    });
  };

  return Job;
};

export default JobModel;