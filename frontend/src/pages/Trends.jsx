import { useEffect, useState } from 'react'
import ResultCard from '../components/ResultCard.jsx'
import { fetchTrends } from '../services/api.js'

export default function Trends() {
	const [data, setData] = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const run = async () => {
			const response = await fetchTrends()
			setData(response)
			setLoading(false)
		}
		run()
	}, [])

	return (
		<div className="max-w-6xl mx-auto space-y-6">
			<div className="text-center">
				<h2 className="text-3xl font-semibold text-text-primary mb-2">Labor Market Trends</h2>
				<p className="text-text-secondary">
					Stay informed about current job market trends and emerging opportunities.
				</p>
			</div>

			{loading ? (
				<div className="text-center py-8">
					<p className="text-text-secondary">Loading market trends...</p>
				</div>
			) : data && (
				<div className="space-y-6">
					{/* Top Terms Section */}
					{data.top_terms && data.top_terms.length > 0 && (
						<div className="space-y-4">
							<h3 className="text-xl font-semibold text-text-primary flex items-center gap-2">
								<span className="text-2xl">📈</span>
								Trending Skills & Keywords
							</h3>
							<div className="glass rounded-lg p-6">
								<div className="flex flex-wrap gap-2">
									{data.top_terms.slice(0, 20).map((term, idx) => (
										<span 
											key={idx} 
											className="px-3 py-1 bg-accent-blue/20 text-accent-blue text-sm rounded-full border border-accent-blue/30"
										>
											{term[0]} ({term[1]})
										</span>
									))}
								</div>
								<p className="text-xs text-text-secondary mt-3">
									Based on analysis of job descriptions and market data
								</p>
							</div>
						</div>
					)}

					{/* High Demand Occupations */}
					{data.top_demand_occupations && data.top_demand_occupations.length > 0 && (
						<div className="space-y-4">
							<h3 className="text-xl font-semibold text-text-primary flex items-center gap-2">
								<span className="text-2xl">🔥</span>
								High Demand Occupations
							</h3>
							<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
								{data.top_demand_occupations.map((occupation, idx) => (
									<ResultCard 
										key={idx} 
										title={occupation.title || occupation.onet_code} 
										className="border-accent-green/20"
									>
										<div className="space-y-2">
											{occupation.onet_code && (
												<p className="text-xs text-text-secondary">
													Code: {occupation.onet_code}
												</p>
											)}
											{occupation.demand_proxy && (
												<div className="flex items-center gap-2">
													<span className="text-xs text-text-secondary">Demand Score:</span>
													<div className="flex-1 bg-gray-700 rounded-full h-1">
														<div 
															className="bg-accent-green h-1 rounded-full transition-all duration-500" 
															style={{ width: `${Math.min(100, Math.max(0, (occupation.demand_proxy + 2) * 25))}%` }}
														/>
													</div>
													<span className="text-xs text-accent-green font-medium">
														{occupation.demand_proxy.toFixed(2)}
													</span>
												</div>
											)}
										</div>
									</ResultCard>
								))}
							</div>
						</div>
					)}

					{/* Market Insights */}
					<div className="space-y-4">
						<h3 className="text-xl font-semibold text-text-primary flex items-center gap-2">
							<span className="text-2xl">💡</span>
							Market Insights
						</h3>
						<div className="grid md:grid-cols-2 gap-4">
							<div className="glass rounded-lg p-6 border border-accent-blue/20">
								<h4 className="font-semibold text-text-primary mb-2">Emerging Technologies</h4>
								<p className="text-sm text-text-secondary">
									AI, machine learning, and data science continue to dominate the job market with high growth potential.
								</p>
							</div>
							<div className="glass rounded-lg p-6 border border-accent-green/20">
								<h4 className="font-semibold text-text-primary mb-2">Remote Work Trends</h4>
								<p className="text-sm text-text-secondary">
									Remote and hybrid work opportunities are expanding across various industries and skill levels.
								</p>
							</div>
						</div>
					</div>

					{/* Data Source Note */}
					{data.note && (
						<div className="text-center">
							<p className="text-xs text-text-secondary bg-gray-800/50 rounded-lg p-3">
								{data.note}
							</p>
						</div>
					)}

					{/* Fallback for old format */}
					{!data.top_terms && !data.top_demand_occupations && data.length > 0 && (
						<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
							{data.map((t, idx) => (
								<ResultCard key={idx} title={t.sector} className="border-accent-gold/20">
									<p className="text-sm text-text-secondary">{t.growth}</p>
									{t.demand_score && (
										<div className="flex items-center gap-2 mt-2">
											<span className="text-xs text-text-secondary">Demand:</span>
											<div className="flex-1 bg-gray-700 rounded-full h-1">
												<div 
													className="bg-accent-gold h-1 rounded-full transition-all duration-500" 
													style={{ width: `${t.demand_score * 100}%` }}
												/>
											</div>
											<span className="text-xs text-accent-gold font-medium">
												{(t.demand_score * 100).toFixed(0)}%
											</span>
										</div>
									)}
								</ResultCard>
							))}
						</div>
					)}
				</div>
			)}
		</div>
	)
}


