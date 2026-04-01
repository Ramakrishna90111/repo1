import db from "../models/index.js";

const createJob = async(req, res) => {
    try
    {
        console.log("user:", req.user);

        const {title, department, type, description, location, openings,is_open, deadline} = req.body;

        if(!title || !department || !type || !location || !openings || !deadline)
        {
            return res.status(400).json({message: "All fields are required"});
        }

        const userId = req.user.id;
        const existingJob = await db.Job.findOne({ where: {title} });
        if(existingJob)
        {
            return res.status(400).json({message: "Job with this title already exists"});
        }
       
        const newJob = await db.Job.create({
            title,
            department,
            type,
            description,
            location,
            openings,
            is_open,
            deadline,
            posted_by: userId
        })

        res.status(201).json({message: "Job Created Successfully", job: newJob});
    }
    catch(err)
    {
        console.log(err)
        return res.status(500).json({ message: "Failed to create Job" });
    }
}

const viewJobs = async (req, res) => {
    try
    {
        const jobs = await db.Job.findAll({ where: {is_open: true },
         attributes: [
            "title",
            "department",
            "type",
            "description",
            "location",
            "openings",
            "is_open",
            "deadline"
         ]
        });
        res.json({message: "Jobs", data: jobs});
    }
    catch(err)
    {
        console.log(err)
        return res.status(500).json({ message: "Failed to view Jobs" });
    }
}

const viewMyJobs = async(req, res) => {
    try
    {
        const userId = req.user.id;
        const jobs = await db.Job.findAll({ where: {posted_by: userId},
         attributes:[
            "title",
            "department",
            "type",
            "description",
            "location",
            "openings",
            "is_open",
            "deadline"
         ]
        });
        res.json({message: "My Jobs", data: jobs});
    }
    catch(err)
    {
        console.log(err)
        return res.status(500).json({ message: "Failed to view My Jobs" });
    }
}

const updateJob = async (req, res) => {
  try 
  {
    const { jobId } = req.params;
    const { id: userId, role } = req.user;

    const {title, department, type, description, location, openings,is_open, deadline} = req.body;

    let whereCondition = { id: jobId };

    if (role === "admin") {
      whereCondition.posted_by = userId;
    }

    const job = await db.Job.findOne({
      where: whereCondition,
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    await job.update({ title, department, type, description, location, openings, is_open, deadline });

    return res.status(200).json({ message: "Job updated successfully", job });
  }
   catch (err) 
    {
        console.log(err);
        return res.status(500).json({ message: "Failed to update job" });
    }
};

const deleteJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { id: userId, role } = req.user;

    let whereCondition = { id: jobId };

     
    if (role === "admin") {
      whereCondition.posted_by = userId;
    }
 
    const job = await db.Job.findOne({
      where: whereCondition,
    });

    if (!job) {
      return res.status(404).json({message: "Job not found or not authorized"});
    }

    await job.destroy();

    return res.status(200).json({ message: "Job Deleted Successfully", jobId: jobId});
  }
    catch (err) 
   {
    console.log(err);
    return res.status(500).json({ message: "Failed to delete job" });
  }
};


export {createJob, viewJobs, viewMyJobs, updateJob, deleteJob};