import { useEffect, useState } from 'react'
import ResultCard from '../components/ResultCard.jsx'
import Button from '../components/Button.jsx'
import { fetchColleges } from '../services/api.js'

export default function Colleges() {
    const [colleges, setColleges] = useState([])
    const [loading, setLoading] = useState(false)
    const [marks10, setMarks10] = useState('')
    const [marks12, setMarks12] = useState('78')
    const [jeeRank, setJeeRank] = useState('')
    const [neetRank, setNeetRank] = useState('')
    const [program, setProgram] = useState('Computer Science')
    const [location, setLocation] = useState('')

    const runSearch = async () => {
        setLoading(true)
        const request = {}
        
        if (marks10.trim()) request.marks_10 = Number(marks10)
        if (marks12.trim()) request.marks_12 = Number(marks12)
        if (jeeRank.trim()) request.jee_rank = Number(jeeRank)
        if (neetRank.trim()) request.neet_rank = Number(neetRank)
        if (program.trim()) request.preferred_program = program
        if (location.trim()) request.location = location
        
        const data = await fetchColleges(request)
        setColleges(data)
        setLoading(false)
    }

    useEffect(() => { runSearch() }, [])

	return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="text-center">
                <h2 className="text-3xl font-semibold text-text-primary mb-2">College Recommendations</h2>
                <p className="text-text-secondary">
                    Find the best colleges and programs based on your academic performance and preferences.
                </p>
            </div>

            <div className="glass rounded-lg p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">10th Grade Marks (%)</label>
                        <input 
                            type="number" 
                            min="0" 
                            max="100" 
                            className="w-full glass rounded-md px-3 py-2" 
                            value={marks10} 
                            onChange={e => setMarks10(e.target.value)} 
                            placeholder="Enter 10th grade percentage" 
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
                            placeholder="Enter 12th grade percentage" 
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
                            placeholder="Enter JEE rank" 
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
                            placeholder="Enter NEET rank" 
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

                <Button onClick={runSearch} className="w-full neon-glow-green" disabled={loading}>
                    {loading ? 'Searching...' : 'Find Colleges'}
                </Button>
            </div>

			{loading ? (
				<div className="text-center py-8">
					<p className="text-text-secondary">Loading college recommendations...</p>
				</div>
			) : (
				<div className="space-y-4">
					<h3 className="text-xl font-semibold text-text-primary">Recommended Colleges</h3>
					<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
						{colleges.map((c, idx) => (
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
			)}
		</div>
	)
}


