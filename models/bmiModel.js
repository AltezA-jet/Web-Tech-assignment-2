function calculateBMI(weight, height) {
  const bmi = weight / (height * height);

  let category;
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal weight";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";

  return { bmi: Number(bmi.toFixed(2)), category };
}

module.exports = calculateBMI;
