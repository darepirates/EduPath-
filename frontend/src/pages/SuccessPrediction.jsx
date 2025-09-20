import { useState } from 'react'
import Button from '../components/Button.jsx'
import ResultCard from '../components/ResultCard.jsx'
import { predictSuccess } from '../services/api.js'

export default function SuccessPrediction() {
	const [features, setFeatures] = useState({
		education_level: '',
		years_experience: '',
		skills_match: '',
		soft_skills_rating: '',
		leadership_experience: '',
		communication_skills: '',
		problem_solving_ability: '',
		adaptability: '',
		work_ethic: '',
		teamwork_skills: '',
		technical_skills: '',
		industry_knowledge: '',
		networking_ability: '',
		mentorship_received: '',
		continuous_learning: '',
		goal_orientation: '',
		stress_management: '',
		time_management: '',
		creativity: '',
		analytical_thinking: '',
		emotional_intelligence: '',
		cultural_competence: '',
		digital_literacy: '',
		project_management: '',
		financial_literacy: '',
		entrepreneurial_mindset: '',
		risk_assessment: '',
		decision_making: '',
		conflict_resolution: ''
	})
	const [loading, setLoading] = useState(false)
	const [prediction, setPrediction] = useState(null)

	const handleFeatureChange = (e) => {
		const { name, value } = e.target
		setFeatures(prev => ({ ...prev, [name]: value }))
	}

	const handleSubmit = async () => {
		setLoading(true)
		try {
			// Filter out empty values and convert numeric fields
			const filteredFeatures = {}
			Object.entries(features).forEach(([key, value]) => {
				if (value !== '') {
					// Convert numeric fields
					if (['years_experience'].includes(key)) {
						filteredFeatures[key] = Number(value)
					} else {
						filteredFeatures[key] = value
					}
				}
			})
			
			const data = await predictSuccess(filteredFeatures)
			setPrediction(data)
		} catch (error) {
			console.error('Error predicting success:', error)
		} finally {
			setLoading(false)
		}
	}

	const resetForm = () => {
		setFeatures({
			education_level: '',
			years_experience: '',
			skills_match: '',
			soft_skills_rating: '',
			leadership_experience: '',
			communication_skills: '',
			problem_solving_ability: '',
			adaptability: '',
			work_ethic: '',
			teamwork_skills: '',
			technical_skills: '',
			industry_knowledge: '',
			networking_ability: '',
			mentorship_received: '',
			continuous_learning: '',
			goal_orientation: '',
			stress_management: '',
			time_management: '',
			creativity: '',
			analytical_thinking: '',
			emotional_intelligence: '',
			cultural_competence: '',
			digital_literacy: '',
			project_management: '',
			financial_literacy: '',
			entrepreneurial_mindset: '',
			risk_assessment: '',
			decision_making: '',
			conflict_resolution: ''
		})
		setPrediction(null)
	}

	return (
		<div className="max-w-4xl mx-auto space-y-6">
			<div className="text-center">
				<h2 className="text-3xl font-semibold text-text-primary mb-2">Career Success Prediction</h2>
				<p className="text-text-secondary">
					Analyze your skills and attributes to predict your potential for career success.
				</p>
			</div>

			<div className="glass rounded-lg p-6">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Education Level</label>
						<select
							name="education_level"
							className="w-full glass rounded-md px-3 py-2"
							value={features.education_level}
							onChange={handleFeatureChange}
						>
							<option value="">Select education level</option>
							<option value="High School">High School</option>
							<option value="Associate Degree">Associate Degree</option>
							<option value="Bachelor's Degree">Bachelor's Degree</option>
							<option value="Master's Degree">Master's Degree</option>
							<option value="Doctorate">Doctorate</option>
							<option value="Professional Degree">Professional Degree</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Years of Experience</label>
						<input
							type="number"
							name="years_experience"
							placeholder="Years of work experience"
							className="w-full glass rounded-md px-3 py-2"
							value={features.years_experience}
							onChange={handleFeatureChange}
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Skills Match</label>
						<select
							name="skills_match"
							className="w-full glass rounded-md px-3 py-2"
							value={features.skills_match}
							onChange={handleFeatureChange}
						>
							<option value="">Select skills match</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Soft Skills Rating</label>
						<select
							name="soft_skills_rating"
							className="w-full glass rounded-md px-3 py-2"
							value={features.soft_skills_rating}
							onChange={handleFeatureChange}
						>
							<option value="">Select soft skills rating</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Leadership Experience</label>
						<select
							name="leadership_experience"
							className="w-full glass rounded-md px-3 py-2"
							value={features.leadership_experience}
							onChange={handleFeatureChange}
						>
							<option value="">Select leadership experience</option>
							<option value="Extensive">Extensive</option>
							<option value="Moderate">Moderate</option>
							<option value="Some">Some</option>
							<option value="Limited">Limited</option>
							<option value="None">None</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Communication Skills</label>
						<select
							name="communication_skills"
							className="w-full glass rounded-md px-3 py-2"
							value={features.communication_skills}
							onChange={handleFeatureChange}
						>
							<option value="">Select communication skills</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Problem Solving Ability</label>
						<select
							name="problem_solving_ability"
							className="w-full glass rounded-md px-3 py-2"
							value={features.problem_solving_ability}
							onChange={handleFeatureChange}
						>
							<option value="">Select problem solving ability</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Adaptability</label>
						<select
							name="adaptability"
							className="w-full glass rounded-md px-3 py-2"
							value={features.adaptability}
							onChange={handleFeatureChange}
						>
							<option value="">Select adaptability</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Work Ethic</label>
						<select
							name="work_ethic"
							className="w-full glass rounded-md px-3 py-2"
							value={features.work_ethic}
							onChange={handleFeatureChange}
						>
							<option value="">Select work ethic</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Teamwork Skills</label>
						<select
							name="teamwork_skills"
							className="w-full glass rounded-md px-3 py-2"
							value={features.teamwork_skills}
							onChange={handleFeatureChange}
						>
							<option value="">Select teamwork skills</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Technical Skills</label>
						<select
							name="technical_skills"
							className="w-full glass rounded-md px-3 py-2"
							value={features.technical_skills}
							onChange={handleFeatureChange}
						>
							<option value="">Select technical skills</option>
							<option value="Expert">Expert</option>
							<option value="Advanced">Advanced</option>
							<option value="Intermediate">Intermediate</option>
							<option value="Beginner">Beginner</option>
							<option value="None">None</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Industry Knowledge</label>
						<select
							name="industry_knowledge"
							className="w-full glass rounded-md px-3 py-2"
							value={features.industry_knowledge}
							onChange={handleFeatureChange}
						>
							<option value="">Select industry knowledge</option>
							<option value="Expert">Expert</option>
							<option value="Advanced">Advanced</option>
							<option value="Intermediate">Intermediate</option>
							<option value="Beginner">Beginner</option>
							<option value="None">None</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Networking Ability</label>
						<select
							name="networking_ability"
							className="w-full glass rounded-md px-3 py-2"
							value={features.networking_ability}
							onChange={handleFeatureChange}
						>
							<option value="">Select networking ability</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Mentorship Received</label>
						<select
							name="mentorship_received"
							className="w-full glass rounded-md px-3 py-2"
							value={features.mentorship_received}
							onChange={handleFeatureChange}
						>
							<option value="">Select mentorship received</option>
							<option value="Extensive">Extensive</option>
							<option value="Moderate">Moderate</option>
							<option value="Some">Some</option>
							<option value="Limited">Limited</option>
							<option value="None">None</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Continuous Learning</label>
						<select
							name="continuous_learning"
							className="w-full glass rounded-md px-3 py-2"
							value={features.continuous_learning}
							onChange={handleFeatureChange}
						>
							<option value="">Select continuous learning</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Goal Orientation</label>
						<select
							name="goal_orientation"
							className="w-full glass rounded-md px-3 py-2"
							value={features.goal_orientation}
							onChange={handleFeatureChange}
						>
							<option value="">Select goal orientation</option>
							<option value="Very Strong">Very Strong</option>
							<option value="Strong">Strong</option>
							<option value="Moderate">Moderate</option>
							<option value="Weak">Weak</option>
							<option value="Very Weak">Very Weak</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Stress Management</label>
						<select
							name="stress_management"
							className="w-full glass rounded-md px-3 py-2"
							value={features.stress_management}
							onChange={handleFeatureChange}
						>
							<option value="">Select stress management</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Time Management</label>
						<select
							name="time_management"
							className="w-full glass rounded-md px-3 py-2"
							value={features.time_management}
							onChange={handleFeatureChange}
						>
							<option value="">Select time management</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Creativity</label>
						<select
							name="creativity"
							className="w-full glass rounded-md px-3 py-2"
							value={features.creativity}
							onChange={handleFeatureChange}
						>
							<option value="">Select creativity</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Analytical Thinking</label>
						<select
							name="analytical_thinking"
							className="w-full glass rounded-md px-3 py-2"
							value={features.analytical_thinking}
							onChange={handleFeatureChange}
						>
							<option value="">Select analytical thinking</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Emotional Intelligence</label>
						<select
							name="emotional_intelligence"
							className="w-full glass rounded-md px-3 py-2"
							value={features.emotional_intelligence}
							onChange={handleFeatureChange}
						>
							<option value="">Select emotional intelligence</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Cultural Competence</label>
						<select
							name="cultural_competence"
							className="w-full glass rounded-md px-3 py-2"
							value={features.cultural_competence}
							onChange={handleFeatureChange}
						>
							<option value="">Select cultural competence</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Digital Literacy</label>
						<select
							name="digital_literacy"
							className="w-full glass rounded-md px-3 py-2"
							value={features.digital_literacy}
							onChange={handleFeatureChange}
						>
							<option value="">Select digital literacy</option>
							<option value="Expert">Expert</option>
							<option value="Advanced">Advanced</option>
							<option value="Intermediate">Intermediate</option>
							<option value="Beginner">Beginner</option>
							<option value="None">None</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Project Management</label>
						<select
							name="project_management"
							className="w-full glass rounded-md px-3 py-2"
							value={features.project_management}
							onChange={handleFeatureChange}
						>
							<option value="">Select project management</option>
							<option value="Expert">Expert</option>
							<option value="Advanced">Advanced</option>
							<option value="Intermediate">Intermediate</option>
							<option value="Beginner">Beginner</option>
							<option value="None">None</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Financial Literacy</label>
						<select
							name="financial_literacy"
							className="w-full glass rounded-md px-3 py-2"
							value={features.financial_literacy}
							onChange={handleFeatureChange}
						>
							<option value="">Select financial literacy</option>
							<option value="Expert">Expert</option>
							<option value="Advanced">Advanced</option>
							<option value="Intermediate">Intermediate</option>
							<option value="Beginner">Beginner</option>
							<option value="None">None</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Entrepreneurial Mindset</label>
						<select
							name="entrepreneurial_mindset"
							className="w-full glass rounded-md px-3 py-2"
							value={features.entrepreneurial_mindset}
							onChange={handleFeatureChange}
						>
							<option value="">Select entrepreneurial mindset</option>
							<option value="Very Strong">Very Strong</option>
							<option value="Strong">Strong</option>
							<option value="Moderate">Moderate</option>
							<option value="Weak">Weak</option>
							<option value="Very Weak">Very Weak</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Risk Assessment</label>
						<select
							name="risk_assessment"
							className="w-full glass rounded-md px-3 py-2"
							value={features.risk_assessment}
							onChange={handleFeatureChange}
						>
							<option value="">Select risk assessment</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Decision Making</label>
						<select
							name="decision_making"
							className="w-full glass rounded-md px-3 py-2"
							value={features.decision_making}
							onChange={handleFeatureChange}
						>
							<option value="">Select decision making</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-text-primary mb-1">Conflict Resolution</label>
						<select
							name="conflict_resolution"
							className="w-full glass rounded-md px-3 py-2"
							value={features.conflict_resolution}
							onChange={handleFeatureChange}
						>
							<option value="">Select conflict resolution</option>
							<option value="Excellent">Excellent</option>
							<option value="Good">Good</option>
							<option value="Average">Average</option>
							<option value="Below Average">Below Average</option>
							<option value="Poor">Poor</option>
						</select>
					</div>
				</div>

				<div className="flex gap-3 mt-6">
					<Button 
						onClick={handleSubmit} 
						className="flex-1 neon-glow-green" 
						disabled={loading}
					>
						{loading ? 'Analyzing...' : 'Predict Success'}
					</Button>
					<Button 
						onClick={resetForm} 
						variant="secondary"
						disabled={loading}
					>
						Reset
					</Button>
				</div>
			</div>

			{prediction && (
				<ResultCard title="Success Prediction" className="border-accent-gold/30">
					<div className="space-y-3">
						<p className="text-xl font-semibold text-accent-gold">
							{typeof prediction.prediction === 'number' 
								? `Success Score: ${(prediction.prediction * 100).toFixed(1)}%` 
								: prediction.prediction}
						</p>
						{prediction.confidence && (
							<div className="flex items-center gap-2">
								<span className="text-sm">Confidence:</span>
								<div className="flex-1 bg-gray-700 rounded-full h-2">
									<div 
										className="bg-accent-gold h-2 rounded-full transition-all duration-500" 
										style={{ width: `${prediction.confidence * 100}%` }}
									/>
								</div>
								<span className="text-sm font-medium">{(prediction.confidence * 100).toFixed(1)}%</span>
							</div>
						)}
						<p className="text-sm text-text-secondary">
							This prediction is based on your skills, attributes, and experience that contribute to career success.
						</p>
					</div>
				</ResultCard>
			)}
		</div>
	)
}