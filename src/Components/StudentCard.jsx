function StudentCard({ student }) {
  return (
    <div className="student-card">
      <img src={student.photo} alt={student.name} />

      <h2>{student.name}</h2>
      <p>Roll: {student.roll}</p>
      <p>Department: {student.department}</p>
      <p>Semester: {student.semester}</p>
      <p>CGPA: {student.cgpa}</p>
    </div>
  );
}

export default StudentCard;