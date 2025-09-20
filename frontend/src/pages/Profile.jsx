import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

function Profile() {
  const [user, setUser] = useState({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    API.get("/userRoutes/profile")
      .then((res) => {
        setUser(res.data);
        setName(res.data.name);
        setEmail(res.data.email);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put("/userRoutes/profile", { name, email, password });
      alert("Profile updated successfully");
      setUser(res.data.user);
    } catch (err) {
      alert("Update failed");
        console.log(err);
    }
  };

  return (
    <div>
      <Navbar />
      <h2>Profile</h2>
      <form onSubmit={handleUpdate}>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        <br />
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <br />
        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
}

export default Profile;
