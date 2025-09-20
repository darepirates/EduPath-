import { useState } from 'react'
import Button from '../components/Button.jsx'
import ResultCard from '../components/ResultCard.jsx'
import { predictCareerChange } from '../services/api.js'

export default function CareerChange() {
	const [features, setFeatures] = useState({
		age: '',
		current_field: '',
		experience_years: '',
		education_level: '',
		salary_satisfaction: '',
		job_satisfaction: '',
		work_life_balance: '',
		career_growth: '',
		company_size: '',
		remote_work: ''
	})
	const [loading, setLoading] = useState(false)
	const [result, setResult] = useState(null)

	const handleChange = (field, value) => {
		setFeatures(prev => ({ ...prev, [field]: value }))
	}

	const submit = async () => {
		setLoading(true)
		const data = await predictCareerChange(features)
		setResult(data)
		setLoading(false)
	}

	return (
		<div className="max-w-4xl mx-auto space-y-6">
			<h2 className="text-3xl font-semibold text-text-primary">Career Change Prediction</h2>
			<p className="text-text-secondary">Analyze your likelihood of changing careers based on your current situation and preferences.</p>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div className="space-y-4">
					<h3 className="text-xl font-semibold text-text-primary">Personal Information</h3>
					<div className="space-y-3">
						<input
							className="glass rounded-md px-3 py-2 w-full"
							placeholder="Age"
							value={features.age}
							onChange={e => handleChange('age', e.target.value)}
						/>
						<input
							className="glass rounded-md px-3 py-2 w-full"
							placeholder="Current Field"
							value={features.current_field}
							onChange={e => handleChange('current_field', e.target.value)}
						/>
						<input
							className="glass rounded-md px-3 py-2 w-full"
							placeholder="Years of Experience"
							value={features.experience_years}
							onChange={e => handleChange('experience_years', e.target.value)}
						/>
						<select
							className="glass rounded-md px-3 py-2 w-full"
							value={features.education_level}
							onChange={e => handleChange('education_level', e.target.value)}
						>
							<option value="">Select Education Level</option>
							<option value="high_school">High School</option>
							<option value="bachelor">Bachelor's Degree</option>
							<option value="master">Master's Degree</option>
							<option value="phd">PhD</option>
						</select>
					</div>
				</div>

				<div className="space-y-4">
					<h3 className="text-xl font-semibold text-text-primary">Job Satisfaction</h3>
					<div className="space-y-3">
						<div>
							<label className="block text-sm text-text-secondary mb-1">Salary Satisfaction (1-5)</label>
							<input
								type="range"
								min="1"
								max="5"
								className="w-full"
								value={features.salary_satisfaction}
								onChange={e => handleChange('salary_satisfaction', e.target.value)}
							/>
							<div className="flex justify-between text-xs text-text-secondary">
								<span>Very Dissatisfied</span>
								<span>Very Satisfied</span>
							</div>
						</div>

						<div>
							<label className="block text-sm text-text-secondary mb-1">Job Satisfaction (1-5)</label>
							<input
								type="range"
								min="1"
								max="5"
								className="w-full"
								value={features.job_satisfaction}
								onChange={e => handleChange('job_satisfaction', e.target.value)}
							/>
							<div className="flex justify-between text-xs text-text-secondary">
								<span>Very Dissatisfied</span>
								<span>Very Satisfied</span>
							</div>
						</div>

						<div>
							<label className="block text-sm text-text-secondary mb-1">Work-Life Balance (1-5)</label>
							<input
								type="range"
								min="1"
								max="5"
								className="w-full"
								value={features.work_life_balance}
								onChange={e => handleChange('work_life_balance', e.target.value)}
							/>
							<div className="flex justify-between text-xs text-text-secondary">
								<span>Poor</span>
								<span>Excellent</span>
							</div>
						</div>

						<div>
							<label className="block text-sm text-text-secondary mb-1">Career Growth Opportunities (1-5)</label>
							<input
								type="range"
								min="1"
								max="5"
								className="w-full"
								value={features.career_growth}
								onChange={e => handleChange('career_growth', e.target.value)}
							/>
							<div className="flex justify-between text-xs text-text-secondary">
								<span>Limited</span>
								<span>Excellent</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="space-y-4">
				<h3 className="text-xl font-semibold text-text-primary">Work Environment</h3>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<select
						className="glass rounded-md px-3 py-2"
						value={features.company_size}
						onChange={e => handleChange('company_size', e.target.value)}
					>
						<option value="">Company Size</option>
						<option value="startup">Startup (1-50)</option>
						<option value="small">Small (51-200)</option>
						<option value="medium">Medium (201-1000)</option>
						<option value="large">Large (1000+)</option>
					</select>

					<select
						className="glass rounded-md px-3 py-2"
						value={features.remote_work}
						onChange={e => handleChange('remote_work', e.target.value)}
					>
						<option value="">Remote Work Preference</option>
						<option value="office_only">Office Only</option>
						<option value="hybrid">Hybrid</option>
						<option value="remote_only">Remote Only</option>
					</select>
				</div>
			</div>

			<Button onClick={submit} disabled={loading} className="w-full">
				{loading ? 'Analyzing...' : 'Predict Career Change Likelihood'}
			</Button>

			{result && (
				<ResultCard title="Career Change Prediction" className="border-accent-green/30">
					<div className="space-y-4">
						<div className="text-center">
							<p className="text-2xl font-bold text-accent-green">{result.prediction}</p>
							{result.confidence && (
								<div className="mt-2">
									<div className="flex items-center gap-2">
										<span className="text-sm">Confidence:</span>
										<div className="flex-1 bg-gray-700 rounded-full h-2">
											<div 
												className="bg-accent-green h-2 rounded-full transition-all duration-500" 
												style={{ width: `${result.confidence * 100}%` }}
											/>
										</div>
										<span className="text-sm font-medium">{(result.confidence * 100).toFixed(1)}%</span>
									</div>
								</div>
							)}
						</div>

						<div className="grid md:grid-cols-2 gap-4 text-sm">
							<div>
								<h4 className="font-semibold mb-2">Factors Considered:</h4>
								<ul className="space-y-1 text-text-secondary">
									<li>• Job satisfaction levels</li>
									<li>• Career growth opportunities</li>
									<li>• Work-life balance</li>
									<li>• Salary satisfaction</li>
								</ul>
							</div>
							<div>
								<h4 className="font-semibold mb-2">Recommendations:</h4>
								<ul className="space-y-1 text-text-secondary">
									<li>• Assess your current situation</li>
									<li>• Explore new opportunities</li>
									<li>• Consider skill development</li>
									<li>• Network in target industries</li>
								</ul>
							</div>
						</div>
					</div>
				</ResultCard>
			)}
		</div>
	)
}
