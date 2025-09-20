export default function ResultCard({ title, children, footer }) {
	return (
		<div className="bg-white rounded-lg shadow-sm border p-4">
			{title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
			<div className="text-sm text-gray-700">{children}</div>
			{footer && <div className="mt-3 text-xs text-gray-500">{footer}</div>}
		</div>
	)
}


