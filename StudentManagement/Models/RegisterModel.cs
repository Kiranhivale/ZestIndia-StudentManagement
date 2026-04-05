namespace StudentManagement.Models;

public class RegisterModel
{
    public string Name { get; set; } = string.Empty;      // NEW
    public string Email { get; set; } = string.Empty;     // NEW
    public string Username { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}