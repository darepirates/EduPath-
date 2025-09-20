import { useEffect, useState } from 'react'
import ResultCard from '../components/ResultCard.jsx'
import Button from '../components/Button.jsx'
import { fetchCareers } from '../services/api.js'

export default function Careers() {
    const [careers, setCareers] = useState([])
    const [loading, setLoading] = useState(false)
    const [interests, setInterests] = useState('machine learning, programming, robotics')
    const [skills, setSkills] = useState('')
    const [psychometricProfile, setPsychometricProfile] = useState({
        openness: '',
        conscientiousness: '',
        extraversion: '',
        agreeableness: '',
        neuroticism: ''
    })

    const runSearch = async () => {
        setLoading(true)
        const request = {}
        
        if (interests.trim()) {
            request.interests = interests.split(',').map(s => s.trim()).filter(Boolean)
        }
        
        if (skills.trim()) {
            request.skills = skills.split(',').map(s => s.trim()).filter(Boolean)
        }
        
        if (Object.values(psychometricProfile).some(v => v !== '')) {
            const profile = {}
            Object.entries(psychometricProfile).forEach(([key, value]) => {
                if (value !== '') {
                    profile[key] = parseFloat(value)
                }
            })
            if (Object.keys(profile).length > 0) {
                request.psychometric_profile = profile
            }
        }
        
        const data = await fetchCareers(request)
        setCareers(data)
        setLoading(false)
    }

    useEffect(() => { runSearch() }, [])

	return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="text-center">
                <h2 className="text-3xl font-semibold text-text-primary mb-2">Career Recommendations</h2>
                <p className="text-text-secondary">
                    Get personalized career recommendations based on your interests, skills, and personality profile.
                </p>
            </div>

            <div className="glass rounded-lg p-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Interests</label>
                    <input 
                        className="w-full glass rounded-md px-3 py-2 text-text-primary placeholder:text-text-secondary" 
                        value={interests} 
                        onChange={e => setInterests(e.target.value)} 
                        placeholder="e.g., data science, ai, healthcare, finance" 
                    />
                    <p className="text-xs text-text-secondary mt-1">Separate multiple interests with commas</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Skills</label>
                    <input 
                        className="w-full glass rounded-md px-3 py-2 text-text-primary placeholder:text-text-secondary" 
                        value={skills} 
                        onChange={e => setSkills(e.target.value)} 
                        placeholder="e.g., Python, JavaScript, project management, leadership" 
                    />
                    <p className="text-xs text-text-secondary mt-1">Separate multiple skills with commas</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Psychometric Profile (Optional)</label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        <div>
                            <label className="block text-xs text-text-secondary mb-1">Openness</label>
                            <input 
                                type="number" 
                                min="0" 
                                max="100" 
                                className="w-full glass rounded-md px-2 py-1 text-sm" 
                                value={psychometricProfile.openness} 
                                onChange={e => setPsychometricProfile(prev => ({...prev, openness: e.target.value}))} 
                                placeholder="0-100" 
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-text-secondary mb-1">Conscientiousness</label>
                            <input 
                                type="number" 
                                min="0" 
                                max="100" 
                                className="w-full glass rounded-md px-2 py-1 text-sm" 
                                value={psychometricProfile.conscientiousness} 
                                onChange={e => setPsychometricProfile(prev => ({...prev, conscientiousness: e.target.value}))} 
                                placeholder="0-100" 
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-text-secondary mb-1">Extraversion</label>
                            <input 
                                type="number" 
                                min="0" 
                                max="100" 
                                className="w-full glass rounded-md px-2 py-1 text-sm" 
                                value={psychometricProfile.extraversion} 
                                onChange={e => setPsychometricProfile(prev => ({...prev, extraversion: e.target.value}))} 
                                placeholder="0-100" 
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-text-secondary mb-1">Agreeableness</label>
                            <input 
                                type="number" 
                                min="0" 
                                max="100" 
                                className="w-full glass rounded-md px-2 py-1 text-sm" 
                                value={psychometricProfile.agreeableness} 
                                onChange={e => setPsychometricProfile(prev => ({...prev, agreeableness: e.target.value}))} 
                                placeholder="0-100" 
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-text-secondary mb-1">Neuroticism</label>
                            <input 
                                type="number" 
                                min="0" 
                                max="100" 
                                className="w-full glass rounded-md px-2 py-1 text-sm" 
                                value={psychometricProfile.neuroticism} 
                                onChange={e => setPsychometricProfile(prev => ({...prev, neuroticism: e.target.value}))} 
                                placeholder="0-100" 
                            />
                        </div>
                    </div>
                    <p className="text-xs text-text-secondary mt-1">Enter scores from 0-100 for each personality dimension</p>
                </div>

                <Button onClick={runSearch} className="w-full neon-glow-blue" disabled={loading}>
                    {loading ? 'Searching...' : 'Get Career Recommendations'}
                </Button>
            </div>

			{loading ? (
				<div className="text-center py-8">
					<p className="text-text-secondary">Loading career recommendations...</p>
				</div>
			) : (
				<div className="space-y-4">
					<h3 className="text-xl font-semibold text-text-primary">Recommended Careers</h3>
					<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{careers.map((c, idx) => (
							<ResultCard key={idx} title={c.title} footer={c.rationale} className="border-accent-blue/20">
								<p className="text-text-secondary text-sm mb-2">{c.description}</p>
								{c.score && (
									<div className="flex items-center gap-2 text-xs">
										<span className="text-text-secondary">Match Score:</span>
										<div className="flex-1 bg-gray-700 rounded-full h-1">
											<div 
												className="bg-accent-blue h-1 rounded-full transition-all duration-500" 
												style={{ width: `${c.score * 100}%` }}
											/>
										</div>
										<span className="text-accent-blue font-medium">{(c.score * 100).toFixed(1)}%</span>
									</div>
								)}
							</ResultCard>
						))}
					</div>
				</div>
			)}
		</div>
	)
}


