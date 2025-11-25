using Microsoft.AspNetCore.Mvc;
using CrudsApp.Data;
using CrudsApp.Models;
using CrudsApp.Services;
using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Authorization;

namespace CrudsApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : Controller
    {
        private readonly AppDbContext _context;
        private readonly TokenService _tokenService;

        public AuthController(AppDbContext context, TokenService tokenService)
        {
            _context = context;
            _tokenService = tokenService;
        }

        [AllowAnonymous]
        [HttpPost("Login")]
        public async Task<ActionResult<LoginResposnseModel>> Login(LoginRequestModel request)
        {
            var result = await _tokenService.Authenticate(request);

            if (result is null)
            {
                return Unauthorized();
            }
            return result;

        }
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            if (await _context.Users.AnyAsync(x => x.Username == dto.Username))
                return BadRequest("Username already exists");

            using var hmac = new HMACSHA256();
            var user = new UserAccount
            {
                Username = dto.Username,
               // Password = Convert.ToBase64String(hmac.ComputeHash(Encoding.UTF8.GetBytes(dto.Password)))
                Password = dto.Password
            };

            _context.UserAccount.Add(user);
            await _context.SaveChangesAsync();

            return Ok(new { message = "User registered successfully" });
        }

    }
}
