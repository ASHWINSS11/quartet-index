const canvas = document.getElementById('pie-chart');
const ctx = canvas.getContext('2d');

const data = [
    { label: 'Fruits', value: 30 },
    { label: 'Vegetables', value: 20 },
    { label: 'Protein', value: 20 },
    { label: 'Carbohydrates', value: 30 },
];

// New colors
const colors = ['#FF6347', '#4682B4', '#FFD700', '#32CD32']; // Tomato, SteelBlue, Gold, LimeGreen
const totalValue = data.reduce((sum, item) => sum + item.value, 0); // Calculate total value

ctx.beginPath();
ctx.arc(200, 200, 150, 0, 2 * Math.PI);
ctx.fillStyle = '#fff';
ctx.fill();

data.forEach((item, index) => {
    ctx.fillStyle = colors[index];
    ctx.beginPath();
    const startAngle = (index * 2 * Math.PI) / data.length;
    const endAngle = ((index + 1) * 2 * Math.PI) / data.length;
    ctx.arc(200, 200, 150, startAngle, endAngle);
    ctx.fill();
});

// Add labels and percentages
ctx.font = '16px Arial';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';

data.forEach((item, index) => {
    const angle = (index * 2 * Math.PI) / data.length + (Math.PI / data.length) / 2; // Center the text
    const x = 200 + (150 - 30) * Math.cos(angle); // Adjust x position
    const y = 200 + (150 - 30) * Math.sin(angle); // Adjust y position

    const percentage = ((item.value / totalValue) * 100).toFixed(1); // Calculate percentage
    ctx.fillStyle = colors[index];
    ctx.fillText(`${item.label}: ${item.value} (${percentage}%)`, x, y);
});
