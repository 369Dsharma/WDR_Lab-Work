import { useForm } from "react-hook-form";

const CourseRegistration = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Course Registered:", data);
    alert("Course Registered Successfully!");
  };

  return (
    <div className="page-container">
      <h2>Course Registration</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        
        <label>Course ID:</label>
        <input {...register("courseId", { required: "Course ID required" })}/>
        {errors.courseId && <p>{errors.courseId.message}</p>}

        <br />
        <br />

        <label>Course Name:</label>
        <input {...register("courseName", { required: "Course Name required" })}/>
        {errors.courseName && <p>{errors.courseName.message}</p>}
        <br />
        <br />

        <label>Description:</label>
        <input {...register("description")} />
        <br />
        <br />

        <label>Duration (hours):</label>
        <input type="number" {...register("duration", { min: 1 })} />
        <br />
        <br />

        <label>Min Enrollment:</label>
        <input type="number" {...register("minEnrollment")} />
        <br />
        <br />

        <label>Max Enrollment:</label>
        <input type="number" {...register("maxEnrollment")} />
        <br />
        <br />

        <label>Created At:</label>
        <input type="date" {...register("createdAt")} />
        <br />
        <br />

        <button type="submit">Register Course</button>
      </form>
    </div>
  );
}

export default CourseRegistration