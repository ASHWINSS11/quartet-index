<?php 
session_start(); 
if(!isset($_SESSION['username'])){
    header("Location: login.html"); 
    exit(); 
} 
?>

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Quetelet Index</title>

<style>
body {
    background-image: url('bmibg.jpg');
    background-size: cover;
    background-position: center;
    font-family: 'Poppins', sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
    color: #333;
    animation: backgroundFade 3s infinite alternate ease-in-out;
}

@keyframes backgroundFade {
    from { filter: brightness(0.9); }
    to { filter: brightness(1.1); }
}

.container {
    background: rgba(255, 255, 255, 0.85);
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
    text-align: center;
    max-width: 500px;
    width: 100%;
    backdrop-filter: blur(8px);
    animation: slideIn 0.8s ease-in-out;
}

@keyframes slideIn {
    from {
        transform: translateY(50px);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

h1 {
    margin-bottom: 20px;
    color: #7b68ee;
    font-size: 2.5rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 2px;
}

img {
    margin-bottom: 20px;
    border-radius: 10px;
    box-shadow: 0 15px 25px rgba(0, 0, 0, 0.15);
    transition: transform 0.4s ease, box-shadow 0.4s ease;
}

img:hover {
    transform: scale(1.08);
    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.25);
}

form {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
}

label {
    font-size: 1.2rem;
    margin: 15px 0 5px 0;
    color: #555;
}

input[type="number"] {
    width: 100%;
    padding: 14px;
    margin: 10px 0;
    border-radius: 12px;
    border: 1px solid #ddd;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    font-size: 1.1rem;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

input[type="number"]:focus {
    border-color: #4a90e2;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    outline: none;
}

button {
    padding: 12px 30px;
    margin-top: 15px;
    border: none;
    border-radius: 50px;
    background: linear-gradient(135deg, #4a90e2, #7b68ee);
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    font-weight: 600;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
    transition: background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}

button:hover {
    background: linear-gradient(135deg, #4a90e2, #00c853);
    transform: translateY(-3px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.25);
}
</style>
</head>

<body>

<div class="container">
    <h1>Quetelet Index</h1>
    <img src="disimg.jpeg" alt="Healthy Lifestyle Image" width="300">

    <form id="bmiForm">
        <label for="weight">Weight (kg):</label>
        <input type="number" id="weight" name="weight" step="any" required>

        <label for="height">Height (cm):</label>
        <input type="number" id="height" name="height" step="any" required>

        <button type="button" onclick="calculateBMI()">Calculate BMI</button>
    </form>
</div>

<script>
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

    saveBmiToHistory(weight, heightInCm, bmi.toFixed(2), bmiCategory);

    // FIXED REDIRECT LINE
    window.location.href = `diseasePrediction.html?bmiCategory=${encodeURIComponent(bmiCategory)}`;
}

function saveBmiToHistory(weight, height, bmi, category) {
    const bmiHistory = JSON.parse(localStorage.getItem('bmiHistory')) || [];

    const newEntry = {
        date: new Date().toLocaleDateString(),
        weight: weight,
        height: height,
        bmi: bmi,
        category: category
    };

    bmiHistory.push(newEntry);

    localStorage.setItem('bmiHistory', JSON.stringify(bmiHistory));
}
</script>

</body>
</html>
