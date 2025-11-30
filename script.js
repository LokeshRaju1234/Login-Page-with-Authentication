import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  OAuthProvider,
  updateProfile,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBXQAIzBwDgmC2DLSSy-e-wVHJFmcXHWOk",
  authDomain: "login-page-46302.firebaseapp.com",
  projectId: "login-page-46302",
  appId: "1:1044226330086:web:1786d2fcc8691e1f939a27"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

function emailsignup()
{
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    createUserWithEmailAndPassword(auth, email, password)
    .then(res => {
        updateProfile(auth.currentUser,{ displayName: name });
        alert("Account Created successfully");
        window.location.href = "dashboard.html";
    })
    .catch(err =>alert(err.message));
}

function emaillogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    signInWithEmailAndPassword(auth, email, password)
    .then(res => {
        alert("Login successful");
        window.location.href = "dashboard.html";
    })
    .catch(err => alert(err.message));
}

function googlelogin() {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
  .then(() => 
    window.location.href = "dashboard.html")
  .catch(err => alert(err.message));
}

function metalogin() {
  const provider = new FacebookAuthProvider();
  signInWithPopup(auth, provider)
  .then(() =>
    window.location.href = "dashboard.html")
  .catch(err => alert(err.message));
}

function applelogin() {
  const provider = new OAuthProvider('apple.com');
  signInWithPopup(auth, provider)
  .then(() => 
    window.location.href = "dashboard.html")
  .catch(err => alert(err.message));
}

function logout() {
  signOut(auth)
    .then(() => {
      alert("Logged out successfully");
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert("Error logging out: " + error.message);
    });
}


window.emailsignup = emailsignup;
window.emaillogin = emaillogin;
window.googlelogin = googlelogin;
window.metalogin = metalogin;
window.applelogin = applelogin;
window.logout = logout;

