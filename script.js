const lessons = {
sit: {
title: "Teach Your Dog to Sit",
intro: "Sit is a great first command. It helps your dog learn focus and patience.",
steps: [
"Hold a small treat close to your dog's nose.",
"Slowly move the treat upward and slightly backward.",
"As your dog's head follows the treat, their bottom should naturally lower.",
"Once your dog sits, say 'Sit' and reward them.",
"Repeat for a few minutes and practice regularly."
],
tip: "Keep training sessions short and positive. Always reward progress!"
},

stay: {
title: "Teach Your Dog to Stay",
intro: "Stay teaches your dog to remain in one place until you give another command.",
steps: [
"Ask your dog to sit.",
"Hold your hand up with your palm facing your dog.",
"Say 'Stay' in a calm, clear voice.",
"Take one small step backward.",
"If your dog stays, return and reward them.",
"Gradually increase the distance and time."
],
tip: "Start with just a few seconds. Be patient and build up slowly."
},

come: {
title: "Teach Your Dog to Come",
intro: "Come is an important command that helps your dog return to you when called.",
steps: [
"Start in a quiet, safe area.",
"Get down to your dog's level.",
"Say your dog's name followed by 'Come!' in a happy voice.",
"Encourage your dog toward you with an inviting gesture.",
"When your dog reaches you, reward them with praise or a treat.",
"Practice from gradually greater distances."
],
tip: "Make coming to you a positive experience. Never punish your dog for returning."
},

leash: {
title: "Leash Walking Basics",
intro: "Help your dog become comfortable walking beside you without pulling.",
steps: [
"Let your dog become familiar with their leash and harness.",
"Start practicing indoors or in a quiet area.",
"Hold the leash comfortably without pulling.",
"Reward your dog when they walk beside you.",
"If your dog pulls, pause and wait for the leash to loosen.",
"Continue practicing with short, positive walks."
],
tip: "Consistency is key. Reward calm walking and take breaks when needed."
}
};

let currentLesson = null;

// Open a training lesson
function showLesson(lessonId) {
const lesson = lessons[lessonId];

if (!lesson) return;

currentLesson = lessonId;

document.getElementById("modal-title").textContent = lesson.title;
document.getElementById("modal-intro").textContent = lesson.intro;
document.getElementById("modal-tip").textContent = "Training Tip: " + lesson.tip;

const stepsList = document.getElementById("modal-steps");
stepsList.innerHTML = "";

lesson.steps.forEach(function(step) {
const listItem = document.createElement("li");
listItem.textContent = step;
stepsList.appendChild(listItem);
});

const completeButton = document.getElementById("complete-lesson");
const completed = getCompletedLessons();

completeButton.textContent = completed.includes(lessonId)
? "Lesson Completed ✓"
: "Mark Lesson Complete";

document.getElementById("lesson-modal").classList.add("active");
document.getElementById("lesson-modal").setAttribute("aria-hidden", "false");
}

// Close lesson window
function closeLesson() {
document.getElementById("lesson-modal").classList.remove("active");
document.getElementById("lesson-modal").setAttribute("aria-hidden", "true");
currentLesson = null;
}

// Get completed lessons from browser storage
function getCompletedLessons() {
try {
return JSON.parse(localStorage.getItem("petpathCompletedLessons")) || [];
} catch (error) {
return [];
}
}

// Mark current lesson complete
function completeLesson() {
if (!currentLesson) return;

const completed = getCompletedLessons();

if (!completed.includes(currentLesson)) {
completed.push(currentLesson);
localStorage.setItem("petpathCompletedLessons", JSON.stringify(completed));
}

updateProgress();

document.getElementById("complete-lesson").textContent = "Lesson Completed ✓";
}

// Update progress tracker
function updateProgress() {
const completed = getCompletedLessons();
const count = completed.length;
const percentage = (count / 4) * 100;

document.getElementById("completed-count").textContent = count;
document.getElementById("progress-fill").style.width = percentage + "%";

const message = document.getElementById("progress-message");

if (count === 0) {
message.textContent = "Your training journey starts here!";
} else if (count < 4) {
message.textContent = "Great job! Keep practicing and learning together.";
} else {
message.textContent = "Amazing work! You've completed all four beginner lessons!";
}

const completedContainer = document.getElementById("completed-lessons");
completedContainer.innerHTML = "";

completed.forEach(function(lessonId) {
if (lessons[lessonId]) {
const item = document.createElement("p");
item.textContent = "✓ " + lessons[lessonId].title;
completedContainer.appendChild(item);
}
});
}

// Reset training progress
function resetProgress() {
const confirmed = confirm("Are you sure you want to reset your training progress?");

if (!confirmed) return;

localStorage.removeItem("petpathCompletedLessons");
updateProgress();
}

// Save dog profile
function saveDogProfile(event) {
event.preventDefault();

const dog = {
name: document.getElementById("dog-name").value.trim(),
breed: document.getElementById("dog-breed").value.trim(),
age: document.getElementById("dog-age").value.trim()
};

if (!dog.name) return;

localStorage.setItem("petpathDogProfile", JSON.stringify(dog));

document.getElementById("profile-message").textContent =
"Your dog's profile has been saved!";
}

// Load saved dog profile
function loadDogProfile() {
try {
const savedDog = JSON.parse(localStorage.getItem("petpathDogProfile"));

if (savedDog) {
document.getElementById("dog-name").value = savedDog.name || "";
document.getElementById("dog-breed").value = savedDog.breed || "";
document.getElementById("dog-age").value = savedDog.age || "";
document.getElementById("profile-message").textContent =
"Welcome back! Your dog's profile is saved.";
}
} catch (error) {
console.log("No saved dog profile found.");
}
}

// Set up website interactions
document.addEventListener("DOMContentLoaded", function() {
document.getElementById("complete-lesson").addEventListener("click", completeLesson);

document.getElementById("reset-progress").addEventListener("click", resetProgress);

document.getElementById("dog-form").addEventListener("submit", saveDogProfile);

document.getElementById("lesson-modal").addEventListener("click", function(event) {
if (event.target.id === "lesson-modal") {
closeLesson();
}
});

document.addEventListener("keydown", function(event) {
if (event.key === "Escape") {
closeLesson();
}
});

updateProgress();
loadDogProfile();
});