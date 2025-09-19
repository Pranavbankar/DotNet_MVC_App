namespace EmployeeApp.Models.Entities
{
    public class Employee
    {
        public int Id { get; set; }

        public required string Name { get; set; }

        public DateTime Dob { get; set; }

        public required string Gender { get; set; }

        public List<string> Language { get; set; } = new();

        public required string Country { get; set; }
        public required string State { get; set; }

        public required string City { get; set; }


    }
}
