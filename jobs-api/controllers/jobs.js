import { Jobs } from "../models/jobs.js"
import nodemailer from "nodemailer"

export async function getJobs(req, res) {
  try {
    const jobs = await Jobs.find()
    res.json(jobs)
  } catch (error) {
    console.log(error)
    res.status(500).json({
      message: "error in getJobs controller"
    })
  }

}
export function createJob(req, res) {
  try {
    const { email, salary, location, description, title, company, companyLogo, requirements, benefits, type } = req.body

    const newJob = new Jobs({
      email,
      title,
      description,
      company,
      companyLogo,
      requirements,
      benefits,
      location,
      type,
      salary: parseInt(salary)
    })
    newJob.save()

    res.json({
      message: "Job created successfully",
      job: newJob
    })

  } catch (error) {
    console.log(error)
    res.status(500).json({
      message: "error in createJob controller"
    })
  }

}


export async function updateJob(req, res) {
  try {
    const { id } = req.params
    const { title, salary, location, description } = req.body

    await Jobs.findByIdAndUpdate(id, {
      title,
      salary,
      location,
      description
    })

    res.json({
      message: "your data has been updated successfully"
    })

  } catch (error) {
    console.log(error)
    res.status(500).json({
      message: "error in updateJob controller"
    })
  }

}
export async function deleteJobs(req, res) {
  try {
    const { id } = req.params

    await Jobs.deleteOne({ _id: id })

    res.json({
      message: "job has been deleted"
    })

  } catch (error) {
    console.log(error)
    res.status(500).json({
      message: "error in deleteJob controller"
    })
  }
}

export async function applyJob(req, res) {
  try {
    const { email, message, jobEmail, company } = req.body;
    const cvFile = req.file; 

    if (!email || !message || !jobEmail || !company || !cvFile) {
      return res.status(400).json({ message: "Missing fields or CV file" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.USER, 
        pass: process.env.PASS, 
      },
    });

    // 1) Email au recruteur, avec CV en pièce jointe
    await transporter.sendMail({
      from: `${email} <${email}>`,
      replyTo: email, 
      to: jobEmail,
      subject: `📩 Apply Job for ${company}`,
      text: message,
      attachments: [
        {
          filename: cvFile.originalname,
          content: cvFile.buffer,       // <— grâce à memoryStorage()
          contentType: cvFile.mimetype,
        },
      ],
    });

    await transporter.sendMail({
      from: `"${company} Careers" <${jobEmail}>`,
      to: email,
      subject: "✅ We received your CV and will get back to you soon",
      text:
        `Hello,\n\nWe received your CV and will get back to you soon.\n\n` +
        `Your message:\n"${message}"\n\nThank you!`,
    });

    res.status(201).json({ message: "✅ Application sent with CV attached." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "error in applyJob controller" });
  }
}