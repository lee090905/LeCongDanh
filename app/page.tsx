import Image from "next/image";

export default function HomePage() {
  const advisors = [
    {
      name: "Nhà sử học Dương Trung Quốc",
      role: "Cố vấn lịch sử",
      desc: "Nhà sử học, cựu Đại biểu Quốc hội, Chủ tịch Hội Khoa học Lịch sử Việt Nam.",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Giáo sư – Tiến sĩ Lê Minh Tâm",
      role: "Cố vấn pháp lý",
      desc: "Giáo sư luật, nguyên Hiệu trưởng Đại học Luật Hà Nội.",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Tiến sĩ Nguyễn Sỹ Dũng",
      role: "Chuyên gia chính sách",
      desc: "Chuyên gia chính sách công, nguyên Phó Chủ nhiệm Văn phòng Quốc hội.",
      image:
        "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Nhà báo Hồng Thanh Quang",
      role: "Cố vấn nội dung",
      desc: "Nhà báo kỳ cựu, cựu Tổng Biên tập báo điện tử.",
      image:
        "https://images.unsplash.com/photo-1500048993953-d23a436266cf?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <main className="bg-[#f5f1f1] overflow-hidden">
      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div className="flex justify-center">
            <div className="relative w-[520px] h-[520px] rounded-[18px] overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop"
                alt="memory"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="max-w-[560px]">
            <h1 className="text-[52px] leading-[1.15] font-serif font-semibold text-[#111]">
              Có những điều chỉ <span className="italic text-[#a85757]">còn sống</span>
              <br />
              trong <span className="italic text-[#a85757]">ký ức</span> của một người
              <br />
              và khi người ấy ra đi, chúng mất đi <span className="italic text-[#a85757]">mãi mãi</span>
            </h1>

            <div className="mt-10 space-y-6 text-[18px] leading-[1.9] text-[#3b3b3b]">
              <p>
                Những nhân chứng lịch sử đang ở độ tuổi “xưa nay hiếm”, những bí quyết gia truyền chưa có ai ghi chép.
              </p>

              <p className="italic text-[#8d4c4c] font-semibold">
                Heritex – Lưu giữ Lịch sử, Ký ức & Di sản
              </p>

              <p>
                Heritex là dự án ứng dụng hệ thống số để lưu giữ, bảo vệ và trao truyền ký ức lịch sử.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy */}
      <section className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[54px] font-serif font-semibold mb-4">
            Ba Hợp Phần Chiến Lược
          </h2>

          <p className="text-[18px] text-[#555] max-w-4xl mb-14">
            Heritex tiếp cận việc lưu giữ di sản theo ba hợp phần với nhóm giá trị riêng biệt.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="relative h-[620px] rounded-[22px] overflow-hidden"
              >
                <Image
                  src="https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea?q=80&w=1200&auto=format&fit=crop"
                  alt="strategy"
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-black/45" />

                <div className="absolute bottom-10 left-8 right-8 text-white">
                  <h3 className="text-[40px] font-serif font-semibold leading-tight">
                    Ký ức & Lịch sử
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[54px] font-serif font-semibold mb-14">
            Hành Trình & Thành Tựu
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-14">
            <div>
              <div className="relative w-full h-[620px] rounded-[18px] overflow-hidden border border-[#d9cfcf]">
                <Image
                  src="https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200&auto=format&fit=crop"
                  alt="document"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-8">
              {[1, 2].map((item) => (
                <div
                  key={item}
                  className="border border-[#d8c8c8] rounded-[20px] bg-white/60 p-10"
                >
                  <h3 className="text-[34px] font-serif font-semibold text-[#8f3d3d]">
                    Ghi nhận và thành tựu
                  </h3>

                  <p className="mt-6 text-[17px] leading-[1.9] text-[#444]">
                    Hành trình của dự án đã nhận được sự ghi nhận từ các tổ chức và cộng đồng.
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-24">
            {[
              ["17+", "Địa danh lịch sử"],
              ["30+", "Nhân vật được ghi nhận"],
              ["20+", "Tư liệu số hoá"],
              ["2000+", "Thành viên hệ sinh thái"],
            ].map(([num, text]) => (
              <div key={num} className="text-center">
                <h4 className="text-[72px] font-serif font-semibold text-[#9d2f2f]">
                  {num}
                </h4>

                <p className="mt-3 text-[#555]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-[12px] bg-gradient-to-br from-[#8f1111] via-[#a11a1a] to-[#7b0d0d] px-10 py-24 text-center text-white">
            <p className="text-[30px] font-serif mb-6">Tầm nhìn</p>

            <h2 className="text-[58px] leading-[1.3] font-serif font-semibold">
              “Phát triển hệ sinh thái di sản số giàu tính nhân văn”
            </h2>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[54px] font-serif font-semibold mb-16">
            Giá Trị Cốt Lõi
          </h2>

          <div className="flex gap-6 overflow-x-auto">
            <div className="relative min-w-[520px] h-[620px] rounded-[22px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop"
                alt="value"
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#5b0000]/95 to-transparent" />

              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="text-[46px] leading-tight font-serif font-semibold max-w-[380px]">
                  Con người và ký ức là trung tâm
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[54px] font-serif font-semibold">
            Công Nghệ Lưu Giữ
          </h2>

          <p className="mt-4 text-[18px] text-[#555] mb-14">
            Mỗi di sản số được bảo tồn vẹn nguyên trên nền tảng Blockchain.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              "Bất biến",
              "Phân tán",
              "Truy xuất nguồn gốc",
              "Trao quyền có chủ đích",
            ].map((title) => (
              <div
                key={title}
                className="border border-[#d8c8c8] rounded-[22px] bg-white px-10 py-10"
              >
                <h3 className="text-[38px] font-serif font-semibold">
                  {title}
                </h3>

                <p className="mt-4 text-[#555] leading-[1.8]">
                  Nội dung được lưu trữ an toàn, minh bạch và xác thực.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisors */}
      <section className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[54px] font-serif font-semibold mb-16">
            Đội Ngũ Cố Vấn
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advisors.map((advisor, index) => (
              <div
                key={index}
                className="bg-white border border-[#e3d7d7] rounded-[20px] px-8 py-8 flex items-center gap-6"
              >
                <div className="relative min-w-[96px] h-[96px] rounded-full overflow-hidden">
                  <Image
                    src={advisor.image}
                    alt={advisor.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-[30px] font-serif font-semibold text-[#222]">
                    {advisor.name}
                  </h3>

                  <p className="mt-2 italic text-[#8b4b4b]">
                    {advisor.role}
                  </p>

                  <p className="mt-4 text-[#555] leading-[1.8]">
                    {advisor.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-[58px] leading-[1.35] font-serif font-semibold text-[#111] max-w-5xl mx-auto">
            Hãy cùng chúng tôi thắp sáng và truyền đi ngọn lửa di sản dân tộc
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20">
            {["Khám phá", "Trao tư liệu", "Đồng hành"].map((title, index) => (
              <div
                key={index}
                className="bg-white border border-[#eadede] rounded-[20px] px-10 py-14"
              >
                <h3 className="text-[36px] font-serif font-semibold text-[#222]">
                  {title}
                </h3>

                <p className="mt-6 text-[17px] leading-[1.9] text-[#555]">
                  Nội dung mô tả dành cho hành động của người dùng.
                </p>

                <button className="mt-10 border border-[#8d1111] text-[#8d1111] px-8 py-4 rounded-full text-[15px] font-semibold hover:bg-[#8d1111] hover:text-white transition">
                  XEM THÊM
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
