import Sequelize from "sequelize";
import sequelize from "../config/db.js";

import UserModel from "./user.js";
import JobModel from "./jobs.js";
import ApplicationModel from "./applications.js";
import ConversationModel from "./conversation.js";
import MessageModel from "./message.js";
import ProfileModel from "./profile.js";

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Initialize models
db.User = UserModel(sequelize, Sequelize.DataTypes);
db.Job = JobModel(sequelize, Sequelize.DataTypes);
db.Application = ApplicationModel(sequelize, Sequelize.DataTypes);
db.Conversation = ConversationModel(sequelize, Sequelize.DataTypes);
db.Message = MessageModel(sequelize, Sequelize.DataTypes);
db.Profile = ProfileModel(sequelize, Sequelize.DataTypes);

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});
export default db;