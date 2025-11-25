

namespace CrudsApp.Models
{
    public class UserAccount
    {
        
        public int Id { get; set; } 
        public string FullName { get; set; } = string.Empty;
        public string Username { get; set; } = string.Empty;       
        public string Password { get; set; } = string.Empty;
        public string? Email { get; set; }
        public string? Role { get; set; } = "User";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
