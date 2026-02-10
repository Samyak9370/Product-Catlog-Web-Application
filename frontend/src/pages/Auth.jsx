import { SignIn, SignUp } from "@clerk/clerk-react";
import { useState } from "react";

const Auth = () => {
  const [showSignUp, setShowSignUp] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-900 relative">
      {showSignUp ? <SignUp /> : <SignIn />}

      <button
        onClick={() => setShowSignUp(!showSignUp)}
        className="absolute bottom-10 text-white underline"
      >
        {showSignUp
          ? "Already have an account? Sign In"
          : "Don't have an account? Sign Up"}
      </button>
    </div>
  );
};

export default Auth;
