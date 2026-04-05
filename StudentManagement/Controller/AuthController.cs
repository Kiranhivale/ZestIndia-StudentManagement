using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using StudentManagement.Data;
using StudentManagement.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Cryptography;
using System.Text;

namespace StudentManagement.Controllers;

[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly IConfiguration _config;
    private readonly AppDbContext _context;

    public AuthController(IConfiguration config, AppDbContext context)
    {
        _config = config;
        _context = context;
    }

    // --- 1. REGISTRATION ENDPOINT ---
    [HttpPost("register")]
    public IActionResult Register([FromBody] RegisterModel register)
    {
        // Check if username already exists
        if (_context.Users.Any(u => u.Username == register.Username))
        {
            return BadRequest(new { message = "Username already exists." });
        }

        // Check if email already exists
        if (_context.Users.Any(u => u.Email == register.Email))
        {
            return BadRequest(new { message = "Email is already registered." });
        }

        // Create new user mapping ALL fields
        var user = new User
        {
            Name = register.Name,
            Email = register.Email,
            Username = register.Username,
            PasswordHash = HashPassword(register.Password)
        };

        _context.Users.Add(user);
        _context.SaveChanges();

        return Ok(new { message = "User registered successfully." });
    }

    // --- 2. LOGIN ENDPOINT ---
    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginModel login)
    {
        // Find the user in the database
        var user = _context.Users.FirstOrDefault(u => u.Username == login.Username);

        // Check if user exists AND if the hashed password matches
        if (user != null && user.PasswordHash == HashPassword(login.Password))
        {
            var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
            var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(_config["Jwt:Issuer"], _config["Jwt:Audience"], null,
                expires: DateTime.Now.AddMinutes(120), signingCredentials: credentials);

            return Ok(new { token = new JwtSecurityTokenHandler().WriteToken(token) });
        }

        return Unauthorized(new { message = "Invalid username or password." });
    }

    // --- HELPER METHOD: HASH PASSWORD ---
    private string HashPassword(string password)
    {
        using var sha256 = SHA256.Create();
        var bytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
        return Convert.ToBase64String(bytes);
    }
}