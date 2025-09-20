import { useState, useEffect } from 'react'
import Button from '../components/Button.jsx'
import ResultCard from '../components/ResultCard.jsx'
import { fetchQuizResult } from '../services/api.js'
import mock from '../services/mockData.js'

export default function Quiz() {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [answers, setAnswers] = useState({})
    const [mode, setMode] = useState('psychometric')
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [showResults, setShowResults] = useState(false)
    const [features, setFeatures] = useState({ Student_Age: '', Sex: '', High_School_Type: '', Weekly_Study_Hours: '', Attendance: '' })

    const questions = mock.psychometric_questions
    const totalQuestions = questions.length

    const handleAnswer = (questionId, score) => {
        setAnswers(prev => ({ ...prev, [questionId]: score }))
    }

    const nextQuestion = () => {
        if (currentQuestion < totalQuestions - 1) {
            setCurrentQuestion(prev => prev + 1)
        } else {
            submitQuiz()
        }
    }

    const prevQuestion = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(prev => prev - 1)
        }
    }

    const submitQuiz = async () => {
        setLoading(true)
        const answerArray = questions.map(q => answers[q.id] || 0)
        const data = await fetchQuizResult({ answers: answerArray })
        setResult(data)
        setShowResults(true)
        setLoading(false)
    }

    const submitFeatures = async () => {
        setLoading(true)
        const payload = {
            ...Object.fromEntries(Object.entries(features).filter(([,v])=>v!=='')),
            Weekly_Study_Hours: features.Weekly_Study_Hours ? Number(features.Weekly_Study_Hours) : undefined,
        }
        const data = await fetchQuizResult(payload)
        setResult(data)
        setShowResults(true)
        setLoading(false)
    }

    const resetQuiz = () => {
        setCurrentQuestion(0)
        setAnswers({})
        setResult(null)
        setShowResults(false)
    }

    if (showResults && result) {
        return (
            <div className="max-w-4xl mx-auto space-y-6">
                <h2 className="text-3xl font-semibold text-text-primary">Your Psychometric Analysis</h2>
                
                <ResultCard title="Primary Category" className="border-accent-blue/30">
                    <div className="space-y-3">
                        <p className="text-xl font-semibold text-accent-blue">{result.category}</p>
                        <p className="text-sm text-text-secondary">{result.rationale}</p>
                        {result.confidence && (
                            <div className="flex items-center gap-2">
                                <span className="text-sm">Confidence:</span>
                                <div className="flex-1 bg-gray-700 rounded-full h-2">
                                    <div 
                                        className="bg-accent-blue h-2 rounded-full transition-all duration-500" 
                                        style={{ width: `${result.confidence * 100}%` }}
                                    />
                                </div>
                                <span className="text-sm font-medium">{(result.confidence * 100).toFixed(1)}%</span>
                            </div>
                        )}
                    </div>
                </ResultCard>

                <div className="grid md:grid-cols-2 gap-6">
                    <ResultCard title="Statistical Analysis">
                        <div className="space-y-2 text-sm">
                            <p><span className="font-medium">Response Pattern:</span> {Object.values(answers).filter(a => a >= 4).length} high scores out of {totalQuestions}</p>
                            <p><span className="font-medium">Consistency:</span> {Object.values(answers).length === totalQuestions ? 'Complete' : 'Partial'}</p>
                            <p><span className="font-medium">Dominant Traits:</span> {getDominantTraits(answers, questions)}</p>
                        </div>
                    </ResultCard>

                    <ResultCard title="Recommendations">
                        <div className="space-y-2 text-sm">
                            <p>• Focus on {result.category} related courses</p>
                            <p>• Consider internships in relevant fields</p>
                            <p>• Develop complementary skills</p>
                            <p>• Explore related career paths</p>
                        </div>
                    </ResultCard>
                </div>

                <div className="flex gap-3">
                    <Button onClick={resetQuiz} variant="secondary">Take Quiz Again</Button>
                    <Button onClick={() => window.location.href = '/careers'} variant="primary">Explore Careers</Button>
                </div>
            </div>
        )
    }

    if (mode === 'features') {
        return (
            <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-2xl font-semibold text-text-primary">Student Profile Analysis</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input className="glass rounded-md px-3 py-2" placeholder="Student Age" value={features.Student_Age} onChange={e=>setFeatures(s=>({...s, Student_Age:e.target.value}))} />
                    <input className="glass rounded-md px-3 py-2" placeholder="Sex" value={features.Sex} onChange={e=>setFeatures(s=>({...s, Sex:e.target.value}))} />
                    <input className="glass rounded-md px-3 py-2" placeholder="High School Type" value={features.High_School_Type} onChange={e=>setFeatures(s=>({...s, High_School_Type:e.target.value}))} />
                    <input className="glass rounded-md px-3 py-2" placeholder="Weekly Study Hours" value={features.Weekly_Study_Hours} onChange={e=>setFeatures(s=>({...s, Weekly_Study_Hours:e.target.value}))} />
                    <input className="glass rounded-md px-3 py-2" placeholder="Attendance" value={features.Attendance} onChange={e=>setFeatures(s=>({...s, Attendance:e.target.value}))} />
                </div>
                <div className="flex gap-3">
                    <Button onClick={submitFeatures} className="min-w-32" disabled={loading}>
                        {loading ? 'Analyzing...' : 'Analyze Profile'}
                    </Button>
                    <Button variant="secondary" onClick={() => setMode('psychometric')}>Switch to Psychometric Quiz</Button>
                </div>
            </div>
        )
    }

    const currentQ = questions[currentQuestion]
    const progress = ((currentQuestion + 1) / totalQuestions) * 100

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center">
                <h2 className="text-3xl font-semibold text-text-primary mb-2">Psychometric Assessment</h2>
                <p className="text-text-secondary">Answer honestly to get accurate career recommendations</p>
            </div>

            <div className="glass rounded-lg p-6">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-text-secondary">Question {currentQuestion + 1} of {totalQuestions}</span>
                    <span className="text-sm text-text-secondary">{currentQ.category}</span>
                </div>
                
                <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
                    <div 
                        className="bg-accent-blue h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <div className="space-y-6">
                    <h3 className="text-xl font-medium text-text-primary">{currentQ.question}</h3>
                    
                    <div className="grid grid-cols-5 gap-2">
                        {[1, 2, 3, 4, 5].map(score => (
                            <button
                                key={score}
                                onClick={() => handleAnswer(currentQ.id, score)}
                                className={`p-3 rounded-lg border transition-all ${
                                    answers[currentQ.id] === score
                                        ? 'border-accent-blue bg-accent-blue/20 text-accent-blue'
                                        : 'border-white/20 hover:border-white/40'
                                }`}
                            >
                                <div className="text-sm font-medium">{score}</div>
                                <div className="text-xs text-text-secondary">
                                    {score === 1 ? 'Strongly Disagree' : 
                                     score === 2 ? 'Disagree' : 
                                     score === 3 ? 'Neutral' : 
                                     score === 4 ? 'Agree' : 'Strongly Agree'}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between mt-8">
                    <Button 
                        onClick={prevQuestion} 
                        variant="secondary" 
                        disabled={currentQuestion === 0}
                    >
                        Previous
                    </Button>
                    <Button 
                        onClick={nextQuestion} 
                        disabled={!answers[currentQ.id]}
                        className="min-w-32"
                    >
                        {currentQuestion === totalQuestions - 1 ? 'Submit Quiz' : 'Next'}
                    </Button>
                </div>
            </div>

            <div className="text-center">
                <Button variant="secondary" onClick={() => setMode('features')}>
                    Switch to Profile Analysis
                </Button>
            </div>
        </div>
    )
}

function getDominantTraits(answers, questions) {
    const traitScores = {}
    questions.forEach(q => {
        if (answers[q.id]) {
            traitScores[q.category] = (traitScores[q.category] || 0) + answers[q.id]
        }
    })
    const sorted = Object.entries(traitScores).sort(([,a], [,b]) => b - a)
    return sorted.slice(0, 3).map(([trait]) => trait).join(', ')
}


