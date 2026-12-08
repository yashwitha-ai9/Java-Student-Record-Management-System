
import java.io.*;
import java.util.ArrayList;

public class FileHandler {

    private static final String FILE_PATH = "data/students.txt";

    // Save student records to file
    public static void saveStudents(ArrayList<Student> students) {

        try (BufferedWriter writer = new BufferedWriter(new FileWriter(FILE_PATH))) {

            for (Student student : students) {

                writer.write(
                    student.getStudentId() + "," +
                    student.getName() + "," +
                    student.getDepartment() + "," +
                    student.getYear() + "," +
                    student.getMarks()
                );

                writer.newLine();
            }

            System.out.println("Student records saved successfully!");

        } catch (IOException e) {
            System.out.println("Error saving student records: " + e.getMessage());
        }
    }

    // Load student records from file
    public static ArrayList<Student> loadStudents() {

        ArrayList<Student> students = new ArrayList<>();

        File file = new File(FILE_PATH);

        // Check whether file exists
        if (!file.exists()) {
            return students;
        }

        try (BufferedReader reader = new BufferedReader(new FileReader(file))) {

            String line;

            while ((line = reader.readLine()) != null) {

                String[] data = line.split(",", -1);

                if (data.length == 5) {

                    int id = Integer.parseInt(data[0]);
                    String name = data[1];
                    String department = data[2];
                    int year = Integer.parseInt(data[3]);
                    double marks = Double.parseDouble(data[4]);

                    Student student = new Student(
                        id, name, department, year, marks
                    );

                    students.add(student);
                }
            }

        } catch (IOException | NumberFormatException e) {
            System.out.println("Error loading student records: " + e.getMessage());
        }

        return students;
    }
}
