
import banner from "../assets/studentportal.jpg"; 

function Home() {
  return (
    <div className="text-center">
      <h1>Welcome to the Student Portal</h1>
      <p className="lead mt-3">
        View student profiles, courses, and grades all in one place.
      </p>

      <img 
        src={banner} 
        alt="Student Portal Banner" 
        className="img-fluid mt-4 rounded"
        style={{ maxHeight: "300px" }}
      />
    </div>
  );
}

export default Home;
