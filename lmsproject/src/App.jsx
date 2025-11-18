import { Routes, Route } from "react-router-dom";
import CourseManagement from "./components/CourseManagement";
import CourseList from "./pages/CourseList";
import CourseRegistration from "./pages/CourseRegistration";
import CourseDetails from "./pages/CourseDetails";
import CourseUpdate from "./pages/CourseUpdate";
import CourseDelete from "./pages/CourseDelete";
import ModulesCreation from "./pages/ModulesCreation";
import FacultyAlignment from "./pages/FacultyAlignment";
import FacultyRegistration from "./Faculty/Pages/FacultyRegistration";
import FacultyList from "./Faculty/Pages/FacultyList";
import FacultyProfile from "./Faculty/Pages/FacultyProfile";
import FacultyUpdate from "./Faculty/Pages/FacultyUpdate";
import FacultyManagement from "./Faculty/Components/FacultyManagement";


export default function App() {
  return (
    <>
      

      <div style={{ padding: "20px" }}>
        <Routes>

          {/* Course Routes */}
          
         <Route path="/" element= {<div>
          <CourseManagement />
          <CourseList />
         </div>} />
          <Route path="/create-course" element={<div>
            <CourseManagement />
            <CourseRegistration />
            </div>} />
          <Route path="/course-details" element={<div>
            <CourseManagement />
            <CourseDetails />
            </div>} />
          <Route path="/update-course" element={
            <div>
              <CourseManagement />
              <CourseUpdate />
            </div>
              }
               />
          <Route path="/delete-course" element={<div>
            <CourseManagement />
            <CourseDelete />
          </div>} />
          <Route path="/create-modules" element={<div>
            <CourseManagement />
            <ModulesCreation />
          </div>} />
          <Route path="/faculty-align" element={<div>
            <CourseManagement />
            <FacultyAlignment />
          </div>} />

          {/* Faculty Routes */}

          
          <Route path="/faculty-registration" element={<div>
            <FacultyManagement />
            <FacultyRegistration />
          </div>} />
          <Route path="/faculty-list" element={<div>
            <FacultyManagement />
            <FacultyList />
          </div>} />
          <Route path="/faculty-profile" element={<div>
            <FacultyManagement />
            <FacultyProfile />
          </div>} />
          <Route path="/faculty-update" element={<div>
            <FacultyManagement />
            <FacultyUpdate />
          </div>} />
        </Routes>
      </div>
    </>
  );
}
