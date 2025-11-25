using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CrudsApp.Data;
using CrudsApp.Models;
using CrudsApp.Handlers;
using Microsoft.AspNetCore.Authorization;

namespace CrudsApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UserAccountController : ControllerBase
    {
        private readonly AppDbContext _dbContext;

        public UserAccountController(AppDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        // =========================
        // GET: api/UserAccount
        // =========================
        [HttpGet]
        public async Task<ActionResult<IEnumerable<UserAccount>>> Get()
        {
            var users = await _dbContext.UserAccount.ToListAsync();
            return Ok(users);
        }

        // =========================
        // GET: api/UserAccount/{id}
        // =========================
        [HttpGet("{id}")]
        public async Task<ActionResult<UserAccount>> GetById(int id)
        {
            var user = await _dbContext.UserAccount.FirstOrDefaultAsync(x => x.Id == id);

            if (user == null)
                return NotFound();

            return Ok(user);
        }

        // =========================
        // POST: api/UserAccount
        // =========================
        [HttpPost]
        public async Task<ActionResult> Create([FromBody] UserAccount userAccount)
        {
            if (string.IsNullOrWhiteSpace(userAccount.FullName) ||
                string.IsNullOrWhiteSpace(userAccount.Username) ||
                string.IsNullOrWhiteSpace(userAccount.Password))
            {
                return BadRequest("Invalid Request");
            }

            userAccount.Password = PasswordHashHandler.HashPassword(userAccount.Password);
            _dbContext.UserAccount.Add(userAccount);
            await _dbContext.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = userAccount.Id }, userAccount);
        }

        // =========================
        // PUT: api/UserAccount
        // =========================
        [HttpPut]
        public async Task<ActionResult> Update([FromBody] UserAccount userAccount)
        {
            if (userAccount.Id == 0 ||
                string.IsNullOrWhiteSpace(userAccount.FullName) ||
                string.IsNullOrWhiteSpace(userAccount.Username))
            {
                return BadRequest("Invalid Request");
            }

            var existingUser = await _dbContext.UserAccount.FirstOrDefaultAsync(x => x.Id == userAccount.Id);
            if (existingUser == null)
                return NotFound();

            existingUser.FullName = userAccount.FullName;
            existingUser.Username = userAccount.Username;

            if (!string.IsNullOrWhiteSpace(userAccount.Password))
                existingUser.Password = PasswordHashHandler.HashPassword(userAccount.Password);

            await _dbContext.SaveChangesAsync();

            return Ok(existingUser);
        }

        // =========================
        // DELETE: api/UserAccount/{id}
        // =========================
        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var user = await _dbContext.UserAccount.FirstOrDefaultAsync(x => x.Id == id);

            if (user == null)
                return NotFound();

            _dbContext.UserAccount.Remove(user);
            await _dbContext.SaveChangesAsync();

            return NoContent();
        }
    }
}
