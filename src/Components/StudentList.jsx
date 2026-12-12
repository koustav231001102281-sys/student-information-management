import StudentCard from "./StudentCard";

function StudentList({ students, onSort, sortOrder }) {
  return (
    <section className="student-section">

      <div className="section-heading">
        <h2>Our Students</h2>

        <button onClick={onSort}>
          {sortOrder === "desc"
            ? "Sort CGPA: Low to High"
            : "Sort CGPA: High to Low"}
        </button>
      </div>

      <div className="student-grid">
        {students.map((student) => (
          <StudentCard
            key={student.roll}
            student={student}
          />
        ))}
      </div>

    </section>
  );
}

export default StudentList;