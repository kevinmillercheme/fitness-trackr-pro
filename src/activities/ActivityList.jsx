import { Link } from "react-router";

export default function ActivityList({ activities }) {
  // const(token) = useAuth();

  return (
    <ul>
      {activities.map((activity) => (
        <>
          <li key={activity.id}>
            <Link to = {"/activity/" + activity.id}>
              {activity.name}
            </Link>
          </li>
        </>
      ))}
    </ul>
  );
}


