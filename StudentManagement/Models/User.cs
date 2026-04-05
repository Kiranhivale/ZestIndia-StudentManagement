namespace StudentManagement.Models;

public class User
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;      // NEW
    public string Email { get; set; } = string.Empty;     // NEW
    public string Username { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
}