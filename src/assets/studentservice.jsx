import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "https://studentmangement-backend.onrender.com/api/students";

class StudentService {
  getAllStudents() {
    return axios.get(BASE_URL);
  }

  addStudent(student) {
    return axios.post(BASE_URL, student);
  }
}

export default new StudentService();
