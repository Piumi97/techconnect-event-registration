# TechConnect – Firebase Event Registration Starter

A small event registration website for a Firebase workshop. It uses HTML, CSS and JavaScript, Cloud Firestore, and Firebase Hosting.

## Project files

- `index.html` – event landing page and registration form
- `styles.css` – responsive page styling
- `app.js` – Firebase initialization and Firestore form submission
- `firestore.rules` – rules that allow validated submissions but block public reads, edits and deletes

## Before you start

Install:
1. Visual Studio Code
2. Node.js LTS (includes npm)
3. Firebase CLI

Use a Google account to sign in to the [Firebase Console](https://console.firebase.google.com/).

## Setup in Firebase Console

1. Create a Firebase project.
2. Open Project settings > General.
3. Under Your apps, choose the Web app icon (`</>`) and register a web app.
4. Copy the Firebase configuration object.
5. In `app.js`, replace every `PASTE_...` placeholder in `firebaseConfig` with the values from your own Firebase web app.
6. In the Firebase Console, open Build > Firestore Database and create a database.
7. Open the Firestore Rules tab, replace the starter rules with the contents of `firestore.rules`, and publish the rules.

Important: Do not leave Firestore in test mode for a public demo. These rules permit only validated registration creation. They do not permit public reads, so inspect test submissions in the Firebase Console.

## Run the website locally

Because this project uses JavaScript modules, serve it through a local web server rather than opening `index.html` directly.

In VS Code, install the **Live Server** extension. Then right-click `index.html` and choose **Open with Live Server**.

Submit a test registration using fictional details. Check the browser developer console if something goes wrong.

## Deploy with Firebase Hosting

Open a terminal in this project folder and run:

```powershell
firebase.cmd login
firebase.cmd init hosting
```

During setup:
- Select the Firebase project you created.
- Set the public directory to `.` (a single dot).
- Configure as a single-page app: `No`.
- Do not overwrite `index.html` if asked.

Then deploy:

```powershell
firebase.cmd deploy --only hosting
```

Firebase will display the website URL after deployment.

## Important demo and privacy notes

- Use fictional information for workshop testing.
- Do not add a public page that lists registrations. The rules intentionally block public reads.
- The Firebase web configuration is not a password; Firestore security rules are essential to protect the data.
- This starter does not include spam prevention, email verification, duplicate-registration checks, or an administrator dashboard. For a real public event, add appropriate abuse protection and an authenticated admin workflow.
- Firebase plan quotas and current terms can change. Check the Firebase pricing page before the workshop.
