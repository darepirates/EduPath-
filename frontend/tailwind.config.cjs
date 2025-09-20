/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./index.html',
		'./src/**/*.{js,jsx,ts,tsx}',
	],
	theme: {
		extend: {
			colors: {
				background: {
					DEFAULT: '#0D0D0D',
					emphasis: '#1A1A1A',
				},
				accent: {
					blue: '#1E90FF',
					green: '#00C896',
					gold: '#FFD369',
				},
				text: {
					primary: '#F5F5F5',
					secondary: '#B0B0B0',
				},
			},
			fontFamily: {
				head: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui'],
				body: ['Inter', 'Roboto', 'ui-sans-serif', 'system-ui'],
				mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
			},
			boxShadow: {
				'glow-blue': '0 0 30px rgba(30, 144, 255, 0.35)',
				'glow-green': '0 0 30px rgba(0, 200, 150, 0.35)',
				'glow-gold': '0 0 30px rgba(255, 211, 105, 0.35)',
			},
			backdropBlur: {
				xs: '2px',
			},
			keyframes: {
				fadeIn: { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
				pulseGlow: { '0%, 100%': { boxShadow: '0 0 0 rgba(30,144,255,0.0)' }, '50%': { boxShadow: '0 0 40px rgba(30,144,255,0.5)' } },
				float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-6px)' } },
			},
			animation: {
				fadeIn: 'fadeIn 600ms ease-out both',
				pulseGlow: 'pulseGlow 2.5s ease-in-out infinite',
				float: 'float 6s ease-in-out infinite',
			},
		},
	},
	plugins: [],
}


