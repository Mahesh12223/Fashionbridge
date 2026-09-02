import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import "../styles/Profile.css";

function Profile() {
  const { user } = useAuth();

  if (!user) {
    return <h2>Please login first.</h2>;
  }

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      <p>Name: {user.name}</p>

      <p>Email: {user.email}</p>

      <p>Phone: {user.phone}</p>

      <Link to="/orders">My Orders</Link>
    </div>
  );
}

export default Profile;
