"use server"
import axios from "axios"

export async function getJobs() {
	const jobs = await axios.get("http://localhost:5007/jobs")
	return jobs.data
}
