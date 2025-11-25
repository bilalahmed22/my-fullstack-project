namespace CrudsApp.Models
{
    public class Product
    {
        public int Id { get; set; } // Primary Key
        public string Name { get; set; }
        public int Price { get; set; }
        public int Quantity { get; set; }
    }
}
