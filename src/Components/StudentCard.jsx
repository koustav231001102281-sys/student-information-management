function StudentCard({ student }) {
  return (
    <div className="student-card">
      <img
        src={student.photo}
        alt={student.name}
        className="student-photo"
      />

      <h2>{student.name}</h2>

      <p><strong>Roll Number:</strong> {student.roll}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Semester:</strong> {student.semester}</p>

      <div className="cgpa">
        CGPA: {student.cgpa.toFixed(2)}
      </div>
    </div>
  );
}

export default StudentCard;