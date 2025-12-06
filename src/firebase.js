import { initializeApp } from "firebase/app";
import { 
  createUserWithEmailAndPassword, 
  getAuth, 
  signInWithEmailAndPassword,
  signOut } from "firebase/auth";
import { addDoc,
   collection,
    getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBa_SYi_qYDByoHXvHXw2tK5UI9eS94iAk",
  authDomain: "netflix-clone-41e4c.firebaseapp.com",
  projectId: "netflix-clone-41e4c",
  storageBucket: "netflix-clone-41e4c.firebasestorage.app",
  messagingSenderId: "283103012454",
  appId: "1:283103012454:web:6b0fc24caa45240936efa7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password );
    const user = res.user;
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(' '));
  }
}

const login = async (email, password)=>{
  try {
    signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(' '));

  }
}

const logout = () => {
  signOut(auth);
}

export { auth, db, signup, login, logout };