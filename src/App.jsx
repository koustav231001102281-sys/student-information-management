import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentList from "./components/StudentList";

function App() {

  const [sortOrder, setSortOrder] = useState("desc");

  const students = [
    {
      name: "Rahul Sharma",
      roll: "101",
      department: "Computer Science",
      semester: 5,
      cgpa: 9.2,
      photo: "https://i.pravatar.cc/300?img=12"
    },
    {
      name: "Priya Das",
      roll: "102",
      department: "Information Technology",
      semester: 4,
      cgpa: 8.7,
      photo: "https://i.pravatar.cc/300?img=47"
    },
    {
      name: "Amit Roy",
      roll: "103",
      department: "Electronics",
      semester: 6,
      cgpa: 9.5,
      photo: "https://i.pravatar.cc/300?img=13"
    },
    {
      name: "Sneha Ghosh",
      roll: "104",
      department: "Computer Science",
      semester: 3,
      cgpa: 8.2,
      photo: "https://i.pravatar.cc/300?img=44"
    },
    {
      name: "Arjun Sen",
      roll: "105",
      department: "Mechanical",
      semester: 5,
      cgpa: 7.9,
      photo: "https://i.pravatar.cc/300?img=14"
    },
    {
      name: "Riya Paul",
      roll: "106",
      department: "Information Technology",
      semester: 4,
      cgpa: 9.0,
      photo: "https://i.pravatar.cc/300?img=45"
    }
  ];

  const sortedStudents = [...students].sort((a, b) => {
    return sortOrder === "desc"
      ? b.cgpa - a.cgpa
      : a.cgpa - b.cgpa;
  });

  const handleSort = () => {
    setSortOrder(
      sortOrder === "desc" ? "asc" : "desc"
    );
  };

  return (
    <div>
      <Header />

      <StudentList
        students={sortedStudents}
        onSort={handleSort}
        sortOrder={sortOrder}
      />

      <Footer />
    </div>
  );
}

export default App;
