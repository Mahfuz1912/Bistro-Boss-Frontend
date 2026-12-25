import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  GithubAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../fireBase/FireBaseConfig";
import { toast } from "react-toastify";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import { authContext as AuthContext } from "./AuthContext";

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const axiosPublic = useAxiosPublic();

  // Register with email and password
  const handleRegister = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        setUser(userCredential.user);
        toast.success("Registration successful!");
        return userCredential;
      })
      .catch((error) => {
        const errorMessage = getFirebaseErrorMessage(error.code);
        toast.error(errorMessage);
        throw error;
      });
  };

  // Update user profile
  const updateUserProfile = (name, imgUrl) => {
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: imgUrl,
    });
  };

  // Login with email and password
  const handleLogin = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        toast.success("Login successful!");
        return userCredential;
      })
      .catch((error) => {
        const errorMessage = getFirebaseErrorMessage(error.code);
        toast.error(errorMessage);
        throw error;
      });
  };

  // Logout
  const handleLogout = () => {
    setLoading(true);
    return signOut(auth)
      .then(() => {
        toast.success("Logged out successfully!");
      })
      .catch((error) => {
        toast.error(error.message);
        throw error;
      });
  };

  // Login with Google
  const handleLoginWithGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider)
      .then((result) => {
        toast.success("Google login successful!");
        return result;
      })
      .catch((error) => {
        const errorMessage = getFirebaseErrorMessage(error.code);
        toast.error(errorMessage);
        throw error;
      });
  };

  // Login with GitHub
  const handleLoginWithGithub = () => {
    setLoading(true);
    return signInWithPopup(auth, githubProvider)
      .then((result) => {
        toast.success("GitHub login successful!");
        return result;
      })
      .catch((error) => {
        const errorMessage = getFirebaseErrorMessage(error.code);
        toast.error(errorMessage);
        throw error;
      });
  };

  // Password reset
  const handlePasswordReset = (email) => {
    return sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.success("Password reset email sent! Check your inbox.");
      })
      .catch((error) => {
        const errorMessage = getFirebaseErrorMessage(error.code);
        toast.error(errorMessage);
        throw error;
      });
  };

  // Helper function to get user-friendly error messages
  const getFirebaseErrorMessage = (errorCode) => {
    const errorMessages = {
      "auth/email-already-in-use": "This email is already registered.",
      "auth/invalid-email": "Invalid email address.",
      "auth/operation-not-allowed": "Operation not allowed.",
      "auth/weak-password": "Password is too weak.",
      "auth/user-disabled": "This account has been disabled.",
      "auth/user-not-found": "No account found with this email.",
      "auth/wrong-password": "Incorrect password.",
      "auth/invalid-credential": "Invalid email or password.",
      "auth/too-many-requests": "Too many attempts. Please try again later.",
      "auth/popup-closed-by-user": "Sign-in popup was closed.",
      "auth/account-exists-with-different-credential":
        "An account already exists with this email.",
    };
    return errorMessages[errorCode] || "An error occurred. Please try again.";
  };

  const authInfo = {
    user,
    loading,
    handleRegister,
    handleLogin,
    handleLogout,
    handleLoginWithGoogle,
    handleLoginWithGithub,
    handlePasswordReset,
    updateUserProfile,
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser?.email) {
        // Send Firebase ID token + email so server can verify token when firebase-admin is configured
        try {
          const idToken = await currentUser.getIdToken();
          const res = await axiosPublic.post("/jwt", {
            email: currentUser.email,
            idToken,
          });
          if (res.data?.token) {
            localStorage.setItem("access-token", res.data.token);
          }
        } catch (error) {
          console.error("Failed to fetch JWT token:", error);
          localStorage.removeItem("access-token");
        } finally {
          setLoading(false);
        }
      } else {
        localStorage.removeItem("access-token");
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [axiosPublic]);

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
