import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { auth, loginWithGoogle, logout, observeAuth } from '../services/firebase'

const linkBase = 'px-3 py-2 rounded-md text-sm font-medium'

export default function NavBar() {
	const [user, setUser] = useState(null)
	useEffect(() => {
		return observeAuth(setUser)
	}, [])
	const navLinkClass = ({ isActive }) =>
		isActive
			? `${linkBase} text-white bg-white/10`
			: `${linkBase} text-text-secondary hover:bg-white/10`

	return (
		<header className="sticky top-0 z-40 backdrop-blur glass border-b border-white/10">
			<div className="container mx-auto px-4 py-3 flex items-center justify-between">
				<NavLink to="/" className="text-xl font-semibold text-text-primary">
					<span className="neon-text">Career & College Advisor</span>
				</NavLink>
				<nav className="flex flex-wrap gap-2 items-center">
					<NavLink to="/quiz" className={navLinkClass}>Quiz</NavLink>
					<NavLink to="/careers" className={navLinkClass}>Careers</NavLink>
					<NavLink to="/colleges" className={navLinkClass}>Colleges</NavLink>
					<NavLink to="/guidance" className={navLinkClass}>Guidance</NavLink>
					<NavLink to="/career-change" className={navLinkClass}>Career Change</NavLink>
					<NavLink to="/success-prediction" className={navLinkClass}>Success</NavLink>
					<NavLink to="/scholarships" className={navLinkClass}>Scholarships</NavLink>
					<NavLink to="/study-materials" className={navLinkClass}>Materials</NavLink>
					<NavLink to="/trends" className={navLinkClass}>Trends</NavLink>
					<span className="mx-2 text-white/30">|</span>
					{user ? (
						<button onClick={logout} className="px-3 py-1.5 rounded-md text-sm bg-white/10 hover:bg-white/15">Sign out</button>
					) : (
						<button onClick={loginWithGoogle} className="px-3 py-1.5 rounded-md text-sm bg-accent-blue/90 hover:bg-accent-blue text-white">Sign in</button>
					)}
				</nav>
			</div>
		</header>
	)
}


