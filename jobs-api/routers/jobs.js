import express from "express"
import multer from "multer";
import { applyJob, createJob, deleteJobs, getJobs, updateJob } from "../controllers/jobs.js"

const router = express.Router()

router.get("/", getJobs)
router.post("/", createJob)
// Accepte pdf/doc/docx, limite 5 Mo
const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const allowed = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];
        if (allowed.includes(file.mimetype)) return cb(null, true);
        cb(new Error("INVALID_FILE_TYPE"));
    },
});
router.post("/apply", upload.single("cv"), applyJob);
router.put("/:id", updateJob)
router.delete("/:id", deleteJobs)

export { router as jobsRouter }

