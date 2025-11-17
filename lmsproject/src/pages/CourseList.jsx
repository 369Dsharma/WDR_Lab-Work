const CourseList = () => {

  const dummyCourses = [
    { id: "C101", name: "DSA" },
    { id: "C102", name: "React" },
    { id: "C103", name: "Node.js" }
  ];

  return (
    <div>
      <h2>Course List</h2>

      <ul>
        {dummyCourses.map((c) => (
          <li key={c.id}>
            {c.id} — {c.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CourseList