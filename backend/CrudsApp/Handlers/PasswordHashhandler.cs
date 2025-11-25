namespace CrudsApp.Handlers
{
    using System;
    using System.Security.Cryptography;

    public static class PasswordHashHandler
    {
        private const int SaltSize = 16; // 128-bit
        private const int KeySize = 32;  // 256-bit
        private const int Iterations = 100000; // Recommended for PBKDF2

        /// <summary>
        /// Hashes a plain text password using PBKDF2 with SHA256.
        /// </summary>
        public static string HashPassword(string password)
        {
            if (string.IsNullOrEmpty(password))
                throw new ArgumentException("Password cannot be null or empty.");

            // Generate random salt
            using var rng = RandomNumberGenerator.Create();
            byte[] salt = new byte[SaltSize];
            rng.GetBytes(salt);

            // Derive key from password + salt
            using var pbkdf2 = new Rfc2898DeriveBytes(password, salt, Iterations, HashAlgorithmName.SHA256);
            byte[] key = pbkdf2.GetBytes(KeySize);

            // Combine salt + key
            byte[] hashBytes = new byte[SaltSize + KeySize];
            Buffer.BlockCopy(salt, 0, hashBytes, 0, SaltSize);
            Buffer.BlockCopy(key, 0, hashBytes, SaltSize, KeySize);

            // Return base64 string
            return Convert.ToBase64String(hashBytes);
        }

        /// <summary>
        /// Verifies a password against a stored hash (with salt).
        /// </summary>
        public static bool VerifyPassword(string password, string hashedPassword)
        {
            if (string.IsNullOrEmpty(password) || string.IsNullOrEmpty(hashedPassword))
                return false;

            byte[] hashBytes;
            try
            {
                hashBytes = Convert.FromBase64String(hashedPassword);
            }
            catch
            {
                Console.WriteLine("Invalid Base64 string.");
                return false;
            }

            // Must be at least Salt + Key size
            if (hashBytes.Length < SaltSize + KeySize)
            {
                Console.WriteLine($"Invalid hash length ({hashBytes.Length}). Expected at least {SaltSize + KeySize}.");
                return false;
            }

            // Extract salt and stored key
            byte[] salt = new byte[SaltSize];
            byte[] storedKey = new byte[KeySize];
            Buffer.BlockCopy(hashBytes, 0, salt, 0, SaltSize);
            Buffer.BlockCopy(hashBytes, SaltSize, storedKey, 0, KeySize);

            // Derive key from input password
            using var pbkdf2 = new Rfc2898DeriveBytes(password, salt, Iterations, HashAlgorithmName.SHA256);
            byte[] key = pbkdf2.GetBytes(KeySize);

            // Compare securely (constant time)
            bool isMatch = CryptographicOperations.FixedTimeEquals(key, storedKey);

            Console.WriteLine($"Password verification for '{password}': {isMatch}");
            return isMatch;
        }
    }
}
