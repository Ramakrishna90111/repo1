import { where } from "sequelize";
import db from "../models/index.js";

const createconversation = async (req, res) => {
    const { user_id, job_id, admin_id } = req.body;
    try {
        const exist = await db.Conversation.findOne({
            where: { user_id, job_id, admin_id }
        });

        if (exist) {
            return res.status(400).json({ message: error.message });
        }

        const create = await db.Conversation.create({
            user_id,
            job_id,
            admin_id
        });

        res.status(200).json(create);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

const sendmessage = async (req, res) => {
    try {
        const { conversation_id, sender_id, message } = req.body;

        const exist = await db.Conversation.findOne({
            where: conversation_id
        });

        if (!exist) {
            return res.status(400).json("conversation don't exsist");
        }

        const send = await db.Message.create({
            conversation_id,
            sender_id,
            message
        });

        res.status(201).json(send);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

const getconversation = async (req, res) => {
    try {
        const{conversation_id}=req.params;
        const exist = await db.Conversation.findAll({
            where:conversation_id,
             order: [["created_at", "ASC"]],
      include: [
        {
          model: User,
          as: "sender",
          attributes: ["id", "name"],
        },
    ]
        })

        if (!exist) {
            return res.status(404).json("conversaton not exists");
        }

        const messages = await db.Message.findAll({
            include: [
                {
                    model: db.User,
                    as: "sender",
                    attributes: ["id", "email"],
                },
            ],
        });

        res.status(201).json(messages);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

const getuserConversations = async (req, res) => {
    const { id } = req.params;

    try {
        const conversation = await db.Conversation.findAll({
            where: { user_id: id },
            include: [
                { model: db.User, as: "admin", attributes: ["id", "first_name"] },
                { model: db.Job, as: "job", attributes: ["id", "title"] },
            ],
        });

        res.status(200).json(conversation);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

const getadminConversations = async (req, res) => {
    const { id } = req.params;

    try {
        const conversation = await db.Conversation.findAll({
            where: { admin_id: id },
            include: [
                { model: db.User, as: "user", attributes: ["id", "first_name"] },
                { model: db.Job, as: "job", attributes: ["id", "title"] },
            ],
        });

        res.status(200).json(conversation);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

export {
    createconversation,
    sendmessage,
    getconversation,
    getuserConversations,
    getadminConversations
};