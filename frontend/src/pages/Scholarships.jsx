import { useEffect, useState } from 'react'
import ResultCard from '../components/ResultCard.jsx'
import { fetchScholarships } from '../services/api.js'

export default function Scholarships() {
	const [data, setData] = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const run = async () => {
			const response = await fetchScholarships()
			setData(response)
			setLoading(false)
		}
		run()
	}, [])

	return (
		<div className="max-w-6xl mx-auto space-y-6">
			<div className="text-center">
				<h2 className="text-3xl font-semibold text-text-primary mb-2">Scholarships & Financial Aid</h2>
				<p className="text-text-secondary">
					Discover available scholarships and financial aid opportunities to support your education.
				</p>
			</div>

			{loading ? (
				<div className="text-center py-8">
					<p className="text-text-secondary">Loading scholarships...</p>
				</div>
			) : data && (
				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<h3 className="text-xl font-semibold text-text-primary">Available Scholarships</h3>
						{data.count && (
							<span className="text-sm text-text-secondary">
								{data.count} scholarship{data.count !== 1 ? 's' : ''} available
							</span>
						)}
					</div>
					
					<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{data.items?.map((s, idx) => (
							<ResultCard key={idx} title={s.Scholarship_Name || s.name} footer={s.Amount || s.benefit} className="border-accent-gold/20">
								<div className="space-y-2">
									<p className="text-sm">
										<span className="font-medium text-text-primary">Eligibility:</span> 
										<span className="text-text-secondary ml-1">{s.Criteria || s.criteria}</span>
									</p>
									{s.Stream && (
										<p className="text-sm">
											<span className="font-medium text-text-primary">Stream:</span> 
											<span className="text-text-secondary ml-1">{s.Stream}</span>
										</p>
									)}
									{s.Amount && (
										<p className="text-sm">
											<span className="font-medium text-text-primary">Amount:</span> 
											<span className="text-accent-gold font-medium ml-1">{s.Amount}</span>
										</p>
									)}
								</div>
							</ResultCard>
						))}
					</div>
					
					{(!data.items || data.items.length === 0) && (
						<div className="text-center py-8">
							<p className="text-text-secondary">No scholarships available at the moment.</p>
						</div>
					)}
				</div>
			)}
		</div>
	)
}


