
using TicketsApi.Models;
using Microsoft.EntityFrameworkCore;

namespace TicketsApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options){}

    public DbSet<Ticket> tickets => Set<Ticket>();
}