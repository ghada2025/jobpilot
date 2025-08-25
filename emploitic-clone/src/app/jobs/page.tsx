import { getJobs } from "@/queries/jobs"
import { Bookmark, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Footer from "../_components/Footer"
import Loginbar from "../_components/Loginbar"
import Navbar from "../_components/Navbar"
import PaginationJobs from "../_components/pagination-jobs"
export type Job = {
	_id: string
	title: string
	company: string
	companyLogo: string
	salary: number
	description: string
	email: string
	requirements: string[]
	location: string
	type: "full-time" | "part-time"
	benefits: string[]
	createdAt: string
}

export default async function Page({searchParams,}: {searchParams: Promise<{ page: string; location: string; title: string }>}) {
	const jobsData = await getJobs()
	const search = await searchParams
	const page = parseInt(search.page)
	const searchResults = jobsData.filter((job: Job) => {
		if (search.location && search.title) {
			return (
				job.title.toLowerCase().includes(search.title.toLowerCase()) &&
				job?.location?.toLowerCase().includes(search.location.toLowerCase())
			)
		}
		if (search.title) {
			return job.title.toLowerCase().includes(search.title.toLowerCase())
		}
		if (search.location) {
			return job?.location
				?.toLowerCase()
				.includes(search.location.toLowerCase())
		}
	})
	const itemsPerPage = 10;
	const pageElements = jobsData.slice((page - 1) * itemsPerPage, page * itemsPerPage).filter((job: Job) => job !== undefined)
	
		
	return (
		<div >
			<Navbar />
			<div className="flex justify-center bg-[#F1F2F499]">
				<div className="max-w-[1300px] px-[50px]">
					<Loginbar />
				</div>
			</div>
			<div className="flex justify-center">
			<div className="p-4 flex gap-6 justify-center items-center flex-wrap w-[1400px]">
				{searchResults.length
					? searchResults.map((job: Job, index: number) => (
							<Link
								key={index}
								href={`/jobs/${job._id}`}
								className="flex flex-col gap-2 p-4 h-fit border-gray-200 border-1 bg-gradient-to-r from-[#FFF6E6] to-white w-[350px] rounded-lg shadow-md "
							>
								<h1 className="text-lg font-semibold">{job.title}</h1>

								<div className="flex gap-4">
									<div className="text-[10px] text-[#0BA02C] bg-[#E7F6EA] py-1 px-3 rounded-md font-medium">
										{job.type?.toUpperCase()}
									</div>
									<p className="text-sm text-gray-500">
										Salary: ${job.salary} 
									</p>
								</div>

								<div className="mt-4 flex justify-between items-center">
									<div className="flex gap-2 items-center">
										<Image
											src={job.companyLogo}
											width={50}
											height={50}
											alt="Company Logo"
										/>
										<div>
											<h4 className="font-medium">{job.company}</h4>
											<div className="flex items-center text-sm text-gray-500 gap-1">
												<MapPin size={16} />
												<p>{job?.location}</p>
											</div>
										</div>
									</div>
									<Bookmark className="text-gray-500 cursor-pointer" />
								</div>
							</Link>
					))
					: null}
				{!searchResults.length
					? pageElements.map((job: Job, index: number) => (
						<div key={index}>
							<Link
								key={index}
								href={`/jobs/${job._id}`}
								className="flex flex-col gap-2 p-4 h-fit border-gray-200 border-1 bg-gradient-to-r from-[#FFF6E6] to-white w-[350px] rounded-lg shadow-md "
							>
								<h1 className="text-lg font-semibold">{job.title}</h1>

								<div className="flex gap-4">
									<div className="text-[10px] text-[#0BA02C] bg-[#E7F6EA] py-1 px-3 rounded-md font-medium">
										{job.type?.toUpperCase()}
									</div>
									<p className="text-sm text-gray-500">
										Salary: ${job.salary}
									</p>
								</div>

								<div className="mt-4 flex justify-between items-center">
									<div className="flex gap-2 items-center">
										<Image
											src={job.companyLogo}
											width={50}
											height={50}
											alt="Company Logo"
										/>
										<div>
											<h4 className="font-medium">{job.company}</h4>
											<div className="flex items-center text-sm text-gray-500 gap-1">
												<MapPin size={16} />
												<p>{job?.location}</p>
											</div>
										</div>
									</div>
									<Bookmark className="text-gray-500 cursor-pointer" />
								</div>
							</Link>
						</div>
					))
				: null}
			</div>
			</div>
			{!searchResults.length && (
				<PaginationJobs
					currentPage={page}
					pageCount={Math.ceil(jobsData.length / itemsPerPage)}
				/>
			)}
			<Footer />
		</div>
	)
}
