import students from "../data/students.json";
import { Link } from "react-router-dom";

function Students() {
  return (
    <div>
      <h2>Students</h2>

      {students.map((student) => (
        <div key={student.id} className="card p-3 mt-3 shadow-sm">
          <h4>{student.name}</h4>
          <p className="text-muted">{student.department}</p>

          <Link to={`/students/${student.id}`} className="btn btn-primary">
            View Profile
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Students;
