console.log("Script loaded successfully.");

// Training lesson information
const lessons = {
sit: {
title: "How to Teach Sit",
description: "Help your dog learn to sit using positive reinforcement and patience.",
steps: [
"Hold a small treat close to your dog's nose.",
"Slowly move the treat above your dog's head.",
"As your dog sits, say 'Sit' and give the treat.",
"Repeat the exercise in short practice sessions."
]
},

stay: {
title: "How to Teach Stay",
description: "Teach your dog to remain in one place until you give another command.",
steps: [
"Ask your dog to sit.",
"Hold your hand up and say 'Stay'.",
"Take one small step backward.",
"If your dog stays, return and reward them.",
"Gradually increase the distance and time."
]
},

come: {
title: "How to Teach Come",
description: "Help your dog learn to come to you when called.",
steps: [
"Start in a quiet, distraction-free area.",
"Say your dog's name followed by 'Come'.",
"Encourage your dog to walk toward you.",
"Reward your dog when they reach you.",
"Practice regularly using a happy, encouraging voice."
]
},

leash: {
title: "How to Teach Leash Walking",
description: "Practice walking together calmly while keeping the leash loose.",
steps: [
"Attach a comfortable leash to your dog's collar or harness.",
"Start walking in a quiet area.",
"Reward your dog when they walk beside you.",
"If your dog pulls, pause and wait for the leash to loosen.",
"Continue practicing with patience."
]
}
};

// Track completed lessons
let completedLessons = JSON.parse(
localStorage.getItem("petPathCompletedLessons") || "[]"
);

let currentLesson = null;

// Display a selected training lesson
function showLesson(lessonName) {
const lesson = lessons[lessonName];

if (!lesson) return;

currentLesson = lessonName;

document.getElementById("lesson-title").textContent = lesson.title;
document.getElementById("lesson-description").textContent = lesson.description;

const stepsList = document.getElementById("lesson-steps");
stepsList.innerHTML = "";

lesson.steps.forEach(function(step) {
const item = document.createElement("li");
item.textContent = step;
stepsList.appendChild(item);
});

const completeButton = document.getElementById("complete-lesson");

if (completedLessons.includes(lessonName)) {
completeButton.textContent = "Completed ✓";
completeButton.disabled = true;
} else {
completeButton.textContent = "Mark as Complete";
completeButton.disabled = false;
}

document.getElementById("lesson-details").hidden = false;
document.getElementById("lesson-details").scrollIntoView({
behavior: "smooth",
block: "center"
});
}

// Close lesson details
function closeLesson() {
document.getElementById("lesson-details").hidden = true;
currentLesson = null;
}

// Mark a lesson as completed
function completeLesson() {
if (!currentLesson || completedLessons.includes(currentLesson)) {
return;
}

completedLessons.push(currentLesson);

localStorage.setItem(
"petPathCompletedLessons",
JSON.stringify(completedLessons)
);

updateProgress();

const completeButton = document.getElementById("complete-lesson");
completeButton.textContent = "Completed ✓";
completeButton.disabled = true;
}

// Update the progress tracker
function updateProgress() {
const totalLessons = Object.keys(lessons).length;
const completedCount = completedLessons.length;
const percentage = (completedCount / totalLessons) * 100;

document.getElementById("progress-count").textContent =
`${completedCount} of ${totalLessons} lessons completed`;

document.getElementById("progress-fill").style.width =
`${percentage}%`;

const message = document.getElementById("progress-message");

if (completedCount === 0) {
message.textContent = "Your training journey starts here!";
} else if (completedCount < totalLessons) {
message.textContent = "Great job! Keep practicing with your dog.";
} else {
message.textContent = "Amazing work! You've completed all the lessons! 🐾";
}
}

// Save the dog's profile
document.getElementById("dog-form").addEventListener("submit", function(event) {
event.preventDefault();

const dog = {
name: document.getElementById("dog-name").value.trim(),
breed: document.getElementById("dog-breed").value.trim(),
age: document.getElementById("dog-age").value.trim()
};

localStorage.setItem("petPathDogProfile", JSON.stringify(dog));

displayDogProfile(dog);
});

// Display the saved dog profile
function displayDogProfile(dog) {
const profile = document.getElementById("dog-profile");

profile.innerHTML = "";

const heading = document.createElement("h3");
heading.textContent = `Meet ${dog.name}!`;

const breed = document.createElement("p");
breed.textContent = `Breed: ${dog.breed || "Not provided"}`;

const age = document.createElement("p");
age.textContent = `Age: ${dog.age || "Not provided"}`;

profile.appendChild(heading);
profile.appendChild(breed);
profile.appendChild(age);
}

// Load saved information when the page opens
function loadSavedInformation() {
const savedDog = localStorage.getItem("petPathDogProfile");

if (savedDog) {
const dog = JSON.parse(savedDog);

document.getElementById("dog-name").value = dog.name;
document.getElementById("dog-breed").value = dog.breed;
document.getElementById("dog-age").value = dog.age;

displayDogProfile(dog);
}

updateProgress();
}

loadSavedInformation();