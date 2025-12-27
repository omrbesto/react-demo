import { useState } from "react";

interface UserProps {
    name: string;
    age?: number;
    email: string;
}

interface JobDetailProps {
    title: string;
    salary: number;
}

export const User = () => {

    const [user, setUser] = useState<UserProps | null>(null);

    const [job, setJob] = useState<JobDetailProps>({} as JobDetailProps);


    return (
        <div>
            <h2>User Component</h2>
            <button onClick={() => setUser({ name: "John Doe", age: 30, email: "" })}>Set User</button>
            <button onClick={() => setUser(null)}>Clear User</button>
            <div>{user ? `Name: ${user.name}, Age: ${user.age}, Email: ${user.email}` : "No user data"}</div>
            <div>{`Name is ${user?.name}`}</div>
            <button onClick={() => setJob({ title: "Developer", salary: 60000 })}>Set Job</button>
            <button onClick={() => setJob({} as JobDetailProps)}>Clear Job</button>
            <div>{`Job Title: ${job.title}, Salary: ${job.salary}`}</div>
        </div>
    );
}