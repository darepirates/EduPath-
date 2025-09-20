export default function InputField({ label, value, onChange, placeholder = '', type = 'text' }) {
	const id = label?.toLowerCase().replace(/\s+/g, '-') || 'input'
	return (
		<label className="block">
			<span className="block text-sm font-medium text-gray-700">{label}</span>
			<input
				id={id}
				type={type}
				value={value}
				onChange={e => onChange(e.target.value)}
				placeholder={placeholder}
				className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
			/>
		</label>
	)
}


