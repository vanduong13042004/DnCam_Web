import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="bg-gray-50 text-gray-800">

      <section className="bg-gradient-to-r from-[#0d1b2a] to-[#1b263b] text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Về DN<span className="text-[#2ec4a9]">Cam</span> Store
        </h1>
        <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed">
          Chúng tôi mang đến những thiết bị nhiếp ảnh chất lượng cao, giúp bạn ghi lại mọi khoảnh khắc một cách chân thực nhất.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4 text-[#0d1b2a]">
            Chúng tôi là ai?
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            DN Cam Store là cửa hàng chuyên cung cấp máy ảnh, ống kính và phụ kiện nhiếp ảnh chính hãng.
            Với hơn 12 năm kinh nghiệm, chúng tôi luôn cam kết mang đến sản phẩm chất lượng cùng dịch vụ tận tâm.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Từ người mới bắt đầu đến nhiếp ảnh gia chuyên nghiệp, chúng tôi luôn có giải pháp phù hợp cho bạn.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
          alt="camera"
          className="rounded-3xl shadow-lg hover:scale-105 transition duration-500"
        />
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-12 items-center">
        
        <img
          src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd"
          alt="photography"
          className="rounded-3xl shadow-lg hover:scale-105 transition duration-500 order-1 md:order-none"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4 text-[#0d1b2a]">
            Sứ mệnh của chúng tôi
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Chúng tôi mong muốn giúp mọi người dễ dàng tiếp cận với công nghệ nhiếp ảnh hiện đại,
            từ đó lưu giữ những khoảnh khắc ý nghĩa trong cuộc sống.
          </p>
          <p className="text-gray-600 leading-relaxed">
            DN Cam Store không chỉ bán sản phẩm, mà còn truyền cảm hứng sáng tạo cho cộng đồng yêu nhiếp ảnh.
          </p>
        </div>

      </section>

      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 text-[#0d1b2a]">
            Giá trị cốt lõi
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Chất lượng",
                desc: "Sản phẩm chính hãng, kiểm định nghiêm ngặt."
              },
              {
                title: "Uy tín",
                desc: "Luôn đặt khách hàng làm trung tâm."
              },
              {
                title: "Đổi mới",
                desc: "Cập nhật công nghệ và xu hướng mới."
              }
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-3xl bg-white/60 backdrop-blur-sm 
                border border-gray-200/60 shadow-sm 
                hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <h3 className="text-xl font-semibold mb-3 text-[#2ec4a9]">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0d1b2a] text-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 text-center gap-10">
          {[
            { number: "12+", label: "Năm kinh nghiệm" },
            { number: "2400+", label: "Sản phẩm" },
            { number: "98%", label: "Hài lòng" }
          ].map((item) => (
            <div key={item.label} className="hover:scale-105 transition duration-300">
              <h3 className="text-5xl font-bold text-[#2ec4a9]">
                {item.number}
              </h3>
              <p className="mt-2 text-gray-300">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 text-center bg-white">
        <div className="mx-auto max-w-xl px-6">
          <h2 className="text-3xl font-bold mb-4 text-[#0d1b2a]">
            Sẵn sàng bắt đầu?
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Khám phá ngay các sản phẩm mới nhất của chúng tôi.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-[#2ec4a9] text-[#0d1b2a] px-10 py-3.5 rounded-full 
            font-semibold shadow-lg shadow-teal-500/20 
            transition duration-300 ease-out 
            hover:opacity-95 hover:-translate-y-1 hover:shadow-xl"
          >
            Mua ngay
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;