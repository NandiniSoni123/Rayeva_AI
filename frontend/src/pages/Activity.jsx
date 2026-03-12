import React, { useEffect, useState } from "react";
import { getActivities, addActivity } from "../services/api";

export default function Activity() {
  const [activities, setActivities] = useState([]);
  const [user, setUser] = useState("");
  const [action, setAction] = useState("");

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    const data = await getActivities();
    setActivities(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    

    const newActivity = {
      user,
      action,
      time: new Date()
    };

    await addActivity(newActivity);

    fetchActivities();

    setUser("");
    setAction("");
  };

  return (
    <div>
      <h2>Activity Page</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="User"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          placeholder="Action"
          value={action}
          onChange={(e) => setAction(e.target.value)}
        />

        <button type="submit">Add Activity</button>
      </form>

      <h3>Activity List</h3>

      <ul>
        {activities.map((a, index) => (
          <li key={index}>
            {a.user} - {a.action}
          </li>
        ))}
      </ul>
    </div>
  );
}