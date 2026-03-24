import { useParams, useNavigate } from "react-router";
import { getAnActivity, deleteActivity } from "../api/activities";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function ActivityDetails() {
    const [activity, setActivity] = useState(null);
    const { id } = useParams();
    const { token } = useAuth();
    const nav = useNavigate();

    useEffect(() => {
        const fetchActivity = async () => {
            const data = await getAnActivity(id);
            setActivity(data);
        };
        fetchActivity();
    }, [id]);

    const handleClick = async () => {
        await deleteActivity(token, activity.id);
        nav("/activities");
    };

    if (!activity) return <p>Loading...</p>;

    return (
        <>
            <h1>{activity.name}</h1>
            <p>{activity.description}</p>
            <p>Created by: {activity.creatorName}</p>

            {token && (
                <button onClick={handleClick}>Delete</button>
            )}
        </>
    );
}