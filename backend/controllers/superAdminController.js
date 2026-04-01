import bcrypt from 'bcrypt';
import db from '../models/index.js';
import dotenv from 'dotenv';

dotenv.config();

const addAdmin = async (req, res) => {
  try {
    const { first_name, last_name, email, password } = req.body;

    if(!first_name || !last_name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if(password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    const existingAdmin = await db.User.findOne({ where: { email } });

    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin with this email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newAdmin = await db.User.create({
      first_name,
      last_name,
      email,
      password: hashedPassword,
      role: 'admin',
      addedBy: "superadmin"
    });

    const {password:_, ...adminData} = newAdmin.toJSON();
    res.status(201).json({ message: 'Admin added successfully', admin: adminData });
    } catch (error) {
        console.error('Error adding admin:', error);
        res.status(500).json({ message: 'Server error' });
    } 
};

const getAdmins = async (req, res) => {
  try {
    const admins = await db.User.findAll({ where: { role: 'admin' } });
    res.status(200).json({ admins });
  } catch (error) {
    console.error('Error fetching admins:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getUsers = async (req, res) =>{
    try{
        const users = await db.User.findAll({ where: { role: 'user' } });
        res.status(200).json({ users });
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await db.User.findOne({ where: { id, role: 'admin' } });
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }
    await admin.destroy();
    res.status(200).json({ message: 'Admin deleted successfully' });
  } catch (error) {
    console.error('Error deleting admin:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, email, password } = req.body;
    const admin = await db.User.findOne({ where: { id, role: 'admin' } });
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }
    if (first_name) admin.first_name = first_name;
    if (last_name) admin.last_name = last_name;
    if (email) {
      const existingAdmin = await db.User.findOne({ where: { email } });
      if (existingAdmin && existingAdmin.id !== admin.id) {
        return res.status(400).json({ message: 'Email already in use' });
      } else {
        admin.email = email;
      }
    }
    if (password) {
      if (password.length < 8) {
        return res.status(400).json({ message: 'Password must be at least 8 characters' });
      }
      admin.password = await bcrypt.hash(password, 10);
    }
    await admin.save();
    res.status(200).json({ message: 'Admin updated successfully', admin });
  } catch (error) {
    console.error('Error updating admin:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export { addAdmin, getAdmins, getUsers, deleteAdmin, updateAdmin };