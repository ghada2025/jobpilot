import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type Props = {
  pageCount: number;
  currentPage: number;
};

export default function PaginationJobs({ pageCount, currentPage }: Props) {
	return (
		<Pagination>
		<PaginationContent className="flex gap-5 items-center m-7">
			{/* Bouton précédent */}
			<PaginationItem>
			<PaginationPrevious
				href={`?page=${currentPage > 1 ? currentPage - 1 : 1}`}
				className="h-10 w-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100"
			/>
			</PaginationItem>

			{/* Numéros de page */}
			{[...Array(pageCount)].map((_, index) => {
			const page = index + 1;
			const isActive = page === currentPage;
			return (
				<PaginationItem key={page}>
				<PaginationLink
					href={`?page=${page}`}
					className={`h-10 w-10 flex items-center justify-center rounded-full text-sm font-medium transition 
					${
						isActive
						? "bg-[#0A65CC] text-white shadow-md"
						: "text-gray-700 border border-gray-300 hover:bg-gray-100"
					}
					`}
				>
					{page.toString().padStart(2, "0")}
				</PaginationLink>
				</PaginationItem>
			);
			})}

			{/* Bouton suivant */}
			<PaginationItem>
			<PaginationNext
				href={`?page=${currentPage < pageCount ? currentPage + 1 : pageCount}`}
				className="h-10 w-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100"
			/>
			</PaginationItem>
		</PaginationContent>
		</Pagination>
	);
}
