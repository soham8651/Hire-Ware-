import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  SignedIn,
  SignedOut,
  UserButton,
  SignIn,
  useUser,
} from "@clerk/clerk-react";
import { Button } from "./ui/button";
import { BriefcaseBusiness, Heart, PenBox } from "lucide-react";

const Header = () => {
  const [showSignIn, setShowSignIn] = useState(false);

  const [search, setSearch] = useSearchParams();
  const { user } = useUser();

  useEffect(() => {
    if (search.get("sign-in")) {
      setShowSignIn(true);
    }
  }, [search]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      setShowSignIn(false);
      setSearch({});
    }
  };

  return (
    <>
      <nav className="py-4 flex justify-between items-center bg-gradient-to-r from-blue-800 to-indigo-900 text-white shadow-lg sticky top-0 z-50 px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 hover:scale-105 transition-transform">
          <img
            src="/logo.png" // Replace with your Hireware logo path
            className="h-12 md:h-16 rounded-lg border-2 border-pink-200 shadow-md"
            alt="Hireware Logo"
          />
          <span className="text-xl md:text-2xl font-bold text-pink-200">Hireware</span>
        </Link>

        <div className="flex gap-4 md:gap-6 items-center">
          <SignedOut>
            <Button
              variant="outline"
              onClick={() => setShowSignIn(true)}
              className="border-pink-200 text-pink-200 hover:bg-pink-200 hover:text-gray-900 rounded-full px-4 py-2 transition-all shadow-md hover:shadow-lg"
            >
              Login
            </Button>
          </SignedOut>
          <SignedIn>
            {user?.unsafeMetadata?.role === "recruiter" && (
              <Link to="/post-job">
                <Button
                  variant="destructive"
                  className="rounded-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white shadow-md hover:shadow-lg transition-all"
                >
                  <PenBox size={20} className="mr-2" />
                  Post a Job
                </Button>
              </Link>
            )}
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10 rounded-full border-2 border-pink-200",
                },
              }}
              className="hover:scale-105 transition-transform"
            >
              <UserButton.MenuItems className="bg-white rounded-xl shadow-lg p-2">
                <UserButton.Link
                  label="My Jobs"
                  labelIcon={<BriefcaseBusiness size={15} />}
                  href="/my-jobs"
                  className="hover:bg-gray-100 p-2 rounded"
                />
                <UserButton.Link
                  label="Saved Jobs"
                  labelIcon={<Heart size={15} />}
                  href="/saved-jobs"
                  className="hover:bg-gray-100 p-2 rounded"
                />
                <UserButton.Action label="manageAccount" className="hover:bg-gray-100 p-2 rounded" />
              </UserButton.MenuItems>
            </UserButton>
          </SignedIn>
        </div>
      </nav>

      {showSignIn && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm"
          onClick={handleOverlayClick}
        >
          <SignIn
            signUpForceRedirectUrl="/onboarding"
            fallbackRedirectUrl="/onboarding"
            className="w-full max-w-md"
          />
        </div>
      )}
    </>
  );
};

export default Header;