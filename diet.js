function getDietPlan(bmi, age, gender) {
    // Calculate daily caloric needs based on BMI, age, and gender
    let dailyCalories;
    if (gender === 'male') {
        dailyCalories = 66 + (6.2 * weight) + (12.7 * height) - (6.8 * age);
    } else {
        dailyCalories = 655 + (4.35 * weight) + (4.7 * height) - (4.7 * age);
    }

    // Determine macronutrient ratios based on BMI
    let carbs, protein, fat;
    if (bmi < 18.5) {
        carbs = 55;
        protein = 25;
        fat = 20;
    } else if (bmi < 25) {
        carbs = 50;
        protein = 30;
        fat = 20;
    } else {
        carbs = 45;
        protein = 35;
        fat = 20;
    }

    // Generate diet plan
    const dietPlan = [];
    for (let i = 0; i < 7; i++) {
        const day = {
            breakfast: {
                food: 'Oatmeal with fruit',
                calories: 300,
                carbs: 40,
                protein: 10,
                fat: 10
            },
            lunch: {
                food: 'Grilled chicken with vegetables',
                calories: 400,
                carbs: 20,
                protein: 40,
                fat: 10
            },
            dinner: {
                food: 'Salmon with quinoa and broccoli',
                calories: 500,
                carbs: 30,
                protein: 50,
                fat: 20
            }
        };
        dietPlan.push(day);
    }

    return dietPlan;
}