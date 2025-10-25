import React, { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { motion } from "framer-motion";

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen  text-white">
        <p className="text-xl">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen  flex justify-center items-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-600 text-white rounded-2xl shadow-lg p-8 w-full max-w-md"
      >
        {/* Profile Picture */}
        <div className="flex flex-col items-center">
          <img
            src={user.photoURL}
            alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-blue-500 shadow-md mb-4"
          />
          <h2 className="text-2xl font-semibold">{user.displayName}</h2>
          <p className="text-gray-400 text-sm mt-1">{user.email}</p>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-6"></div>

        {/* Profile Info */}
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-400">UID:</span>
            <span className="text-sm break-all">{user.uid}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">Email Verified:</span>
            <span
              className={`font-medium ${
                user.emailVerified ? "text-green-400" : "text-red-400"
              }`}
            >
              {user.emailVerified ? "Yes" : "No"}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">Account Created:</span>
            <span className="text-sm">
              {new Date(user.metadata.creationTime).toLocaleDateString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">Last Login:</span>
            <span className="text-sm">
              {new Date(user.metadata.lastSignInTime).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Logout Button */}
        <div className="mt-8 text-center">
          <button className="btn bg-blue-500 hover:bg-blue-600 text-white border-none w-full">
            Update
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
