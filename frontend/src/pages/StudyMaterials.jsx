import { useEffect, useState } from 'react'
import { fetchStudyMaterials } from '../services/api.js'

export default function StudyMaterials() {
	const [data, setData] = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const run = async () => {
			const response = await fetchStudyMaterials()
			setData(response)
			setLoading(false)
		}
		run()
	}, [])

	return (
		<div className="max-w-6xl mx-auto space-y-6">
			<div className="text-center">
				<h2 className="text-3xl font-semibold text-text-primary mb-2">Study Materials & Resources</h2>
				<p className="text-text-secondary">
					Access curated study materials and educational resources to support your learning journey.
				</p>
			</div>

			{loading ? (
				<div className="text-center py-8">
					<p className="text-text-secondary">Loading study materials...</p>
				</div>
			) : data && (
				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<h3 className="text-xl font-semibold text-text-primary">Available Resources</h3>
						{data.count && (
							<span className="text-sm text-text-secondary">
								{data.count} resource{data.count !== 1 ? 's' : ''} available
							</span>
						)}
					</div>
					
					<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{data.items?.map((m, idx) => (
							<div key={idx} className="glass rounded-lg p-4 border border-white/10 hover:border-accent-blue/50 transition-all duration-300 group">
								<div className="flex items-start justify-between mb-3">
									<h4 className="font-semibold text-text-primary group-hover:text-accent-blue transition-colors">
										{m.Subject || m.subject}
									</h4>
									<span className="text-2xl">📚</span>
								</div>
								
								<p className="text-sm text-text-secondary mb-3">
									{m.Description || m.description || 'Educational resource for learning and development'}
								</p>
								
								<div className="space-y-2">
									{m.Link && (
										<a 
											href={m.Link} 
											target="_blank" 
											rel="noreferrer"
											className="inline-flex items-center gap-2 text-accent-blue hover:text-accent-blue/80 text-sm font-medium transition-colors"
										>
											<span>Access Resource</span>
											<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
											</svg>
										</a>
									)}
									{m.Category && (
										<span className="inline-block px-2 py-1 bg-accent-blue/20 text-accent-blue text-xs rounded-full">
											{m.Category}
										</span>
									)}
									{m.Level && (
										<span className="inline-block px-2 py-1 bg-accent-green/20 text-accent-green text-xs rounded-full ml-2">
											{m.Level}
										</span>
									)}
								</div>
							</div>
						))}
					</div>
					
					{(!data.items || data.items.length === 0) && (
						<div className="text-center py-8">
							<p className="text-text-secondary">No study materials available at the moment.</p>
						</div>
					)}
				</div>
			)}
		</div>
	)
}


