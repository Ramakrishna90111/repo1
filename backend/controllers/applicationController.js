import db from "../models/index.js"

const applyJob = async (req,res) => {
    try
    {
        const userId = req.user.id;
        const job_id = req.body.job_id;

        if(!job_id)
        {
            return res.status(400).json({ message: "Job Id is required" });
        }

        const job = await db.Job.findByPk(job_id);
        if(!job)
        {
            return res.status(404).json({ message: "Job not found" });
        }

        const existingApplication =  await db.Application.findOne({ where: { user_id: userId, job_id: job_id } });
        if(existingApplication)
        {
            return res.status(400).json({ message: "You have already applied for this job" });
        }

        const application = await db.Application.create({
            user_id: userId,
            job_id: job_id,
            status: "applied",
        });
        res.status(201).json({message: "Applied Successfully", data: application});
    }
    catch(err)
    {
        console.log(err);
        return res.status(500).json({ message: "Something went wrong" });
    }
}

const viewApplications = async (req, res) => {
    try
    {
        const { id: userId, role } = req.user;
         let whereCondition = {};

          if (role === "admin") {
            whereCondition = {
                "$job.posted_by$": userId,
            };
        }
        else if(role === "user")
        {
            whereCondition = {
                user_id: userId,
            };
        }
        else if (role === "superadmin") {
        } else {
        return res.status(403).json({ message: "Access denied" });
        }

        const applications = await db.Application.findAll({
            attributes: ["id", "status", "applied_at"],
            where: whereCondition,
            include: [
                {
                    model: db.User,
                    as: "user",
                    attributes: ["id", "first_name", "email"]
                },
                {
                    model: db.Job,
                    as: "job",
                    attributes: ["id", "title", "location", "type"]
                }
            ]
        });
        res.json({message: "Applications", data: applications});
    }
    catch(err)
    {
        console.log(err);
        return res.status(500).json({ message: "Something went wrong" });
    }
}

const updateApplicationStatus = async(req, res) => {
    try
    {
        const {id: userId, role} = req.user;
        const {applicationId} = req.params;
        const {status} = req.body;

        const validStatuses = ["applied", "screening", "interview", "selected", "rejected"];

        if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
        }

          let whereCondition = {
            id: applicationId,
        };

        if (role === "admin") {
            whereCondition["$job.posted_by$"] = userId;
        }
        const application = await db.Application.findOne({
            where: whereCondition,
            include: [
                {
                model: db.Job,
                as: "job",
                attributes: ["id", "posted_by"],
                },
            ],
        });

        if(!application)
        {
            return res.status(404).json({message: "Application not found"});
        }

        application.status = status;
        await application.save();

    return res.json({ message: "Application status updated successfully", data: application});
  } 
  catch (err) 
  {
    console.log(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
};


export { applyJob, viewApplications, updateApplicationStatus };
