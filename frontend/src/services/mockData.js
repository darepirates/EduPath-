const mock = {
	quiz: { category: 'Science/Engineering', confidence: 0.85, rationale: 'Based on your responses, you show strong analytical thinking and problem-solving skills typical of Science/Engineering fields.' },
	careers: [
		{ title: 'Data Scientist', description: 'Analyze data and build models to derive insights and predictions.', score: 0.92, rationale: 'Semantic cosine score: 0.920' },
		{ title: 'Software Engineer', description: 'Build applications and systems for web, mobile, or cloud.', score: 0.88, rationale: 'Semantic cosine score: 0.880' },
		{ title: 'Mechanical Engineer', description: 'Design mechanical systems and products.', score: 0.85, rationale: 'Semantic cosine score: 0.850' },
	],
	colleges: [
		{ name: 'IIT Delhi', program: 'Engineering', location: 'Delhi', eligibility: 'High', disclaimer: 'Eligibility not verified — check official counselling portals.', rationale: 'Your marks (78) vs cutoff (75) => gap 3.0' },
		{ name: 'IISc Bangalore', program: 'Research/Science', location: 'Bangalore', eligibility: 'Medium', disclaimer: 'Eligibility not verified — check official counselling portals.', rationale: 'No cutoff data; using generic tier Medium' },
	],
	scholarships: [
		{ name: 'National Merit Scholarship', criteria: 'Above 85% in 12th', benefit: '₹50,000 per year' },
		{ name: 'STEM Excellence Grant', criteria: 'Top 10% in STEM Olympiads', benefit: '₹1,00,000 one-time' },
		{ name: 'Merit-Top-Institute', criteria: 'Marks >= 90%', benefit: 'Variable' },
	],
	materials: [
		{ subject: 'Mathematics', link: 'https://ndl.iitkgp.ac.in/search?query=mathematics' },
		{ subject: 'Computer Science', link: 'https://ndl.iitkgp.ac.in/search?query=computer%20science' },
		{ subject: 'Data Science', link: 'https://ndl.iitkgp.ac.in/search?query=data%20science' },
	],
	trends: [
		{ sector: 'AI/ML', growth: 'Fastest growing job sector in 2025', demand_score: 0.95 },
		{ sector: 'Healthcare', growth: 'High demand for nurses and doctors', demand_score: 0.88 },
		{ sector: 'Green Energy', growth: 'Rising investments in clean tech', demand_score: 0.82 },
	],
	psychometric_questions: [
		// Big Five Personality Questions
		{ id: 1, category: 'Openness', question: 'I enjoy exploring new ideas and concepts', type: 'big5' },
		{ id: 2, category: 'Openness', question: 'I have a vivid imagination', type: 'big5' },
		{ id: 3, category: 'Conscientiousness', question: 'I am always prepared for tasks and assignments', type: 'big5' },
		{ id: 4, category: 'Conscientiousness', question: 'I pay attention to details', type: 'big5' },
		{ id: 5, category: 'Extraversion', question: 'I feel comfortable around people', type: 'big5' },
		{ id: 6, category: 'Extraversion', question: 'I am the life of the party', type: 'big5' },
		{ id: 7, category: 'Agreeableness', question: 'I am interested in people', type: 'big5' },
		{ id: 8, category: 'Agreeableness', question: 'I feel others\' emotions', type: 'big5' },
		{ id: 9, category: 'Neuroticism', question: 'I get stressed out easily', type: 'big5' },
		{ id: 10, category: 'Neuroticism', question: 'I worry about things', type: 'big5' },
		// Career Interest Questions
		{ id: 11, category: 'Investigative', question: 'I enjoy solving complex problems', type: 'holland' },
		{ id: 12, category: 'Investigative', question: 'I like to analyze data and find patterns', type: 'holland' },
		{ id: 13, category: 'Artistic', question: 'I enjoy creative activities like writing or art', type: 'holland' },
		{ id: 14, category: 'Artistic', question: 'I appreciate beauty and aesthetics', type: 'holland' },
		{ id: 15, category: 'Social', question: 'I like helping others and working in teams', type: 'holland' },
		{ id: 16, category: 'Social', question: 'I enjoy teaching or mentoring others', type: 'holland' },
		{ id: 17, category: 'Enterprising', question: 'I like to lead and take charge', type: 'holland' },
		{ id: 18, category: 'Enterprising', question: 'I enjoy selling ideas or products', type: 'holland' },
		{ id: 19, category: 'Conventional', question: 'I prefer structured and organized work', type: 'holland' },
		{ id: 20, category: 'Conventional', question: 'I like following established procedures', type: 'holland' },
		// Learning Style Questions
		{ id: 21, category: 'Learning', question: 'I learn best through hands-on experience', type: 'learning' },
		{ id: 22, category: 'Learning', question: 'I prefer visual aids like diagrams and charts', type: 'learning' },
		{ id: 23, category: 'Learning', question: 'I learn well by reading and writing', type: 'learning' },
		{ id: 24, category: 'Learning', question: 'I learn best through discussion and collaboration', type: 'learning' },
		// Work Environment Questions
		{ id: 25, category: 'Environment', question: 'I prefer working independently', type: 'environment' },
		{ id: 26, category: 'Environment', question: 'I thrive in fast-paced environments', type: 'environment' },
		{ id: 27, category: 'Environment', question: 'I prefer a quiet, focused work environment', type: 'environment' },
		{ id: 28, category: 'Environment', question: 'I enjoy working with technology', type: 'environment' },
		// Values Questions
		{ id: 29, category: 'Values', question: 'Job security is very important to me', type: 'values' },
		{ id: 30, category: 'Values', question: 'I want a job that makes a positive impact', type: 'values' },
		{ id: 31, category: 'Values', question: 'I prioritize work-life balance', type: 'values' },
		{ id: 32, category: 'Values', question: 'I want opportunities for career advancement', type: 'values' },
	],
}

export default mock


