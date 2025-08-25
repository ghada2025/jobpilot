"use client"
import Navbar from "@/app/_components/Navbar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import dayjs from "dayjs"
import { Bookmark, Calendar, Loader2, Map } from "lucide-react"
import Image from "next/image"
import { useParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Job } from "../page"

import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Page() {
	// create a state for selectedJob
	const [selectedJob, setSelectedJob] = useState<Job | null>(null)

	const email = useRef<HTMLInputElement>(null)
	const message = useRef<HTMLTextAreaElement>(null)
	const fileRef = useRef<HTMLInputElement>(null);

	async function handleApply(event : React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const formData = new FormData();
		formData.append("email", email.current?.value || "");
		formData.append("message", message.current?.value || "");
		formData.append("jobEmail", selectedJob?.email || "");
		formData.append("company", selectedJob?.company || "");
		if (fileRef.current?.files?.[0]) {
			formData.append("cv", fileRef.current.files[0]); // Ajout du fichier
		}

		const response = await fetch("http://localhost:5007/jobs/apply", {
			method: "POST",
			body: formData,
		});

		const result = await response.json();
		console.log(result);
		if (email.current) email.current.value = "";
        if (message.current) message.current.value = "";
        if (fileRef.current) fileRef.current.value = "";

	}


	// get id from params
	const { id } = useParams()
	// send a request to the server to get all jobs
	useEffect(() => {
		async function getJobs() {
			const response = await fetch("http://localhost:5007/jobs")
			const jobs = await response.json()
			// filter the jobs with id
			const job = jobs.find((job: Job) => job._id === id)
			// set state of selectedJob
			setSelectedJob(job)
		}
		getJobs()
	}, [])



	return (
		<div className="font-sans flex flex-col justify-center items-center w-full  min-h-screen text-gray-800">
			<Navbar />
			{selectedJob ? (
				<>
					{/* Header */}
					<div className="bg-gradient-to-r from-blue-200 to-blue-300 text-white flex justify-center items-center h-16 w-full shadow-md">
						<div className="max-w-[1200px] w-full flex justify-between items-center px-4">
						<span className="md:text-3xl text-lg font-bold">Job Details</span>
						</div>
					</div>

					{/* Job Header Section */}
					<div className="flex items-center justify-between max-w-[1230px] w-full mt-6 bg-white p-6">
						<div className="flex gap-5">
						<div>
							<Image
							src={selectedJob.companyLogo}
							height={90}
							width={90}
							alt="company logo"
							className="object-cover"
							/>
						</div>
						<div>
							<h3 className="text-3xl font-bold text-gray-900">
							{selectedJob.title}
							</h3>
							<p className="text-gray-600 text-lg">
							at <span className="font-medium">{selectedJob.company}</span>
							</p>
							<div className="mt-2 flex gap-2">
							<Badge className="bg-green-500 text-white px-3 py-1 text-sm">
								{selectedJob.type}
							</Badge>
							<Badge className="bg-yellow-500 text-white px-3 py-1 text-sm">
								Featured
							</Badge>
							</div>
						</div>
						</div>

						<div className="flex items-center gap-4">
						<Button variant="outline" className="bg-blue-50 hover:bg-blue-100 h-12">
							<Bookmark className="text-blue-600" />
						</Button>
						
						<Dialog >
							<DialogTrigger>
								<Button className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-6 shadow-md rounded-xl">
									Apply Now
								</Button>
							</DialogTrigger>

							<DialogContent className="p-6 space-y-5 bg-white rounded-lg border border-gray-200">
								<DialogHeader>
									<DialogTitle className="text-xl font-semibold">
									Apply Job: <span className="text-blue-300"> {selectedJob.title} </span>
									</DialogTitle>
									<DialogDescription className="text-gray-500 text-sm">
									Please fill in the details below to apply for this job
									</DialogDescription>
								</DialogHeader>

								<form className="space-y-4" onSubmit={handleApply}>
									{/* Email */}
									<div>
									<Label className="block text-sm font-serif font-semibold text-gray-700">Email</Label>
									<Input
										type="email"
										className="mt-1 w-full  focus:border-blue-400 focus:ring-blue-400 rounded-md"
										placeholder="Enter your email"
										ref={email}
									/>
									</div>

									{/* Message */}
									<div>
									<Label className="block text-sm font-serif font-semibold text-gray-700">Message</Label>
									<textarea
										className="mt-1 w-full border border-gray-300 rounded-md p-2 text-sm focus:border-blue-300 focus:ring-blue-300"
										rows={4}
										placeholder="Write a short message..."
										ref={message}
									/>
									</div>

									{/* Upload CV */}
									<div>
									<Label className="block text-sm font-serif font-semibold text-gray-700">CV</Label>
									<Input
										type="file"
										accept=".pdf,.doc,.docx"
										ref={fileRef}
										className="mt-1 w-full text-sm text-gray-600 cursor-pointer border-gray-300 rounded-md"
									/>
									</div>

									{/* Buttons */}
									<div className="flex justify-end">
									<Button
										type="submit"
										className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition-colors"
									>
										Apply Now
									</Button>
									</div>
								</form>
							</DialogContent>


						</Dialog>

						</div>
					</div>

					{/* Job Content Section */}
					<div className="flex w-full max-w-[1230px] mt-6 gap-6">
						{/* Left Content */}
						<div className="w-[60%] bg-white p-6">
						<h3 className="text-2xl font-semibold text-gray-900 mb-3">Job Description</h3>
						<p className="text-gray-700 leading-relaxed">{selectedJob.description}</p>

						<h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-3">Requirements</h3>
						<ul className="text-gray-700 list-disc pl-5 space-y-1">
							{selectedJob.requirements.map((requirement) => (
							<li key={requirement}>{requirement}</li>
							))}
						</ul>

						<h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-3">Benefits</h3>
						<ul className="text-gray-700 list-disc pl-5 space-y-1">
							{selectedJob.benefits.map((benefit) => (
							<li key={benefit}>{benefit}</li>
							))}
						</ul>
						</div>

						{/* Right Sidebar */}
						<div className="w-[40%] flex flex-col gap-6">
						<Card className="border-1 border-blue-200 ">
							<CardContent className="!p-6 flex justify-around">
							<div className="flex flex-col items-center">
								<p className="text-sm font-medium">Salary (USD)</p>
								<p className="text-green-500 text-xl font-bold">${selectedJob.salary}</p>
								<p className="text-xs text-gray-500">Yearly salary</p>
							</div>
							<Separator orientation="vertical" className="h-16 bg-blue-200"  />
							<div className="flex flex-col items-center">
								<Map className="text-blue-500" />
								<p className="text-sm font-medium">Location</p>
								<p className="text-gray-700">{selectedJob.location}</p>
							</div>
							</CardContent>
						</Card>

						<Card className="border-1 border-blue-200">
							<CardContent className="!p-6 flex flex-col items-center">
							<Calendar className="text-blue-500 mb-2" />
							<p className="text-sm font-medium">Job Posted:</p>
							<p className="text-gray-700">
								{dayjs(selectedJob.createdAt).format("DD MMM, YYYY")}
							</p>
							</CardContent>
						</Card>
						</div>
					</div>
				</>
				) : (
				<Loader2 className="animate-spin text-blue-600"></Loader2>
				)}
		</div>
	)
}
