using StudentManagement.Models;
using StudentManagement.Repositories;

namespace StudentManagement.Services;

public interface IStudentService
{
    Task<IEnumerable<Student>> GetAllStudentsAsync();
    Task<Student?> GetStudentByIdAsync(int id);
    Task AddStudentAsync(Student student);
    Task UpdateStudentAsync(Student student);
    Task DeleteStudentAsync(int id);
}

public class StudentService : IStudentService
{
    private readonly IStudentRepository _repository;
    public StudentService(IStudentRepository repository) => _repository = repository;

    public Task<IEnumerable<Student>> GetAllStudentsAsync() => _repository.GetAllAsync();
    public Task<Student?> GetStudentByIdAsync(int id) => _repository.GetByIdAsync(id);
    public Task AddStudentAsync(Student student) => _repository.AddAsync(student);
    public Task UpdateStudentAsync(Student student) => _repository.UpdateAsync(student);
    public Task DeleteStudentAsync(int id) => _repository.DeleteAsync(id);
}