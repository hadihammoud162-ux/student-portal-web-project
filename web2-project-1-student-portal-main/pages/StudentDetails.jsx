import { useParams } from "react-router-dom";
import students from "../data/students.json";
function StudentDetails() {
  const { id } = useParams();
  const student = students.find((s) => s.id === parseInt(id));
  if (!student) {
    return <h3>Student not found</h3>;
  }
  return (
    <div>
      <h2>{student.name}</h2>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Email:</strong> {student.email}</p>

      <h3 className="mt-4">Courses & Grades</h3>

      <table className="table table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>Course Code</th>
            <th>Course Name</th>
            <th>Grade</th>
          </tr>
        </thead>

        <tbody>
          {student.courses.map((course) => (
            <tr key={course.code}>
              <td>{course.code}</td>
              <td>{course.name}</td>
              <td>{course.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentDetails;
