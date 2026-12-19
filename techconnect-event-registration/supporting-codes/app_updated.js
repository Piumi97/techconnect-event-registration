
// 1. Import Firebase SDKs.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

// 2. Firebase configuration.
const firebaseConfig = {
  apiKey: "AIzaSyBDM_A4TM8DKNjtHQ_zqG_IWUjgNA_6aaM",
  authDomain: "techconnect-event-registration.firebaseapp.com",
  projectId: "techconnect-event-registration",
  storageBucket: "techconnect-event-registration.firebasestorage.app",
  messagingSenderId: "856383397318",
  appId: "1:856383397318:web:6c06b8225b53ab3e4726c7",
  measurementId: "G-6MQCXXCPD8"
};

// 3. Initialize Firebase services.
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// 4. Get HTML elements.
const authSection = document.querySelector("#auth-section");
const authEmail = document.querySelector("#auth-email");
const authPassword = document.querySelector("#auth-password");
const authMessage = document.querySelector("#auth-message");

const signupButton = document.querySelector("#signup-button");
const loginButton = document.querySelector("#login-button");
const logoutButton = document.querySelector("#logout-button");

const form = document.querySelector("#registration-form");
const submitButton = document.querySelector("#submit-button");
const formMessage = document.querySelector("#form-message");
const successPanel = document.querySelector("#success-panel");
const formHeading = document.querySelector("#registration-heading");

// 5. Create a new user account.
signupButton.addEventListener("click", async () => {
  const email = authEmail.value.trim();
  const password = authPassword.value;

  authMessage.textContent = "";

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    console.log("New user:", userCredential.user.uid);
    authMessage.textContent = "Account created successfully!";

  } catch (error) {
    console.error("Account creation failed:", error);
    authMessage.textContent = error.message;
  }
});

// 6. Sign in an existing user.
loginButton.addEventListener("click", async () => {
  const email = authEmail.value.trim();
  const password = authPassword.value;

  authMessage.textContent = "";

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    console.log("Logged-in user:", userCredential.user.uid);
    authMessage.textContent = "Signed in successfully!";

  } catch (error) {
    console.error("Sign-in failed:", error);
    authMessage.textContent = error.message;
  }
});

// 7. Sign out the current user.
logoutButton.addEventListener("click", async () => {
  try {
    await signOut(auth);
    console.log("User signed out successfully.");

  } catch (error) {
    console.error("Sign-out failed:", error);
  }
});

// 8. Monitor the user's authentication state.
onAuthStateChanged(auth, (user) => {
  if (user) {
    // Show registration form when the user is signed in.
    authSection.hidden = true;
    formHeading.hidden = false;
    form.hidden = false;
    logoutButton.hidden = false;
    successPanel.hidden = true;

    console.log("User is signed in:", user.uid);

  } else {
    // Show authentication section when the user is signed out.
    authSection.hidden = false;
    formHeading.hidden = true;
    form.hidden = true;
    logoutButton.hidden = true;
    successPanel.hidden = true;

    console.log("No user is signed in.");
  }
});

// 9. Submit event registration to Firestore.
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

  if (
    !registration.fullName ||
    !registration.email ||
    !registration.university
  ) {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  submitButton.disabled = true;
  submitButton.querySelector(".button-label").textContent = "Submitting...";

  try {
    // Save registration as a new document in Firestore.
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
    submitButton.querySelector(".button-label").textContent =
      "Submit registration";
  }
});

// 10. Allow another registration.
document.querySelector("#register-another").addEventListener("click", () => {
  successPanel.hidden = true;
  formHeading.hidden = false;
  form.hidden = false;
});
