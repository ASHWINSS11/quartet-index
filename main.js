function calculateBMI() {
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');

    const weight = parseFloat(weightInput.value);
    const heightInCm = parseFloat(heightInput.value);

    if (isNaN(weight) || isNaN(heightInCm) || weight <= 0 || heightInCm <= 0) {
        alert('Please enter valid weight and height.');
        return;
    }

    const heightInMeters = heightInCm / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    let bmiCategory = '';
    if (bmi < 18.5) {
        bmiCategory = 'Underweight';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        bmiCategory = 'Normal weight';
    } else if (bmi >= 25 && bmi < 29.9) {
        bmiCategory = 'Overweight';
    } else {
        bmiCategory = 'Obese';
    }

    // Redirect to the disease prediction page with BMI category as a parameter
    window.location.href = `diseasePrediction.html?bmiCategory=${encodeURIComponent(bmiCategory)}`;
}

// Make sure to export if using ES6 modules
export { calculateBMI };
