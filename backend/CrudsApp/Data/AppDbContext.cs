using Microsoft.EntityFrameworkCore.Migrations;


namespace CrudsApp.Data
{
    using Microsoft.EntityFrameworkCore;
    using CrudsApp.Models;
    using CrudsApp.Handlers;

    public class AppDbContext :DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        public DbSet<Product> Products { get; set; }

        public DbSet<Students> Students { get; set; }

        public DbSet<User> Users { get; set; }

        public DbSet<UserAccount> UserAccount { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<UserAccount>().HasData(
                new UserAccount
                {
                    Id = 1,
                    FullName = "Admin",
                    Username = "admin",
                    Password = "admin123"
                }
            );
        }

    }
}
