import { Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
import Home from './pages/Home.jsx'
import Quiz from './pages/Quiz.jsx'
import Careers from './pages/Careers.jsx'
import Colleges from './pages/Colleges.jsx'
import Guidance from './pages/Guidance.jsx'
import Scholarships from './pages/Scholarships.jsx'
import StudyMaterials from './pages/StudyMaterials.jsx'
import Trends from './pages/Trends.jsx'
import CareerChange from './pages/CareerChange.jsx'
import SuccessPrediction from './pages/SuccessPrediction.jsx'

export default function App() {
	return (
		<div className="min-h-screen flex flex-col">
			<NavBar />
			<main className="container mx-auto px-4 py-6 flex-1">
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/quiz" element={<Quiz />} />
					<Route path="/careers" element={<Careers />} />
					<Route path="/colleges" element={<Colleges />} />
					<Route path="/guidance" element={<Guidance />} />
					<Route path="/scholarships" element={<Scholarships />} />
					<Route path="/study-materials" element={<StudyMaterials />} />
					<Route path="/trends" element={<Trends />} />
					<Route path="/career-change" element={<CareerChange />} />
					<Route path="/success-prediction" element={<SuccessPrediction />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</main>
			<footer className="text-center text-sm text-gray-500 py-6">© {new Date().getFullYear()} Career & College Advisor</footer>
		</div>
	)
}


