import React from "react";
import "./CourseList.css";

const CourseList = ({ courses }) => {
  return (
    <div className="course-list-container">
      <h2>Course List</h2>
      <table className="course-table">
        <thead>
          <tr>
            <th>Course ID</th>
            <th>Course Name</th>
            <th>Description</th>
            <th>Duration (Hours)</th>
            <th>Min Enrollment</th>
            <th>Max Enrollment</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {courses && courses.length > 0 ? (
            courses.map((course, index) => (
              <tr key={index}>
                <td>{course.courseId}</td>
                <td>{course.courseName}</td>
                <td>{course.description}</td>
                <td>{course.duration}</td>
                <td>{course.minEnrollment}</td>
                <td>{course.maxEnrollment}</td>
                <td>{course.createdAt}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No courses available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CourseList;