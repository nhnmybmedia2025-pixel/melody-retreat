// Dữ liệu cấu trúc Tiếng Việt — Melody – Nghỉ dưỡng, Trải nghiệm & Chăm sóc Sức khỏe
// Nguyên tắc: Chỉ dùng giá niêm yết 2026 & tài sản thật đã xác nhận. Mọi thông tin chưa xác nhận đều gắn nhãn [PLACEHOLDER].

window.MELODY_CONTENT = {
  lang: "vi",
  altLangUrl: "en/",
  brandName: "Melody – Nghỉ dưỡng, Trải nghiệm & Chăm sóc Sức khỏe",
  tagline: "Nghỉ giữa thiên nhiên – Trải nghiệm bản địa – Chăm sóc thân tâm",
  primaryCta: "Nhận tư vấn kỳ nghỉ phù hợp",

  nav: [
    { href: "#gioi-thieu", label: "Giới thiệu" },
    { href: "#hanh-trinh", label: "Hành trình" },
    { href: "#phong-nghi", label: "Phòng nghỉ" },
    { href: "#cham-soc-suc-khoe", label: "Chăm sóc sức khỏe" },
    { href: "#trai-nghiem", label: "Trải nghiệm" },
    { href: "#thu-vien", label: "Thư viện" },
    { href: "#lien-he", label: "Liên hệ" }
  ],

  hero: {
    eyebrow: "Melody – Nghỉ dưỡng, Trải nghiệm & Chăm sóc Sức khỏe",
    headline: "Một kỳ nghỉ không chỉ để đi xa, mà để trở về khỏe mạnh hơn.",
    description:
      "Tận hưởng không gian thiên nhiên yên bình, khám phá trải nghiệm bản địa và lựa chọn hành trình chăm sóc sức khỏe phù hợp cho gia đình, cặp đôi, hội nhóm và doanh nghiệp.",
    secondaryCta: "Khám phá hành trình",
    poster: "assets/images/image4.jpeg",
    videoSrc: "", // [PLACEHOLDER: Điền video ngang 16:9 thật của Melody khi có]
    highlights: [
      "Nghỉ giữa thiên nhiên",
      "Trải nghiệm bản địa",
      "Chăm sóc thân tâm"
    ]
  },

  pillars: [
    {
      id: "nghi-duong",
      title: "Nghỉ dưỡng",
      summary: "Hệ thống 24 căn lưu trú giữa không gian xanh, ẩm thực tươi ngon và sự yên tĩnh tách biệt nhịp phố.",
      image: "assets/images/image6.jpeg",
      href: "#phong-nghi",
      linkText: "Xem phòng nghỉ"
    },
    {
      id: "trai-nghiem",
      title: "Trải nghiệm",
      summary: "Hoạt động ngoài trời, khám phá văn hóa – ẩm thực bản địa, lửa trại và kết nối gia đình, đội nhóm.",
      image: "assets/images/image9.jpeg",
      href: "#trai-nghiem",
      linkText: "Khám phá trải nghiệm"
    },
    {
      id: "cham-soc-suc-khoe",
      title: "Chăm sóc sức khỏe",
      summary: "Tắm khoáng nóng Onsen, xông hơi đá muối – thảo dược, massage, bấm huyệt và hành trình thân tâm nhiều ngày.",
      image: "assets/images/image3.jpeg",
      href: "#cham-soc-suc-khoe",
      linkText: "Xem gói chăm sóc sức khỏe"
    }
  ],

  journeys: [
    {
      id: "family",
      needValue: "Gia đình",
      title: "Gia đình nhiều thế hệ",
      image: "assets/images/image10.jpeg",
      desc: "Không gian an toàn, thoáng rộng cho ông bà thư giãn và trẻ nhỏ thỏa sức vận động.",
      benefits: [
        "Villa 2 phòng ngủ hoặc phòng gia đình kết nối",
        "Miễn phí ăn sáng cho tối đa 02 trẻ dưới 6 tuổi",
        "Khu vận động Sasuke, zipline, cầu trượt, hồ cá Koi",
        "Ẩm thực gia đình & tiện ích Onsen cho ông bà"
      ],
      cta: "Tư vấn kỳ nghỉ gia đình"
    },
    {
      id: "corporate",
      needValue: "Doanh nghiệp",
      title: "Doanh nghiệp & Đội nhóm",
      image: "assets/images/image9.jpeg",
      desc: "Tổ chức nghỉ dưỡng kết hợp họp, đào tạo, team building và Gala Dinner đồng bộ.",
      benefits: [
        "Lưu trú đoàn lớn với 24 căn (gồm Dorm 10, 20, 30)",
        "Hội trường tới 200 khách, màn LED 5m × 2.5m",
        "Sân team building, MC Gala & đốt lửa trại",
        "Hỗ trợ thuê xe khứ hồi 16–45 chỗ & xuất VAT"
      ],
      cta: "Nhận báo giá cho đoàn"
    },
    {
      id: "seniors",
      needValue: "Chăm sóc sức khỏe",
      title: "Trung niên & Người cao tuổi",
      image: "assets/images/image3.jpeg",
      desc: "Nhịp nghỉ chậm rãi, không gian tĩnh tại cùng liệu trình massage, bấm huyệt và nghỉ nhiều ngày.",
      benefits: [
        "Ngâm khoáng nóng Onsen & xông hơi thảo dược",
        "Massage trị liệu body, cổ vai gáy, ngâm chân thảo dược",
        "Không gian đi dạo xanh mát, yên tĩnh",
        "Chương trình nghỉ dưỡng sức khỏe nhiều ngày (ví dụ 5N4Đ)"
      ],
      cta: "Nhận lịch trình phù hợp"
    },
    {
      id: "couples",
      needValue: "Cặp đôi",
      title: "Cặp đôi & Kỷ niệm",
      image: "assets/images/image5.jpeg",
      desc: "Riêng tư giữa đồi xanh cho kỳ nghỉ cuối tuần, kỷ niệm ngày cưới hay tuần trăng mật.",
      benefits: [
        "Bungalow, Villa 1 PN hoặc Suite riêng tư view núi",
        "Bể bơi vô cực >200m² & nhiều góc chụp ảnh đẹp",
        "Thư giãn Onsen, xông hơi đá muối & Spa trị liệu",
        "Không gian café & bữa tối ấm cúng"
      ],
      cta: "Tư vấn kỳ nghỉ cặp đôi"
    },
    {
      id: "events",
      needValue: "Sự kiện",
      title: "Đám cưới, Sinh nhật & Sự kiện",
      image: "assets/images/image9.jpeg",
      desc: "Tổ chức tiệc thân mật ngoài trời hoặc trong hội trường kết hợp lưu trú trọn gói cho khách mời.",
      benefits: [
        "Không gian ngoài trời & hội trường 200 khách",
        "Thiết kế backdrop, bục sân khấu, âm thanh ánh sáng",
        "Thực đơn tiệc thiết kế theo yêu cầu",
        "Lưu trú đồng bộ cho gia đình & khách mời"
      ],
      cta: "Tư vấn tổ chức sự kiện"
    },
    {
      id: "training",
      needValue: "Đào tạo / Team building",
      title: "Đào tạo, CLB & Cộng đồng",
      image: "assets/images/image10.jpeg",
      desc: "Địa điểm lý tưởng cho khóa học, workshop, câu lạc bộ và chương trình retreat cộng đồng.",
      benefits: [
        "Hội trường đầy đủ âm thanh, ánh sáng, máy chiếu, màn LED",
        "Phòng tập thể Dorm 4–30 kết hợp phòng riêng cho giảng viên",
        "Ăn ở trọn gói & không gian giao lưu lửa trại",
        "Tách biệt ồn ào, tăng tập trung & kết nối"
      ],
      cta: "Nhận tư vấn địa điểm đào tạo"
    },
    {
      id: "international",
      needValue: "Khách quốc tế",
      title: "Khách quốc tế (International)",
      image: "assets/images/image4.jpeg",
      desc: "Trải nghiệm thiên nhiên, văn hóa bản địa Việt Nam, ẩm thực lành mạnh và nghỉ dưỡng dài ngày.",
      benefits: [
        "Authentic local Vietnamese cuisine & nature retreat",
        "Massage, acupressure & hot mineral Onsen",
        "Long-stay & off-season wellness options",
        "Transportation & English-speaking support"
      ],
      cta: "Plan Your Melody Experience"
    }
  ],

  packages: [
    {
      id: "pkg-family",
      name: "Kỳ nghỉ Gia đình 2 ngày 1 đêm",
      duration: "2 ngày 1 đêm",
      audience: "Gia đình nhiều thế hệ",
      image: "assets/images/image6.jpeg",
      priceLabel: "Phòng từ 4.200.000đ/đêm (Villa 2 PN)",
      highlights: [
        "Lưu trú Villa 2 phòng ngủ (4 người lớn) hoặc phòng kết nối",
        "Bao gồm ăn sáng + miễn phí 02 trẻ dưới 6 tuổi",
        "Miễn phí bể bơi vô cực, Onsen, khu vận động trẻ em Sasuke"
      ],
      needValue: "Gia đình"
    },
    {
      id: "pkg-couple",
      name: "Kỳ nghỉ Cặp đôi bình yên",
      duration: "2 ngày 1 đêm",
      audience: "Cặp đôi / Kỷ niệm",
      image: "assets/images/image5.jpeg",
      priceLabel: "Phòng từ 2.000.000đ/đêm (Bungalow / Villa 1 PN)",
      highlights: [
        "Bungalow hoặc Villa 1 phòng ngủ hướng thiên nhiên",
        "Miễn phí Onsen trong nhà, xông hơi đá muối & thảo dược",
        "Tùy chọn thêm liệu trình Massage trị liệu & bữa tối riêng"
      ],
      needValue: "Cặp đôi"
    },
    {
      id: "pkg-wellness-5d4n",
      name: "Hành trình Chăm sóc Thân Tâm 5 ngày 4 đêm",
      duration: "5 ngày 4 đêm",
      audience: "Trung niên, người cần phục hồi năng lượng",
      image: "assets/images/image3.jpeg",
      priceLabel: "Liên hệ để nhận lịch trình & báo giá",
      highlights: [
        "Lưu trú dài ngày giữa không gian xanh yên tĩnh",
        "Kết hợp Onsen, xông hơi thảo dược, massage & bấm huyệt",
        "[PLACEHOLDER: Lịch trình chi tiết từng ngày cập nhật sau khi duyệt]"
      ],
      needValue: "Chăm sóc sức khỏe",
      featured: true
    },
    {
      id: "pkg-corporate",
      name: "Gói Doanh nghiệp & Team building",
      duration: "1 ngày hoặc 2 ngày 1 đêm",
      audience: "Đoàn 20 – 200 khách",
      image: "assets/images/image9.jpeg",
      priceLabel: "Teambuilding từ 3.000.000đ · Hội trường từ 3.000.000đ/ca",
      highlights: [
        "Lưu trú đồng bộ Dorm 10/20/30 kết hợp Villa/Bungalow",
        "Hội trường 200 khách có màn LED 5m × 2.5m (giảm 50% cho khách Melody)",
        "Tùy chọn MC Gala, đốt lửa trại & thuê xe khứ hồi 16–45 chỗ"
      ],
      needValue: "Doanh nghiệp"
    },
    {
      id: "pkg-training",
      name: "Gói Đào tạo & Retreat Cộng đồng",
      duration: "2 – 5 ngày",
      audience: "Nhà đào tạo, CLB, cộng đồng",
      image: "assets/images/image10.jpeg",
      priceLabel: "Liên hệ theo quy mô lớp",
      highlights: [
        "Không gian hội trường / phòng họp trang bị âm thanh – ánh sáng",
        "Ăn ở trọn gói giúp học viên tập trung sâu",
        "Kết hợp hoạt động kết nối ngoài trời & thư giãn cuối ngày"
      ],
      needValue: "Đào tạo / Team building"
    },
    {
      id: "pkg-wedding",
      name: "Gói Đám cưới, Sinh nhật & Sự kiện riêng",
      duration: "Theo kịch bản sự kiện",
      audience: "Gia đình, cặp đôi, nhóm riêng",
      image: "assets/images/image9.jpeg",
      priceLabel: "Backdrop từ 1.500.000đ · Liên hệ trọn gói",
      highlights: [
        "Tùy chọn không gian sân vườn ngoài trời hoặc hội trường",
        "Thiết kế backdrop, bục sân khấu & thực đơn tiệc riêng",
        "Lưu trú đồng bộ cho gia đình và khách mời ở lại"
      ],
      needValue: "Sự kiện"
    },
    {
      id: "pkg-international",
      name: "Local Experience for International Guests",
      duration: "Flexible / Long-stay",
      audience: "International travelers",
      image: "assets/images/image4.jpeg",
      priceLabel: "Contact for tailored itinerary",
      highlights: [
        "Nature retreat, Vietnamese local cuisine & cultural immersion",
        "Mineral Onsen, herbal steam, massage & acupressure",
        "English-speaking assistance & transfer arrangements"
      ],
      needValue: "Khách quốc tế"
    }
  ],

  wellness: {
    kicker: "Chương trình ưu tiên",
    title: "Hành trình Chăm sóc Thân Tâm giữa thiên nhiên",
    lead: "Không tạo cảm giác phòng khám hay bệnh viện — Melody mang đến không gian tĩnh tại để cơ thể nghỉ ngơi đúng nghĩa, thư giãn sâu và tái tạo năng lượng tự nhiên.",
    image: "assets/images/image3.jpeg",
    timeline: [
      {
        phase: "Buổi sáng",
        title: "Đón nắng sớm & vận động nhẹ",
        desc: "Thở sâu giữa khuôn viên xanh, bữa sáng thanh đạm và dạo bộ thư giãn. [PLACEHOLDER: Bổ sung hoạt động dưỡng sinh/yoga khi xác nhận lịch thực tế]"
      },
      {
        phase: "Buổi chiều",
        title: "Khoáng nóng Onsen, Xông hơi & Trị liệu",
        desc: "Sục khoáng nóng Onsen trong nhà, xông hơi đá muối Himalaya – thảo dược, kết hợp massage trị liệu body / cổ vai gáy / bấm huyệt theo đăng ký."
      },
      {
        phase: "Buổi tối",
        title: "Ẩm thực cân bằng & giấc ngủ sâu",
        desc: "Bữa tối ấm bụng từ nguyên liệu địa phương, ngâm chân thảo dược và nghỉ ngơi trong không gian yên tĩnh tách biệt."
      }
    ],
    suitableFor: [
      "Người làm việc cường độ cao cần giải tỏa căng thẳng, tái tạo năng lượng",
      "Người trung niên và người cao tuổi mong muốn nhịp nghỉ dưỡng nhẹ nhàng nhiều ngày",
      "Gia đình muốn dành tặng bố mẹ một kỳ nghỉ chăm sóc sức khỏe ý nghĩa"
    ],
    disclaimer:
      "Lưu ý sức khỏe: Các hoạt động tại Melody tập trung vào thư giãn, chăm sóc thân tâm và tái tạo năng lượng; không thay thế khám, chẩn đoán hoặc phác đồ điều trị y khoa. Quý khách có tình trạng sức khỏe đặc biệt vui lòng thông báo trước khi tham gia xông hơi, tắm khoáng nóng hoặc massage/bấm huyệt.",
    specialistNote: "[PLACEHOLDER: Thông tin người phụ trách chuyên môn sẽ được công bố sau khi chủ dự án xác nhận hồ sơ.]"
  },

  rooms: [
    {
      id: "superior",
      name: "Phòng Tiêu chuẩn",
      enName: "Superior",
      qty: 5,
      stdGuests: 2,
      filters: ["couple", "senior"],
      area: "[Chờ cập nhật m²]",
      bed: "[Chờ cập nhật loại giường]",
      view: "Hướng vườn / thiên nhiên",
      amenities: ["Ăn sáng tiêu chuẩn", "Miễn phí Onsen & bể bơi vô cực", "Xông hơi đá muối & thảo dược"],
      weekday: 1500000,
      saturday: 1800000,
      holiday: 1980000,
      images: ["assets/images/image6.jpeg", "assets/images/image5.jpeg"]
    },
    {
      id: "vip",
      name: "Phòng Vip",
      enName: "Junior Suite",
      qty: 2,
      stdGuests: 2,
      filters: ["couple", "senior"],
      area: "[Chờ cập nhật m²]",
      bed: "[Chờ cập nhật loại giường]",
      view: "Hướng đồi xanh",
      amenities: ["Không gian rộng rãi", "Ăn sáng tiêu chuẩn", "Miễn phí Onsen & tiện ích toàn khu"],
      weekday: 1800000,
      saturday: 2100000,
      holiday: 2310000,
      images: ["assets/images/image5.jpeg", "assets/images/image6.jpeg"]
    },
    {
      id: "vvip",
      name: "Phòng V.Vip",
      enName: "Suite",
      qty: 1,
      stdGuests: 2,
      filters: ["couple", "senior"],
      area: "[Chờ cập nhật m²]",
      bed: "[Chờ cập nhật loại giường]",
      view: "Toàn cảnh thiên nhiên",
      amenities: ["Hạng phòng cao cấp nhất", "Bồn tắm thư giãn", "Ăn sáng & toàn bộ tiện ích miễn phí"],
      weekday: 2200000,
      saturday: 2500000,
      holiday: 2750000,
      images: ["assets/images/image5.jpeg", "assets/images/image6.jpeg"]
    },
    {
      id: "bungalow",
      name: "Bungalow",
      enName: "Bungalow",
      qty: 5,
      stdGuests: 2,
      filters: ["couple", "senior"],
      area: "[Chờ cập nhật m²]",
      bed: "[Chờ cập nhật loại giường]",
      view: "Sân vườn riêng tư",
      amenities: ["Nhà biệt lập gần thiên nhiên", "Ăn sáng tiêu chuẩn", "Miễn phí Onsen & bể bơi vô cực"],
      weekday: 2000000,
      saturday: 2300000,
      holiday: 2530000,
      images: ["assets/images/image6.jpeg", "assets/images/image4.jpeg"]
    },
    {
      id: "villa1",
      name: "Villa (1 phòng ngủ)",
      enName: "Villa One Bedroom",
      qty: 4,
      stdGuests: 2,
      filters: ["couple", "family", "senior"],
      area: "[Chờ cập nhật m²]",
      bed: "[Chờ cập nhật loại giường]",
      view: "Hướng vườn / núi",
      amenities: ["Không gian Villa riêng tư", "Ăn sáng tiêu chuẩn", "Miễn phí Onsen & xông hơi"],
      weekday: 2000000,
      saturday: 2300000,
      holiday: 2530000,
      images: ["assets/images/image5.jpeg", "assets/images/image6.jpeg"]
    },
    {
      id: "villa2",
      name: "Villa (2 phòng ngủ)",
      enName: "Villa Two Bedroom",
      qty: 2,
      stdGuests: 4,
      filters: ["family", "senior"],
      area: "[Chờ cập nhật m²]",
      bed: "[Chờ cập nhật loại giường]",
      view: "Hướng thiên nhiên thoáng rộng",
      amenities: ["Phù hợp gia đình 2–3 thế hệ", "Miễn phí 02 bé dưới 6 tuổi", "Đầy đủ tiện ích miễn phí"],
      weekday: 4200000,
      saturday: 4500000,
      holiday: 4950000,
      images: ["assets/images/image5.jpeg", "assets/images/image6.jpeg"]
    },
    {
      id: "dorm4",
      name: "Phòng Tập thể 4",
      enName: "Dorm 4",
      qty: 1,
      stdGuests: 4,
      filters: ["family", "group"],
      area: "[Chờ cập nhật m²]",
      bed: "Giường tập thể 4 khách",
      view: "Hướng thiên nhiên",
      amenities: ["Phù hợp gia đình nhỏ / nhóm bạn", "Ăn sáng & toàn bộ tiện ích miễn phí"],
      weekday: 2500000,
      saturday: 2800000,
      holiday: 3080000,
      images: ["assets/images/image6.jpeg", "assets/images/image5.jpeg"]
    },
    {
      id: "dorm8",
      name: "Phòng Tập thể 8",
      enName: "Dorm 8",
      qty: 1,
      stdGuests: 8,
      filters: ["group"],
      area: "[Chờ cập nhật m²]",
      bed: "Giường tầng gỗ 8 khách",
      view: "Hướng đồi xanh",
      amenities: ["Tối ưu cho nhóm bạn / đội nhóm", "Ăn sáng & toàn bộ tiện ích miễn phí"],
      weekday: 4500000,
      saturday: 4800000,
      holiday: 5280000,
      images: ["assets/images/image6.jpeg", "assets/images/image9.jpeg"]
    },
    {
      id: "dorm10",
      name: "Phòng Tập thể 10",
      enName: "Dorm 10",
      qty: 1,
      stdGuests: 10,
      filters: ["group"],
      area: "[Chờ cập nhật m²]",
      bed: "Giường tầng gỗ 10 khách",
      view: "Hướng đồi xanh",
      amenities: ["Phù hợp đoàn 10 khách", "Ăn sáng & toàn bộ tiện ích miễn phí"],
      weekday: 5600000,
      saturday: 5900000,
      holiday: 6490000,
      images: ["assets/images/image6.jpeg", "assets/images/image9.jpeg"]
    },
    {
      id: "dorm20",
      name: "Phòng Tập thể 20",
      enName: "Dorm 20",
      qty: 1,
      stdGuests: 20,
      filters: ["group"],
      area: "[Chờ cập nhật m²]",
      bed: "Không gian tập thể 20 khách",
      view: "Khuôn viên xanh",
      amenities: ["Phù hợp doanh nghiệp / lớp đào tạo", "Ăn sáng & toàn bộ tiện ích miễn phí"],
      weekday: 9000000,
      saturday: 10000000,
      holiday: 11000000,
      images: ["assets/images/image9.jpeg", "assets/images/image6.jpeg"]
    },
    {
      id: "dorm30",
      name: "Phòng Tập thể 30",
      enName: "Dorm 30",
      qty: 1,
      stdGuests: 30,
      filters: ["group"],
      area: "[Chờ cập nhật m²]",
      bed: "Không gian tập thể 30 khách",
      view: "Khuôn viên xanh",
      amenities: ["Phù hợp đoàn lớn / team building", "Ăn sáng & toàn bộ tiện ích miễn phí"],
      weekday: 13000000,
      saturday: 14000000,
      holiday: 15400000,
      images: ["assets/images/image9.jpeg", "assets/images/image6.jpeg"]
    }
  ],

  surcharges: { adult: 400000, child: 200000, extraBed: 200000 },

  dayServices: [
    { name: "Dịch vụ trong ngày cơ bản", audience: "Trẻ em dưới 3 tuổi", price: 0, note: "Miễn phí" },
    { name: "Dịch vụ trong ngày cơ bản", audience: "Trẻ em từ 3–11 tuổi", price: 150000 },
    { name: "Dịch vụ trong ngày cơ bản", audience: "Người lớn", price: 250000 },
    { name: "Combo trong ngày cơ bản", audience: "Trẻ em từ 3–11 tuổi", price: 350000 },
    { name: "Combo trong ngày cơ bản", audience: "Người lớn", price: 500000 },
    { name: "Combo trong ngày cao cấp", audience: "Người lớn", price: 800000 }
  ],

  spaServices: [
    { group: "Massage trị liệu", name: "Massage trị liệu body 60'", price: 400000 },
    { group: "Massage trị liệu", name: "Massage trị liệu body 90'", price: 550000 },
    { group: "Massage trị liệu", name: "Massage trị liệu body 120'", price: 700000 },
    { group: "Massage trị liệu", name: "Massage trị liệu cổ vai gáy 30'", price: 250000 },
    { group: "Massage trị liệu", name: "Massage trị liệu cổ vai gáy 60'", price: 400000 },
    { group: "Massage trị liệu", name: "Massage trị liệu thận 60'", price: 400000 },
    { group: "Spa thư giãn khác", name: "Ngâm chân thảo dược", price: 50000 },
    { group: "Spa thư giãn khác", name: "Gội đầu thư giãn (35')", price: 80000 },
    { group: "Spa thư giãn khác", name: "Gội đầu dưỡng sinh (60')", price: 250000 },
    { group: "Spa thư giãn khác", name: "Massage chân 30'", price: 150000 },
    { group: "Spa thư giãn khác", name: "Massage chân 60'", price: 250000 }
  ],

  eventsServices: [
    { group: "Teambuilding & Gala", name: "Teambuilding không đồ hơi (dưới 30 người)", price: 3000000, note: "" },
    { group: "Teambuilding & Gala", name: "Teambuilding không đồ bơm hơi (30–50 người)", price: 3500000, note: "" },
    { group: "Teambuilding & Gala", name: "Teambuilding có đồ hơi (dưới 50 người)", price: 4500000, note: "" },
    { group: "Teambuilding & Gala", name: "MC Gala Dinner", price: 2500000, note: "Dẫn chương trình & 1–3 mini game" },
    { group: "Hội trường & Bổ trợ", name: "Hội trường 200 khách – 1 ca (4 tiếng)", price: 3000000, note: "Loa, mic, màn LED 5×2.5m, mixer, ánh sáng, sân khấu (giá đã giảm 50% cho khách Melody)" },
    { group: "Hội trường & Bổ trợ", name: "Hội trường 200 khách – 1 ngày", price: 7500000, note: "Đầy đủ âm thanh, màn LED, ánh sáng cao cấp (giá đã giảm 50% cho khách Melody)" },
    { group: "Hội trường & Bổ trợ", name: "Loa + mic cơ bản + máy chiếu", price: 500000, note: "Sử dụng tại nhà hàng tầng 1" },
    { group: "Hội trường & Bổ trợ", name: "Đốt lửa trại", price: 500000, note: "Không gian ngoài trời" },
    { group: "Backdrop & Sân khấu", name: "Backdrop tròn không bóng", price: 1500000, note: "Bao gồm thiết kế" },
    { group: "Backdrop & Sân khấu", name: "Thêm bóng vào backdrop", price: 1000000, note: "" },
    { group: "Backdrop & Sân khấu", name: "Backdrop chữ nhật 2.5m × 3m", price: 1500000, note: "Bao gồm thiết kế" },
    { group: "Backdrop & Sân khấu", name: "Backdrop chữ nhật 2.5m × 4m", price: 2000000, note: "Bao gồm thiết kế" },
    { group: "Backdrop & Sân khấu", name: "Backdrop chữ nhật 3m × 5m", price: 2500000, note: "Bao gồm thiết kế" },
    { group: "Backdrop & Sân khấu", name: "Bục sân khấu nhỏ 2m × 3m × 50cm", price: 600000, note: "" },
    { group: "Backdrop & Sân khấu", name: "Bục sân khấu to 3m × 6m × 50cm", price: 1200000, note: "" },
    { group: "Backdrop & Sân khấu", name: "Thuê khung căng backdrop", price: 300000, note: "" },
    { group: "Backdrop & Sân khấu", name: "Thuê khung căng + bắn treo bạt", price: 600000, note: "" }
  ],

  shuttleServices: [
    { id: "car7", name: "Thuê xe 7 chỗ khứ hồi", weekday: 1600000, weekend: 2100000 },
    { id: "car16", name: "Thuê xe 16 chỗ khứ hồi", weekday: 2000000, weekend: 2400000 },
    { id: "car29", name: "Thuê xe 29 chỗ khứ hồi", weekday: 2900000, weekend: 3400000 },
    { id: "car35", name: "Thuê xe 35 chỗ khứ hồi", weekday: 4200000, weekend: 4900000 },
    { id: "car45", name: "Thuê xe 45 chỗ khứ hồi", weekday: 4900000, weekend: 5900000 }
  ],

  activities: [
    { category: "Thiên nhiên", title: "Bể bơi vô cực & khuôn viên xanh", desc: "Bể bơi vô cực >200m², con đường mây, vườn hồng, nhà Hobbit, hồ cá Koi, bánh xe nước." },
    { category: "Văn hóa & Bản địa", title: "Trải nghiệm văn hóa địa phương", desc: "Nhảy sạp giao lưu, tắm lá thảo dược người Dao Đỏ và các hoạt động bản địa theo mùa." },
    { category: "Ẩm thực", title: "Nhà hàng & Bộ sưu tập đồ uống", desc: "Thực đơn món ăn chế biến tươi ngon cùng café view đồi, trà thảo mộc và nước ép." },
    { category: "Gia đình & Trẻ em", title: "Khu vui chơi vận động miễn phí", desc: "Sasuke trẻ em, zipline, cầu trượt, xích đu, đá bóng, cầu lông, bóng chuyền, bóng rổ, tô tượng." },
    { category: "Người trung niên", title: "Thư giãn & vận động nhẹ", desc: "Dạo bộ giữa thiên nhiên yên tĩnh, ngâm khoáng nóng Onsen, xông hơi thảo dược và ngâm chân." },
    { category: "Đội nhóm", title: "Team building & Lửa trại / Gala", desc: "Sân team building rộng rãi, đốt lửa trại ngoài trời, karaoke dưới lòng đất và Gala Dinner." },
    { category: "Thân tâm", title: "Massage, Bấm huyệt & Spa", desc: "Massage trị liệu body, cổ vai gáy, thận, gội đầu dưỡng sinh và các hoạt động thư giãn thân tâm." }
  ],

  gallery: [
    { tab: "overview", type: "video", title: "Toàn cảnh không gian xanh Melody", duration: "02:36", src: "assets/videos/melody-overview.mp4", poster: "assets/videos/poster-1.jpg", aspect: "9/16" },
    { tab: "wellness", type: "video", title: "Tái tạo năng lượng & hoạt động ngoài trời", duration: "02:59", src: "assets/videos/melody-wellness.mp4", poster: "assets/videos/poster-2.jpg", aspect: "9/16" },
    { tab: "overview", type: "image", title: "Bể bơi vô cực, hồ Koi, rừng trúc & Onsen", src: "assets/images/image4.jpeg" },
    { tab: "rooms", type: "image", title: "Không gian lưu trú Melody Nature Stay", src: "assets/images/image6.jpeg" },
    { tab: "rooms", type: "image", title: "Phòng nghỉ, bồn tắm & Bungalow", src: "assets/images/image5.jpeg" },
    { tab: "wellness", type: "image", title: "Onsen, Spa trị liệu, Xông hơi & Lá Dao Đỏ", src: "assets/images/image3.jpeg" },
    { tab: "family", type: "image", title: "Ẩm thực nhà hàng Melody", src: "assets/images/image8.jpeg" },
    { tab: "family", type: "image", title: "Bộ sưu tập đồ uống & Café", src: "assets/images/image7.jpeg" },
    { tab: "corporate", type: "image", title: "Teambuilding, Gala Dinner & Nhảy sạp", src: "assets/images/image9.jpeg" },
    { tab: "events", type: "image", title: "Kết nối gia đình, doanh nghiệp & đào tạo", src: "assets/images/image10.jpeg" },
    { tab: "international", type: "image", title: "Hệ sinh thái 08 trải nghiệm bản địa", src: "assets/images/image2.jpeg" }
  ],

  testimonials: [
    {
      isPlaceholder: true,
      name: "[PLACEHOLDER: Tên khách hàng / Đoàn thật]",
      journey: "Kỳ nghỉ gia đình / Doanh nghiệp",
      time: "[Thời gian trải nghiệm]",
      quote: "Khung hiển thị cảm nhận thật từ khách hàng đã trải nghiệm tại Melody. Chỉ xuất bản nhận xét và ảnh/video đã được khách đồng ý sử dụng — không tự tạo đánh giá giả."
    },
    {
      isPlaceholder: true,
      name: "[PLACEHOLDER: Đại diện đoàn doanh nghiệp / Lớp đào tạo]",
      journey: "Đào tạo & Team building",
      time: "[Thời gian trải nghiệm]",
      quote: "Khung hiển thị phản hồi thực tế về lưu trú, hội trường 200 khách và hậu cần đoàn."
    },
    {
      isPlaceholder: true,
      name: "[PLACEHOLDER: Khách trải nghiệm chăm sóc sức khỏe / Quốc tế]",
      journey: "Hành trình Chăm sóc Thân Tâm",
      time: "[Thời gian trải nghiệm]",
      quote: "Khung hiển thị cảm nhận thực tế về không gian thiên nhiên, ẩm thực và dịch vụ thư giãn."
    }
  ],

  faqs: [
    { q: "Melody nằm ở đâu?", a: "[PLACEHOLDER: Điền địa chỉ chính xác và hướng dẫn đường đi sau khi chủ dự án xác nhận.]" },
    { q: "Có phù hợp cho gia đình có trẻ nhỏ không?", a: "Rất phù hợp. Giá phòng miễn phí ăn sáng cho tối đa 02 trẻ dưới 6 tuổi và miễn phí toàn bộ khu vui chơi trẻ em (vận động Sasuke, zipline, cầu trượt, xích đu, sân thể thao)." },
    { q: "Có phù hợp cho người cao tuổi không?", a: "Phù hợp. Không gian xanh yên tĩnh, có các hạng phòng riêng tư, bể sục khoáng nóng Onsen trong nhà, xông hơi thảo dược và dịch vụ massage trị liệu, ngâm chân thảo dược." },
    { q: "Gói chăm sóc sức khỏe gồm những gì?", a: "Kết hợp lưu trú giữa thiên nhiên, tắm khoáng nóng Onsen, xông hơi đá muối – thảo dược, massage trị liệu/bấm huyệt và ẩm thực cân bằng. [PLACEHOLDER: Lịch trình chi tiết gói 5 ngày 4 đêm cập nhật sau khi duyệt.]" },
    { q: "Massage / bấm huyệt có cần đăng ký trước không?", a: "Quý khách nên đăng ký trước khi đặt phòng hoặc ngay khi nhận phòng để Melody sắp xếp khung giờ và kỹ thuật viên chu đáo nhất." },
    { q: "Có nhận đoàn doanh nghiệp không?", a: "Có. Melody có 24 căn lưu trú (bao gồm các phòng tập thể Dorm 10, 20, 30), hội trường sức chứa tới 200 khách có màn LED 5m × 2.5m, sân team building và dịch vụ thuê xe 16–45 chỗ." },
    { q: "Có tổ chức đám cưới, sinh nhật và sự kiện riêng không?", a: "Có. Melody cung cấp không gian ngoài trời và hội trường, thiết kế backdrop, bục sân khấu, âm thanh – ánh sáng, thực đơn tiệc và lưu trú cho khách mời." },
    { q: "Có hỗ trợ khách quốc tế không?", a: "Có. Melody cung cấp trải nghiệm nghỉ dưỡng thiên nhiên, ẩm thực Việt Nam, dịch vụ massage/Onsen, tùy chọn lưu trú dài ngày và hỗ trợ đặt xe đưa đón. [PLACEHOLDER: Xác nhận phạm vi nhân sự hỗ trợ tiếng Anh trực tiếp.]" },
    { q: "Chính sách đặt cọc và hủy phòng thế nào?", a: "[PLACEHOLDER: Điền chính sách đặt cọc, đổi ngày và hoàn/hủy chính thức sau khi chủ dự án xác nhận.]" },
    { q: "Có dịch vụ xe đưa đón không?", a: "Có. Melody hỗ trợ thuê xe khứ hồi 7 chỗ (1,6–2,1 triệu), 16 chỗ (2,0–2,4 triệu), 29 chỗ (2,9–3,4 triệu), 35 chỗ (4,2–4,9 triệu) và 45 chỗ (4,9–5,9 triệu) tùy ngày thường hay cuối tuần." }
  ]
};
