function getDiseasePrediction(bmiCategory) {
    let diseasePrediction = {};
    let dietAndExercise = {};

    switch (bmiCategory) {
        case 'Underweight':
            diseasePrediction = {
                riskLevel: 'Low',
                diseases: ['Osteoporosis', 'Anemia'],
                advice: 'Gain weight and maintain a healthy diet.'
            };
            dietAndExercise = {
                diet: [
                    'Include more healthy fats: nuts, avocados, and full-fat dairy products',
                    'Eat more protein-rich foods: eggs, lean meats, and legumes',
                    'Consume calorie-dense foods like whole grains and starchy vegetables'
                ],
                exercises: [
                    'Strength training exercises to build muscle mass',
                    'Light cardio like walking or cycling'
                ]
            };
            break;
        case 'Normal weight':
            diseasePrediction = {
                riskLevel: 'Medium',
                diseases: ['Less Possibilities'],
                advice: 'Maintain a healthy diet and exercise regularly.'
            };
            dietAndExercise = {
                diet: [
                    'Focus on a balanced diet with fruits, vegetables, lean protein, and whole grains',
                    'Limit processed foods and sugary beverages',
                    'Stay hydrated with plenty of water'
                ],
                exercises: [
                    'Regular cardio like jogging, cycling, or swimming',
                    'Strength training at least twice a week'
                ]
            };
            break;
        case 'Overweight':
            diseasePrediction = {
                riskLevel: 'High',
                diseases: ['High Blood Pressure', 'Stroke'],
                advice: 'Lose weight and maintain a healthy diet.'
            };
            dietAndExercise = {
                diet: [
                    'Focus on portion control and reducing caloric intake',
                    'Include more fruits, vegetables, and lean proteins',
                    'Cut back on sugary snacks and processed foods'
                ],
                exercises: [
                    'Incorporate daily cardio like brisk walking or swimming',
                    'Try high-intensity interval training (HIIT) for fat burning'
                ]
            };
            break;
        case 'Obese':
            diseasePrediction = {
                riskLevel: 'Very High',
                diseases: ['Cancer', 'Kidney Disease'],
                advice: 'Lose weight drastically and maintain a healthy diet.'
            };
            dietAndExercise = {
                diet: [
                    'Adopt a low-calorie, nutrient-rich diet',
                    'Avoid processed and junk food completely',
                    'Incorporate more vegetables, lean proteins, and healthy fats'
                ],
                exercises: [
                    'Low-impact exercises like swimming, cycling, and walking',
                    'Strength training to preserve muscle mass while losing fat'
                ]
            };
            break;
        default:
            diseasePrediction = {
                riskLevel: 'Unknown',
                diseases: [],
                advice: 'Please consult a doctor.'
            };
            dietAndExercise = {
                diet: ['Consult a dietitian for personalized advice'],
                exercises: ['Consult a trainer for appropriate exercise routines']
            };
    }

    return {
        diseasePrediction: diseasePrediction,
        dietAndExercise: dietAndExercise
    };
}
