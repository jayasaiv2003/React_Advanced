import React, { useRef, useEffect, useState } from "react";

const ProfileSettings = () => {
  // Tab references
  const profileTabRef = useRef();
  const securityTabRef = useRef();
  const notificationsTabRef = useRef();

  // Section references
  const profileSectionRef = useRef();
  const securitySectionRef = useRef();
  const notificationsSectionRef = useRef();

  // Form field refs
  const nameRef = useRef();
  const emailRef = useRef();
  const mobileRef = useRef();

  // Security form refs
  const currentPasswordRef = useRef();
  const newPasswordRef = useRef();
  const confirmPasswordRef = useRef();

  // Notification toggle refs
  const emailToggleRef = useRef();
  const smsToggleRef = useRef();
  const pushToggleRef = useRef();

  // Profile photo
  const [profileImage, setProfileImage] = useState(
    localStorage.getItem("profileImage") || null
  );

  useEffect(() => {
    // Default tab is profile
    showTab("profile");
  }, []);

  const showTab = (tabName) => {
    // Hide all sections
    [profileSectionRef, securitySectionRef, notificationsSectionRef].forEach(
      (ref) => (ref.current.style.display = "none")
    );

    // Reset all tab styles
    [profileTabRef, securityTabRef, notificationsTabRef].forEach((ref) => {
      ref.current.classList.remove("border-b-2", "border-blue-600", "text-blue-600");
      ref.current.classList.add("text-gray-600", "dark:text-gray-300");
    });

    // Show the selected section
    if (tabName === "profile") {
      profileSectionRef.current.style.display = "block";
      profileTabRef.current.classList.add("border-b-2", "border-blue-600", "text-blue-600");
    } else if (tabName === "security") {
      securitySectionRef.current.style.display = "block";
      securityTabRef.current.classList.add("border-b-2", "border-blue-600", "text-blue-600");
    } else {
      notificationsSectionRef.current.style.display = "block";
      notificationsTabRef.current.classList.add("border-b-2", "border-blue-600", "text-blue-600");
    }
  };

  // Handle profile photo change
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();

    // Save basic details & image to localStorage
    const profileData = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      mobile: mobileRef.current.value,
    };

    localStorage.setItem("profileData", JSON.stringify(profileData));
    if (profileImage) localStorage.setItem("profileImage", profileImage);

    alert("Profile saved successfully!");
  };

  const handleSecuritySubmit = (e) => {
    e.preventDefault();
    const newPass = newPasswordRef.current.value;
    const confirm = confirmPasswordRef.current.value;

    if (newPass !== confirm) {
      alert("New and Confirm Password do not match!");
      return;
    }
    alert("Password updated successfully!");
  };

  const handleNotificationsSubmit = (e) => {
    e.preventDefault();
    const emailStatus = emailToggleRef.current.checked ? "On" : "Off";
    const smsStatus = smsToggleRef.current.checked ? "On" : "Off";
    const pushStatus = pushToggleRef.current.checked ? "On" : "Off";

    const notif = { emailStatus, smsStatus, pushStatus };
    localStorage.setItem("notifications", JSON.stringify(notif));

    alert("Notification preferences saved!");
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 min-h-screen transition-colors">
      <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-100">
        Profile & Settings
      </h2>

      {/* Tabs */}
      <div className="flex border-b border-gray-300 dark:border-gray-700 mb-6">
        <button
          ref={profileTabRef}
          onClick={() => showTab("profile")}
          className="px-6 py-2 text-sm font-medium capitalize text-blue-600 border-b-2 border-blue-600"
        >
          Profile
        </button>
        <button
          ref={securityTabRef}
          onClick={() => showTab("security")}
          className="px-6 py-2 text-sm font-medium capitalize text-gray-600 dark:text-gray-300 hover:text-blue-500"
        >
          Security
        </button>
        <button
          ref={notificationsTabRef}
          onClick={() => showTab("notifications")}
          className="px-6 py-2 text-sm font-medium capitalize text-gray-600 dark:text-gray-300 hover:text-blue-500"
        >
          Notifications
        </button>
      </div>

      {/* Profile Section */}
      <div ref={profileSectionRef}>
        <form onSubmit={handleProfileSubmit} className="max-w-lg space-y-6">
          {/* Profile Photo Upload */}
          <div className="flex flex-col items-center space-y-3">
            <div className="relative">
              <img
                src={
                  profileImage ||
                  "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                }
                alt="Profile"
                className="w-28 h-28 rounded-full object-cover border-2 border-gray-300 dark:border-gray-600"
              />
              <label className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-2 cursor-pointer hover:bg-blue-700">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                <span className="text-xs">📷</span>
              </label>
            </div>
          </div>

          {/* Profile Info */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
            <input
              type="text"
              ref={nameRef}
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border rounded-md bg-gray-50 dark:bg-gray-800 
                         text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
            <input
              type="email"
              ref={emailRef}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-md bg-gray-50 dark:bg-gray-800 
                         text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1">Mobile Number</label>
            <input
              type="tel"
              ref={mobileRef}
              placeholder="Enter your mobile number"
              className="w-full px-4 py-2 border rounded-md bg-gray-50 dark:bg-gray-800 
                         text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-end mt-6">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg transition"
            >
              Save & Continue
            </button>
          </div>
        </form>
      </div>

      {/* Security Section */}
      <div ref={securitySectionRef} style={{ display: "none" }}>
        <form onSubmit={handleSecuritySubmit} className="max-w-lg space-y-4">
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
            <input
              type="password"
              ref={currentPasswordRef}
              placeholder="Enter current password"
              className="w-full px-4 py-2 border rounded-md bg-gray-50 dark:bg-gray-800 
                         text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1">New Password</label>
            <input
              type="password"
              ref={newPasswordRef}
              placeholder="Enter new password"
              className="w-full px-4 py-2 border rounded-md bg-gray-50 dark:bg-gray-800 
                         text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1">Confirm Password</label>
            <input
              type="password"
              ref={confirmPasswordRef}
              placeholder="Confirm new password"
              className="w-full px-4 py-2 border rounded-md bg-gray-50 dark:bg-gray-800 
                         text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-end mt-6">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg transition"
            >
              Save & Continue
            </button>
          </div>
        </form>
      </div>

      {/* Notifications Section */}
      <div ref={notificationsSectionRef} style={{ display: "none" }}>
        <form onSubmit={handleNotificationsSubmit} className="max-w-lg space-y-6">
          <div className="flex items-center justify-between">
            <label className="text-gray-700 dark:text-gray-300">Email Notifications</label>
            <input type="checkbox" ref={emailToggleRef} className="w-5 h-5 accent-blue-600" />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-gray-700 dark:text-gray-300">SMS Notifications</label>
            <input type="checkbox" ref={smsToggleRef} className="w-5 h-5 accent-blue-600" />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-gray-700 dark:text-gray-300">Push Notifications</label>
            <input type="checkbox" ref={pushToggleRef} className="w-5 h-5 accent-blue-600" />
          </div>

          <div className="flex justify-end mt-6">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg transition"
            >
              Save & Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileSettings;
