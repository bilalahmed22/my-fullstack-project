namespace CrudsApp.Models
{
    public class LoginResposnseModel
    {
        public string Username { get; set; } = string.Empty;
        public string? AccessToken { get; set; }
        public int ExpiresIn { get; set; }

        
    }
}
