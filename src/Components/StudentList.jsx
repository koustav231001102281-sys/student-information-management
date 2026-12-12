import StudentCard from "./StudentCard";

function StudentList({ students, onSort, sortOrder }) {
  return (
    <section className="student-section">
      <div className="section-heading">
        <h2>Our Students</h2>

        <button onClick={onSort}>
          {sortOrder === "desc"
            ? "Low to High"
            : "High to Low"}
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