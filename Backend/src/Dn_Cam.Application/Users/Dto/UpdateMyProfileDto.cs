using System.ComponentModel.DataAnnotations;

namespace Dn_Cam.Users.Dto
{
    public class UpdateMyProfileDto
    {
        [Required(ErrorMessage = "Vui lòng nhập tên")]
        [MaxLength(64)]
        public string Name { get; set; }

        [Required(ErrorMessage = "Vui lòng nhập họ")]
        [MaxLength(64)]
        public string Surname { get; set; }

        [MaxLength(32)]
        public string PhoneNumber { get; set; }
    }
}