using Abp.Application.Services;
using Abp.Application.Services.Dto;
using Abp.Domain.Repositories;
using Dn_Cam.Entities;
using Dn_Cam.OrderItems.DTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Dn_Cam.OrderItems
{
    public class OrderItemAppService : AsyncCrudAppService<OrderItem, OrderItemDto, int, PagedAndSortedResultRequestDto, CreateOrderItemDto, OrderItemDto>, IOrderItemAppService
    {
        public OrderItemAppService(IRepository<OrderItem, int> repository) : base(repository)
        {

        }
        // Viết trong OrderAppService hoặc OrderItemAppService
        [HttpGet]
        public async Task<List<OrderItemDto>> GetOrderItemsByOrderId(int orderId)
        {
            var items = await Repository.GetAll()
                .Include(x => x.Product) // Vẫn giữ để Join sang bảng Product
                .Where(x => x.OrderId == orderId)
                .Select(x => new OrderItemDto
                {
                    Id = x.Id,
                    OrderId = x.OrderId,
                    ProductId = x.ProductId,
                    Quantity = x.Quantity,
                    UnitPrice = x.UnitPrice,

                    // Ép map thủ công tên sản phẩm ở đây. 
                    // LƯU Ý: Nếu trong Entity Product bạn đặt tên trường là trường khác (VD: x.Product.Title) thì hãy đổi chữ .Name thành tên đó nhé.
                    ProductName =  x.Product.Name 
                })
                .ToListAsync();

            return items; // Trả về trực tiếp danh sách đã map, KHÔNG cần dùng ObjectMapper.Map nữa
        }
    }
}
