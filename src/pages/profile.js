import { mockApi } from "./mock";

const Profile = () => {
    const data = mockApi.profiledata;
    const { profileinfo, education, project, hobbies } = data;

    return (
        <section>
            <h1>Hero Section</h1>

            <div className="profile-content">
                <h2>Profile Info</h2>
                <p>Name: {profileinfo.name}</p>
                <p>Title: {profileinfo.title}</p>
                <p>Email: {profileinfo.email}</p>
                <p>Address: {profileinfo.address}</p>
                <p>Phone: {profileinfo.phone}</p>
                <p>Bio: {profileinfo.bio}</p>
            </div>

            <hr />

            <div>
                <h2>Education</h2>
                <p>Degree: {education.degree}</p>
                <p>Year: {education.year}</p>
                <p>Institution: {education.institution}</p>
                <p>{education.description}</p>
            </div>

            <hr />

            <div>
                <h2>Project</h2>
                <p>Name: {project.projectname}</p>
                <p>Technology: {project.technology}</p>
                <p>{project.description}</p>
            </div>

            <hr />

            <div>
                <h2>Hobbies</h2>
                <p>{hobbies.name}</p>
                <p>{hobbies.description}</p>
            </div>
        </section>
    );
};

export default Profile;