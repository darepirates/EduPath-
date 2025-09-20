export default function Button({ children, onClick, type = 'button', variant = 'primary', className = '' }) {
	const base = 'inline-flex items-center justify-center px-5 py-2.5 rounded-md text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-0'
	const variants = {
		primary: 'text-white bg-accent-blue/90 hover:bg-accent-blue shadow-glow-blue',
		secondary: 'text-text-primary bg-white/10 hover:bg-white/15 border border-white/10',
		green: 'text-white bg-accent-green/90 hover:bg-accent-green shadow-glow-green',
	}
	return (
		<button type={type} onClick={onClick} className={`${base} ${variants[variant] || variants.primary} ${className}`}>
			{children}
		</button>
	)
}


