using Abp.Authorization;
using Abp.Runtime.Session;
using Abp.UI;
using Dn_Cam.Authorization.Users;
using Dn_Cam.Users.Dto;
using System;
using System.Threading.Tasks;

namespace Dn_Cam.Users
{
    // 1. Khai báo Interface
    public interface IProfileAppService : Abp.Application.Services.IApplicationService
    {
        Task<UserDto> GetMyProfile();
        Task UpdateMyProfile(UpdateMyProfileDto input);
    }

    // 2. Khai báo Class (Treo biển chỉ cần Đăng nhập chung chung)
    [AbpAuthorize]
    public class ProfileAppService : Dn_CamAppServiceBase, IProfileAppService
    {
        private readonly UserManager _userManager;

        public ProfileAppService(UserManager userManager)
        {
            _userManager = userManager;
        }

        public async Task<UserDto> GetMyProfile()
        {
            var user = await _userManager.GetUserByIdAsync(AbpSession.GetUserId());
            return ObjectMapper.Map<UserDto>(user);
        }

        public async Task UpdateMyProfile(UpdateMyProfileDto input)
        {
            var user = await _userManager.GetUserByIdAsync(AbpSession.GetUserId());

            user.PhoneNumber = input.PhoneNumber;
            user.Name = input.Name;
            user.Surname = input.Surname;

            CheckErrors(await _userManager.UpdateAsync(user));
        }
        // Sếp nhớ thêm khai báo hàm này trên IProfileAppService nhé: 
        // Task<bool> ChangePassword(ChangePasswordDto input);

        public async Task<bool> ChangePassword(ChangePasswordDto input)
        {
            await _userManager.InitializeOptionsAsync(AbpSession.TenantId);

            // Lấy chính xác user đang đăng nhập
            var user = await _userManager.FindByIdAsync(AbpSession.GetUserId().ToString());
            if (user == null)
            {
                throw new Exception("Không tìm thấy người dùng hiện tại!");
            }

            // Kiểm tra xem mật khẩu cũ nhập vào có khớp với Database không
            if (await _userManager.CheckPasswordAsync(user, input.CurrentPassword))
            {
                // Khớp thì đổi sang mật khẩu mới
                CheckErrors(await _userManager.ChangePasswordAsync(user, input.NewPassword));
            }
            else
            {
                throw new UserFriendlyException("Mật khẩu hiện tại không đúng");
            }

            return true;
        }
    }
}