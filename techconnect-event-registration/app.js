// 1. Replace the placeholder values below with your Firebase web app configuration.
// Find it in Firebase Console > Project settings > General > Your apps > SDK setup and configuration.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID"
};

// Initialize Firebase and Firestore.
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const form = document.querySelector("#registration-form");
const submitButton = document.querySelector("#submit-button");
const formMessage = document.querySelector("#form-message");
const successPanel = document.querySelector("#success-panel");
const formHeading = document.querySelector(".form-heading");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const registration = {
    fullName: String(formData.get("fullName")).trim(),
    email: String(formData.get("email")).trim().toLowerCase(),
    university: String(formData.get("university")).trim(),
    session: String(formData.get("session")),
    createdAt: serverTimestamp()
  };

  if (!registration.fullName || !registration.email || !registration.university) {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  submitButton.disabled = true;
  submitButton.querySelector(".button-label").textContent = "Submitting...";

  try {
    // Each successful submission creates one document in the "registrations" collection.
    await addDoc(collection(db, "registrations"), registration);
    form.reset();
    form.hidden = true;
    formHeading.hidden = true;
    successPanel.hidden = false;
  } catch (error) {
    console.error("Registration submission failed:", error);
    formMessage.textContent =
      "We couldn't submit your registration. Please check your connection or try again.";
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector(".button-label").textContent = "Submit registration";
  }
});

document.querySelector("#register-another").addEventListener("click", () => {
  successPanel.hidden = true;
  formHeading.hidden = false;
  form.hidden = false;
});
