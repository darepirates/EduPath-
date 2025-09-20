import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'

function FeatureCard({ title, desc, icon }) {
	return (
		<div className="glass rounded-xl p-5 border-white/10 hover:border-white/20 transition overflow-hidden">
			<div className="flex items-start gap-3">
				<div className="text-accent-blue text-xl">{icon}</div>
				<div>
					<h3 className="text-lg font-semibold text-text-primary">{title}</h3>
					<p className="text-sm text-text-secondary">{desc}</p>
				</div>
			</div>
		</div>
	)
}

export default function Home() {
	const links = [
		{ to: '/quiz', label: 'Psychometric Quiz' },
		{ to: '/careers', label: 'Career Recommendations' },
		{ to: '/colleges', label: 'College Recommendations' },
		{ to: '/guidance', label: 'Unified Guidance' },
		{ to: '/career-change', label: 'Career Change Prediction' },
		{ to: '/success-prediction', label: 'Success Prediction' },
		{ to: '/scholarships', label: 'Scholarships' },
		{ to: '/study-materials', label: 'Study Materials' },
		{ to: '/trends', label: 'Labor Market Trends' },
	]

	return (
		<div className="space-y-12">
			<section className="relative overflow-hidden rounded-2xl p-8 md:p-12 glass-strong border-white/15 animate-fadeIn">
				<div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-accent-blue/20 blur-3xl" />
				<div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-accent-green/20 blur-3xl" />
				<div className="relative">
					<h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text-primary">
						<span className="neon-text">✨ Empowering Smarter Career Choices with AI</span>
					</h1>
					<p className="mt-4 text-text-secondary max-w-2xl">From school to college to career — your personalized guidance companion.</p>
					<div className="mt-6 flex gap-3">
						<Link to="/quiz"><Button className="neon-ring" variant="primary">Get Started Free</Button></Link>
						<Link to="/careers"><Button variant="secondary">Explore Careers</Button></Link>
					</div>
				</div>
			</section>

			<section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
				<FeatureCard title="Career Guidance" desc="AI-matching with O*NET database" icon="🎯" />
				<FeatureCard title="College Recommendations" desc="Cutoffs + performance based" icon="🏫" />
				<FeatureCard title="Psychometric Analysis" desc="32-question comprehensive assessment" icon="📊" />
				<FeatureCard title="Predictive Insights" desc="Career change & success prediction" icon="🔮" />
			</section>

			<section>
				<h2 className="text-xl font-semibold mb-3 text-text-primary">Navigate</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
					{links.map(link => (
						<Link key={link.to} to={link.to}>
							<Button className="w-full" variant="secondary">{link.label}</Button>
						</Link>
					))}
				</div>
			</section>
		</div>
	)
}


