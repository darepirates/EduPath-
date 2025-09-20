import { useEffect, useState } from 'react'
import ResultCard from '../components/ResultCard.jsx'
import Button from '../components/Button.jsx'
import { fetchGuidance } from '../services/api.js'

export default function Guidance() {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)
    
    // Career-related inputs
    const [interests, setInterests] = useState('data science, ai, programming')
    const [skills, setSkills] = useState('')
    const [psychometricProfile, setPsychometricProfile] = useState({
        openness: '',
        conscientiousness: '',
        extraversion: '',
        agreeableness: '',
        neuroticism: ''
    })
    
    // College-related inputs
    const [marks10, setMarks10] = useState('')
    const [marks12, setMarks12] = useState('78')
    const [jeeRank, setJeeRank] = useState('')
    const [neetRank, setNeetRank] = useState('')
    const [program, setProgram] = useState('Computer Science')
    const [location, setLocation] = useState('')

    const run = async () => {
        setLoading(true)
        
        // Prepare career request
        const careerRequest = {}
        if (interests.trim()) {
            careerRequest.interests = interests.split(',').map(s => s.trim()).filter(Boolean)
        }
        if (skills.trim()) {
            careerRequest.skills = skills.split(',').map(s => s.trim()).filter(Boolean)
        }
        if (Object.values(psychometricProfile).some(v => v !== '')) {
            const profile = {}
            Object.entries(psychometricProfile).forEach(([key, value]) => {
                if (value !== '') {
                    profile[key] = parseFloat(value)
                }
            })
            if (Object.keys(profile).length > 0) {
                careerRequest.psychometric_profile = profile
            }
        }
        
        // Prepare college request
        const collegeRequest = {}
        if (marks10.trim()) collegeRequest.marks_10 = Number(marks10)
        if (marks12.trim()) collegeRequest.marks_12 = Number(marks12)
        if (jeeRank.trim()) collegeRequest.jee_rank = Number(jeeRank)
        if (neetRank.trim()) collegeRequest.neet_rank = Number(neetRank)
        if (program.trim()) collegeRequest.preferred_program = program
        if (location.trim()) collegeRequest.location = location
        
        const res = await fetchGuidance(careerRequest, collegeRequest)
        setData(res)
        setLoading(false)
    }

    useEffect(() => { run() }, [])

	return (
        <div className="max-w-7xl mx-auto space-y-6">
            <div className="text-center">
                <h2 className="text-3xl font-semibold text-text-primary mb-2">Unified Career & College Guidance</h2>
                <p className="text-text-secondary">
                    Get comprehensive recommendations for both careers and colleges based on your profile.
                </p>
            </div>

            <div className="glass rounded-lg p-6 space-y-6">
                {/* Career Section */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-text-primary border-b border-white/10 pb-2">Career Preferences</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-text-primary mb-2">Interests</label>
                            <input 
                                className="w-full glass rounded-md px-3 py-2" 
                                value={interests} 
                                onChange={e => setInterests(e.target.value)} 
                                placeholder="e.g., data science, ai, healthcare" 
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-text-primary mb-2">Skills</label>
                            <input 
                                className="w-full glass rounded-md px-3 py-2" 
                                value={skills} 
                                onChange={e => setSkills(e.target.value)} 
                                placeholder="e.g., Python, leadership, project management" 
                            />
                        </div>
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
                    </div>
                </div>

                {/* College Section */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-text-primary border-b border-white/10 pb-2">Academic Profile</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-text-primary mb-2">10th Grade Marks (%)</label>
                            <input 
                                type="number" 
                                min="0" 
                                max="100" 
                                className="w-full glass rounded-md px-3 py-2" 
                                value={marks10} 
                                onChange={e => setMarks10(e.target.value)} 
                                placeholder="10th grade %" 
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-text-primary mb-2">12th Grade Marks (%)</label>
                            <input 
                                type="number" 
                                min="0" 
                                max="100" 
                                className="w-full glass rounded-md px-3 py-2" 
                                value={marks12} 
                                onChange={e => setMarks12(e.target.value)} 
                                placeholder="12th grade %" 
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-text-primary mb-2">JEE Rank (Optional)</label>
                            <input 
                                type="number" 
                                min="1" 
                                className="w-full glass rounded-md px-3 py-2" 
                                value={jeeRank} 
                                onChange={e => setJeeRank(e.target.value)} 
                                placeholder="JEE rank" 
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-text-primary mb-2">NEET Rank (Optional)</label>
                            <input 
                                type="number" 
                                min="1" 
                                className="w-full glass rounded-md px-3 py-2" 
                                value={neetRank} 
                                onChange={e => setNeetRank(e.target.value)} 
                                placeholder="NEET rank" 
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-text-primary mb-2">Preferred Program</label>
                            <select 
                                className="w-full glass rounded-md px-3 py-2" 
                                value={program} 
                                onChange={e => setProgram(e.target.value)}
                            >
                                <option value="Computer Science">Computer Science</option>
                                <option value="Engineering">Engineering</option>
                                <option value="Medicine">Medicine</option>
                                <option value="Business">Business</option>
                                <option value="Arts">Arts</option>
                                <option value="Science">Science</option>
                                <option value="Law">Law</option>
                                <option value="Architecture">Architecture</option>
                                <option value="Design">Design</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-text-primary mb-2">Preferred Location</label>
                            <input 
                                className="w-full glass rounded-md px-3 py-2" 
                                value={location} 
                                onChange={e => setLocation(e.target.value)} 
                                placeholder="e.g., Delhi, Mumbai, Bangalore" 
                            />
                        </div>
                    </div>
                </div>

                <Button onClick={run} className="w-full neon-glow-blue" disabled={loading}>
                    {loading ? 'Generating Guidance...' : 'Get Comprehensive Guidance'}
                </Button>
            </div>

            {loading ? (
                <div className="text-center py-8">
                    <p className="text-text-secondary">Generating personalized guidance...</p>
                </div>
            ) : data && (
                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Career Recommendations */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-text-primary flex items-center gap-2">
                            <span className="text-2xl">🎯</span>
                            Career Recommendations
                        </h3>
                        <div className="space-y-3">
                            {data.careers?.map((c, idx) => (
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

                    {/* College Recommendations */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-text-primary flex items-center gap-2">
                            <span className="text-2xl">🏫</span>
                            College Recommendations
                        </h3>
                        <div className="space-y-3">
                            {data.colleges?.map((c, idx) => (
                                <ResultCard key={idx} title={c.name} footer={c.disclaimer} className="border-accent-green/20">
                                    <div className="space-y-2">
                                        <p className="text-sm">
                                            <span className="font-medium text-text-primary">Program:</span> 
                                            <span className="text-text-secondary ml-1">{c.program}</span>
                                        </p>
                                        <p className="text-sm">
                                            <span className="font-medium text-text-primary">Location:</span> 
                                            <span className="text-text-secondary ml-1">{c.location}</span>
                                        </p>
                                        <p className="text-sm">
                                            <span className="font-medium text-text-primary">Eligibility:</span> 
                                            <span className={`ml-1 font-medium ${
                                                c.eligibility === 'High' ? 'text-accent-green' : 
                                                c.eligibility === 'Medium' ? 'text-accent-gold' : 
                                                'text-red-400'
                                            }`}>
                                                {c.eligibility}
                                            </span>
                                        </p>
                                        <p className="text-xs text-text-secondary mt-2">{c.rationale}</p>
                                    </div>
                                </ResultCard>
                            ))}
                        </div>
                    </div>
                </div>
            )}
		</div>
	)
}


