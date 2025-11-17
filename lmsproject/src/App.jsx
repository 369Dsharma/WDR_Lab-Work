import { Routes, Route } from "react-router-dom";
import CourseManagement from "./components/CourseManagement";
import CourseList from "./pages/CourseList";
import CourseRegistration from "./pages/CourseRegistration";
import CourseDetails from "./pages/CourseDetails";
import CourseUpdate from "./pages/CourseUpdate";
import CourseDelete from "./pages/CourseDelete";
import ModulesCreation from "./pages/ModulesCreation";
import FacultyAlignment from "./pages/FacultyAlignment";


export default function App() {
  return (
    <>
      <CourseManagement />

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<CourseList />} />
          <Route path="/create-course" element={<CourseRegistration />} />
          <Route path="/course-details" element={<CourseDetails />} />
          <Route path="/update-course" element={<CourseUpdate />} />
          <Route path="/delete-course" element={<CourseDelete />} />
          <Route path="/create-modules" element={<ModulesCreation />} />
          <Route path="/faculty-align" element={<FacultyAlignment />} />
        </Routes>
      </div>
    </>
  );
}
