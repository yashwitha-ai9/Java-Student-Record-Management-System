
import java.util.ArrayList;

public class StudentManager {

    // Store multiple student objects
    private ArrayList<Student> students;

    // Constructor
    public StudentManager() {
        students = FileHandler.loadStudents();
        System.out.println("Student records loaded: " + students.size());
    }

    // Add student
    public void addStudent(Student student) {

        // Check duplicate ID
        for (Student existingStudent : students) {

            if (existingStudent.getStudentId() == student.getStudentId()) {
                System.out.println("Student ID already exists!");
                return;
            }
        }

        // Validate year
        if (student.getYear() < 1 || student.getYear() > 4) {
            System.out.println("Invalid year! Year must be between 1 and 4.");
            return;
        }

        // Validate marks
        if (student.getMarks() < 0 || student.getMarks() > 100) {
            System.out.println("Invalid marks! Marks must be between 0 and 100.");
            return;
        }

        // Validate name
        if (student.getName() == null || student.getName().trim().isEmpty()) {
            System.out.println("Student name cannot be empty!");
            return;
        }

        // Validate department
        if (student.getDepartment() == null || student.getDepartment().trim().isEmpty()) {
            System.out.println("Department cannot be empty!");
            return;
        }

        students.add(student);

        FileHandler.saveStudents(students);

        System.out.println("Student added successfully!");
    }

    // View all students
    public void viewStudents() {

        if (students.isEmpty()) {
            System.out.println("No student records found.");
            return;
        }

        for (Student student : students) {
            System.out.println("-------------------------");
            student.displayStudent();
        }
    }

    // Search student
    public void searchStudent(int id) {

        for (Student student : students) {

            if (student.getStudentId() == id) {
                System.out.println("Student Found!");
                student.displayStudent();
                return;
            }
        }

        System.out.println("Student not found.");
    }

    // Update student
    public void updateStudent(int id, String name, String department, int year, double marks) {

        // Validate name
        if (name == null || name.trim().isEmpty()) {
            System.out.println("Student name cannot be empty!");
            return;
        }

        // Validate department
        if (department == null || department.trim().isEmpty()) {
            System.out.println("Department cannot be empty!");
            return;
        }

        // Validate year
        if (year < 1 || year > 4) {
            System.out.println("Invalid year! Year must be between 1 and 4.");
            return;
        }

        // Validate marks
        if (marks < 0 || marks > 100) {
            System.out.println("Invalid marks! Marks must be between 0 and 100.");
            return;
        }

        // Find and update student
        for (Student student : students) {

            if (student.getStudentId() == id) {

                student.setName(name);
                student.setDepartment(department);
                student.setYear(year);
                student.setMarks(marks);

                FileHandler.saveStudents(students);

                System.out.println("Student updated successfully!");
                return;
            }
        }

        System.out.println("Student not found.");
    }

    // Delete student
    public void deleteStudent(int id) {

        boolean removed = students.removeIf(
            student -> student.getStudentId() == id
        );

        if (removed) {

            FileHandler.saveStudents(students);

            System.out.println("Student deleted successfully!");

        } else {
            System.out.println("Student not found.");
        }
    }
}
