
import java.util.Scanner;

public class Main {

    static Scanner scanner = new Scanner(System.in);

    // Read a valid integer
    public static int readInt(String message) {

        while (true) {
            System.out.print(message);

            try {
                return Integer.parseInt(scanner.nextLine().trim());
            } catch (NumberFormatException e) {
                System.out.println("Invalid input! Please enter a whole number.");
            }
        }
    }

    // Read a valid decimal number
    public static double readDouble(String message) {

        while (true) {
            System.out.print(message);

            try {
                return Double.parseDouble(scanner.nextLine().trim());
            } catch (NumberFormatException e) {
                System.out.println("Invalid input! Please enter a number.");
            }
        }
    }

    // Read non-empty text
    public static String readNonEmptyString(String message) {

        while (true) {
            System.out.print(message);

            String value = scanner.nextLine().trim();

            if (!value.isEmpty()) {
                return value;
            }

            System.out.println("Input cannot be empty!");
        }
    }

    public static void main(String[] args) {

        StudentManager manager = new StudentManager();

        int choice;

        do {

            System.out.println("\n================================");
            System.out.println("   STUDENT RECORD MANAGEMENT");
            System.out.println("================================");
            System.out.println("1. Add Student");
            System.out.println("2. View All Students");
            System.out.println("3. Search Student");
            System.out.println("4. Update Student");
            System.out.println("5. Delete Student");
            System.out.println("6. Exit");
            System.out.println("================================");

            choice = readInt("Enter your choice: ");

            switch (choice) {

                case 1:

                    int id = readInt("Enter Student ID: ");
                    String name = readNonEmptyString("Enter Name: ");
                    String department = readNonEmptyString("Enter Department: ");
                    int year = readInt("Enter Year: ");
                    double marks = readDouble("Enter Marks: ");

                    manager.addStudent(
                        new Student(id, name, department, year, marks)
                    );

                    break;

                case 2:

                    System.out.println("\n===== ALL STUDENTS =====");
                    manager.viewStudents();

                    break;

                case 3:

                    int searchId = readInt("Enter Student ID to search: ");
                    manager.searchStudent(searchId);

                    break;

                case 4:

                    int updateId = readInt("Enter Student ID to update: ");
                    String newName = readNonEmptyString("Enter New Name: ");
                    String newDepartment = readNonEmptyString("Enter New Department: ");
                    int newYear = readInt("Enter New Year: ");
                    double newMarks = readDouble("Enter New Marks: ");

                    manager.updateStudent(
                        updateId,
                        newName,
                        newDepartment,
                        newYear,
                        newMarks
                    );

                    break;

                case 5:

                    int deleteId = readInt("Enter Student ID to delete: ");
                    manager.deleteStudent(deleteId);

                    break;

                case 6:

                    System.out.println("Thank you for using Student Record Management System!");
                    break;

                default:

                    System.out.println("Invalid choice! Please select 1 to 6.");
            }

        } while (choice != 6);

        scanner.close();
    }
}
