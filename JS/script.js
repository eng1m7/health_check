// contact.js

document.addEventListener("DOMContentLoaded", () => {

  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      gender: document.getElementById("gender").value,
      mobile: document.getElementById("mobile").value,
      dob: document.getElementById("dob").value,
      email: document.getElementById("email").value,
      language: document.getElementById("language").value,
      message: document.getElementById("message").value
    };

    try {

      const response = await fetch("http://localhost:3000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (result.error) {
        alert(result.error);
      } else {
        alert(result.message);
        contactForm.reset();
      }

    } catch (error) {
      console.error("Error:", error);
      alert("Server error");
    }

  });

});

// healthcheck.js

document.addEventListener("DOMContentLoaded", () => {

  const healthForm = document.getElementById("healthForm");

  healthForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const activityMap = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725
    };

    const data = {
      gender: document.querySelector('input[name="gender"]:checked').value,
      age: document.getElementById("age").value,
      weight: document.getElementById("weight").value,
      height: document.getElementById("height").value,
      activity: activityMap[document.getElementById("activity").value]
    };

    try {

      const response = await fetch("http://localhost:3000/calculate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (result.error) {
        alert(result.error);
      } else {

        alert(
          `BMI: ${result.bmi}\nCalories: ${result.calories}`
        );

        healthForm.reset();
      }

    } catch (error) {
      console.error("Error:", error);
      alert("Server error");
    }

  });

});
