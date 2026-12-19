# Firebase Hosting

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCKqdWKj-ca-feC6570Sk6Hw5nCEcNZoao",
  authDomain: "quiz-test-app-feb68.firebaseapp.com",
  projectId: "quiz-test-app-feb68",
  storageBucket: "quiz-test-app-feb68.firebasestorage.app",
  messagingSenderId: "646523179398",
  appId: "1:646523179398:web:fbfc8b3669ffae4d27dc07",
  measurementId: "G-EXHBJ8K83J"
};


# Firestore Security Rule Section

rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /registrations/{registrationId} {

      // Allow participants to submit registrations
      allow create: if
        request.resource.data.keys().hasAll([
          'fullName',
          'email',
          'university',
          'session',
          'createdAt'
        ])
        && request.resource.data.keys().hasOnly([
          'fullName',
          'email',
          'university',
          'session',
          'createdAt'
        ])
        && request.resource.data.fullName is string
        && request.resource.data.email is string
        && request.resource.data.university is string
        && request.resource.data.session is string
        && request.resource.data.createdAt == request.time;

      // Restrict other operations
      allow read, update, delete: if false;
    }
  }
}


# Create New User (app.js)

// Create a new user account
const signupButton = document.querySelector("#signup-button");

signupButton.addEventListener("click", async () => {
  const email = document.querySelector("#auth-email").value.trim();
  const password = document.querySelector("#auth-password").value;
  const authMessage = document.querySelector("#auth-message");

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    authMessage.textContent = "Account created successfully!";
    console.log("New user:", userCredential.user.uid);

  } catch (error) {
    authMessage.textContent = error.message;
  }
});


# Sign in User (app.js)

// Sign in an existing user
const loginButton = document.querySelector("#login-button");

loginButton.addEventListener("click", async () => {
  const email = document.querySelector("#auth-email").value.trim();
  const password = document.querySelector("#auth-password").value;
  const authMessage = document.querySelector("#auth-message");

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    authMessage.textContent = "Signed in successfully!";
    console.log("Logged-in user:", userCredential.user.uid);

  } catch (error) {
    authMessage.textContent = error.message;
  }
});


# Firestore Security Rule Section (With Validation)

rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /registrations/{registrationId} {

      // Allow authenticated participants to submit registrations
      allow create: if request.auth != null
        && request.resource.data.keys().hasAll([
          'fullName',
          'email',
          'university',
          'session',
          'createdAt'
        ])
        && request.resource.data.keys().hasOnly([
          'fullName',
          'email',
          'university',
          'session',
          'createdAt'
        ])
        && request.resource.data.fullName is string
        && request.resource.data.email is string
        && request.resource.data.university is string
        && request.resource.data.session is string
        && request.resource.data.createdAt == request.time;

      // Restrict other operations
      allow read, update, delete: if false;
    }
  }
}