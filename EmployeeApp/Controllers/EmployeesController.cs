using EmployeeApp.Data;
using EmployeeApp.Models.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Globalization;

namespace EmployeeApp.Controllers
{
    public class EmployeesController : Controller
    {
        private readonly ApplicationDbContext dbContext;

        public EmployeesController(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
            
        }
        [HttpGet]
        public IActionResult Add()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Add(Models.AddEmployeeViewModel viewModel)
        {
            var employee = new Employee
            {
               
                Name = viewModel.Name,
                Dob = viewModel.Dob,
                Gender = viewModel.Gender,
                Language = viewModel.Language,
               Country = viewModel.Country,
                State = viewModel.State,
                City = viewModel.City
            };

            await dbContext.Employees.AddAsync(employee);
            await dbContext.SaveChangesAsync();
            return RedirectToAction("List", "Employees");
        }

        [HttpGet]
        public async Task<IActionResult> List()
        {
            var employees = await dbContext.Employees.ToListAsync();
            return View(employees);
        }


        [HttpGet]
        public async Task<IActionResult> Edit(int Id)
        {
           var employee = await dbContext.Employees.FindAsync(Id);

            return View(employee);
        }

        [HttpPost]
        public async Task<IActionResult> Edit(Employee viewModel)
        {
            var employee =await dbContext.Employees.FindAsync(viewModel.Id);

            if (employee is not null)
            {
                employee.Name = viewModel.Name;
                employee.Dob = viewModel.Dob;
                employee.Gender = viewModel.Gender;
                employee.Language = viewModel.Language;
                employee.Country = viewModel.Country;
                employee.State = viewModel.State;
                employee.City = viewModel.City;

                await dbContext.SaveChangesAsync();
            }
            return RedirectToAction("List", "Employees");
        }
        
        [HttpPost]
        public async Task<IActionResult> Delete(Employee viewModel)
        {
            var student = await dbContext.Employees.AsNoTracking().FirstOrDefaultAsync(x => x.Id == viewModel.Id);

            if (student is not null)
            {
                dbContext.Employees.Remove(viewModel);
                await dbContext.SaveChangesAsync();
            }
            return RedirectToAction("List", "Employees");
        }

       
        public IActionResult ChangeLanguage(string lang)
        {
            if (!string.IsNullOrEmpty(lang))
            {
                Thread.CurrentThread.CurrentCulture = CultureInfo.CreateSpecificCulture(lang);
                Thread.CurrentThread.CurrentUICulture = new CultureInfo(lang);
            }
            else
            {
                Thread.CurrentThread.CurrentCulture = CultureInfo.CreateSpecificCulture("en");
                Thread.CurrentThread.CurrentUICulture = new CultureInfo("en");
                lang = "en";
            }
            Response.Cookies.Append("Language", lang);
            return Redirect(Request.GetTypedHeaders().Referer.ToString());
        }
    }
}
