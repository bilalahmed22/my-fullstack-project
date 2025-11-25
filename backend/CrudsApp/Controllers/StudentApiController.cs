using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using CrudsApp.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Cors;

namespace CrudsApp.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [EnableCors("AllowAngularApp")]
    public class StudentApiController : ControllerBase
    {

        private readonly Data.AppDbContext context; 

        public StudentApiController(Data.AppDbContext context)
        {
            this.context = context;
        }

        [HttpGet]
        public async Task<ActionResult<List<Students>>> GetStudents()
        {
            var data = await context.Students.ToListAsync();

            return Ok(data);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Students>> GetStudentsById(int id)
        {
            var students = await context.Students.FindAsync(id);
            if (students == null)
            {
                NotFound();
            }

            return Ok(students);
        }

        [HttpPost]
        public async Task<ActionResult<Students>> CreateStudent(Students student) 
        { 
            await context.Students.AddAsync(student);
            await context.SaveChangesAsync();

            return Ok(student);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<Students>> UpdateStudent(int id, Students student)
        {
            if (id != student.Id)
           {
                return BadRequest();
           }
            context.Entry(student).State = EntityState.Modified;
            await context.SaveChangesAsync();

            return Ok(student);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult<Students>> DeleteStudent(int id)
        {
            var std = await context.Students.FindAsync(id);
            if(std == null)
            {
                return NotFound();
            }
            context.Students.Remove(std);
            await context.SaveChangesAsync();

            return Ok();
        }



    }
}
