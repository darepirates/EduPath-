import axios from 'axios'
import mock from './mockData'
import { auth } from './firebase'

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
	timeout: 8000,
})

api.interceptors.request.use(async (config) => {
	const user = auth.currentUser
	if (user) {
		const token = await user.getIdToken()
		config.headers = { ...(config.headers || {}), Authorization: `Bearer ${token}` }
	}
	return config
})

const useMockOnError = async (fn, fallback) => {
	try {
		const res = await fn()
		return res.data
	} catch (error) {
		console.warn('API unavailable, using mock data', error?.message)
		return fallback
	}
}

export const fetchQuizResult = async (payload) =>
	useMockOnError(() => api.post('/quiz', payload), mock.quiz)

// Career recommendation - supports interests, skills, and psychometric profile
export const fetchCareers = async (request) => {
	const payload = {}
	if (request.interests) payload.interests = request.interests
	if (request.skills) payload.skills = request.skills
	if (request.psychometric_profile) payload.psychometric_profile = request.psychometric_profile
	
	return useMockOnError(() => api.post('/recommend/career', payload), mock.careers)
}

// College recommendation - supports multiple input types
export const fetchColleges = async (request) => {
	const payload = {}
	if (request.marks_10) payload.marks_10 = request.marks_10
	if (request.marks_12) payload.marks_12 = request.marks_12
	if (request.jee_rank) payload.jee_rank = request.jee_rank
	if (request.neet_rank) payload.neet_rank = request.neet_rank
	if (request.preferred_program) payload.preferred_program = request.preferred_program
	if (request.location) payload.location = request.location
	
	return useMockOnError(() => api.post('/recommend/college', payload), mock.colleges)
}

// Unified guidance combining career and college recommendations
export const fetchGuidance = async (careerRequest, collegeRequest) => {
	try {
		const [careersRes, collegesRes] = await Promise.all([
			fetchCareers(careerRequest),
			fetchColleges(collegeRequest),
		])
		return { careers: careersRes, colleges: collegesRes }
	} catch (e) {
		console.warn('API unavailable for guidance, using mock data', e)
		return { careers: mock.careers, colleges: mock.colleges }
	}
}

export const fetchScholarships = async () =>
	useMockOnError(() => api.get('/scholarships'), mock.scholarships)

export const fetchStudyMaterials = async () =>
	useMockOnError(() => api.get('/study-materials'), mock.materials)

export const fetchTrends = async () =>
	useMockOnError(() => api.get('/api/labor-market-trends'), mock.trends)

export const predictCareerChange = async (features) =>
	useMockOnError(() => api.post('/predict/career-change', { features }), { prediction: 'Likely to change', confidence: 0.75 })

export const predictSuccess = async (features) =>
	useMockOnError(() => api.post('/predict/success', { features }), { prediction: 0.85 })

// Health check endpoint
export const checkHealth = async () =>
	useMockOnError(() => api.get('/health'), { status: 'ok', time: Date.now() })

export default api


