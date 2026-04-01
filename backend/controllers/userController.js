import db from '../models/index.js';

// CREATE PROFILE
const createProfile = async (req, res) => {
    try {
        const { resume_url, skills, education } = req.body;
        const userId = req.user.id;

        const existingProfile = await db.Profile.findOne({where: { user_id: userId }});

        if (existingProfile) {
            return res.status(400).json({message: 'Profile already exists'});
        }
        const profile = await db.Profile.create({
            user_id: userId,
            resume_url,
            skills,
            education
        });

        return res.status(201).json({message: 'Profile created successfully', profile});

    } catch (error) {
        console.error('Create Profile Error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// GET PROFILE
const getProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const profile = await db.Profile.findOne({where: { user_id: userId }});
        if (!profile) {
            return res.status(404).json({message: 'Profile not found'});
        }
        return res.status(200).json({ profile });
    } catch (error) {
        console.error('Get Profile Error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// UPDATE PROFILE
const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { resume_url, skills, education } = req.body;

        const profile = await db.Profile.findOne({where: { user_id: userId }});

        if (!profile) {
            return res.status(404).json({message: 'Profile not found'});
        }

        profile.resume_url = resume_url || profile.resume_url;
        profile.skills = skills || profile.skills;
        profile.education = education || profile.education;

        await profile.save();

        return res.status(200).json({message: 'Profile updated successfully',profile});
    } catch (error) {
        console.error('Update Profile Error:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};


export { createProfile, getProfile, updateProfile};