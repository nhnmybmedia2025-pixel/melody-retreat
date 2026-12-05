// Dữ liệu Bảng giá & Chính sách Melody Retreat năm 2026 (chuẩn hóa từ bảng giá niêm yết & CTV)

window.MELODY_DATA = {
  rooms: [
    {
      id: "superior",
      stt: 1,
      name: "Tiêu chuẩn",
      enName: "Superior",
      qty: 5,
      stdGuests: 2,
      category: "Phòng đôi",
      weekday: 1500000,
      saturday: 1800000,
      holiday: 1980000,
      ctvWeekday: 1275000,
      ctvSaturday: 1620000,
      ctvHoliday: 1782000
    },
    {
      id: "vip",
      stt: 5,
      name: "Phòng Vip",
      enName: "Junior Suite",
      qty: 2,
      stdGuests: 2,
      category: "Phòng đôi",
      weekday: 1800000,
      saturday: 2100000,
      holiday: 2310000,
      ctvWeekday: 1530000,
      ctvSaturday: 1890000,
      ctvHoliday: 2079000
    },
    {
      id: "vvip",
      stt: 6,
      name: "Phòng V.Vip",
      enName: "Suite",
      qty: 1,
      stdGuests: 2,
      category: "Phòng đôi",
      weekday: 2200000,
      saturday: 2500000,
      holiday: 2750000,
      ctvWeekday: 1870000,
      ctvSaturday: 2250000,
      ctvHoliday: 2475000
    },
    {
      id: "bungalow",
      stt: 9,
      name: "Bungalow",
      enName: "Bungalow",
      qty: 5,
      stdGuests: 2,
      category: "Bungalow & Villa",
      weekday: 2000000,
      saturday: 2300000,
      holiday: 2530000,
      ctvWeekday: 1700000,
      ctvSaturday: 2070000,
      ctvHoliday: 2277000
    },
    {
      id: "villa1",
      stt: 7,
      name: "Villa (1 phòng ngủ)",
      enName: "Villa One Bedroom",
      qty: 4,
      stdGuests: 2,
      category: "Bungalow & Villa",
      weekday: 2000000,
      saturday: 2300000,
      holiday: 2530000,
      ctvWeekday: 1700000,
      ctvSaturday: 2070000,
      ctvHoliday: 2277000
    },
    {
      id: "villa2",
      stt: 8,
      name: "Villa (2 phòng ngủ)",
      enName: "Villa Two Bedroom",
      qty: 2,
      stdGuests: 4,
      category: "Bungalow & Villa",
      weekday: 4200000,
      saturday: 4500000,
      holiday: 4950000,
      ctvWeekday: 3570000,
      ctvSaturday: 4050000,
      ctvHoliday: 4455000
    },
    {
      id: "dorm4",
      stt: 2,
      name: "Tập thể 4",
      enName: "Dorm 4",
      qty: 1,
      stdGuests: 4,
      category: "Phòng tập thể",
      weekday: 2500000,
      saturday: 2800000,
      holiday: 3080000,
      ctvWeekday: 2125000,
      ctvSaturday: 2520000,
      ctvHoliday: 2772000
    },
    {
      id: "dorm8",
      stt: 3,
      name: "Tập thể 8",
      enName: "Dorm 8",
      qty: 1,
      stdGuests: 8,
      category: "Phòng tập thể",
      weekday: 4500000,
      saturday: 4800000,
      holiday: 5280000,
      ctvWeekday: 3825000,
      ctvSaturday: 4320000,
      ctvHoliday: 4752000
    },
    {
      id: "dorm10",
      stt: 4,
      name: "Tập thể 10",
      enName: "Dorm 10",
      qty: 1,
      stdGuests: 10,
      category: "Phòng tập thể",
      weekday: 5600000,
      saturday: 5900000,
      holiday: 6490000,
      ctvWeekday: 4760000,
      ctvSaturday: 5310000,
      ctvHoliday: 5841000
    },
    {
      id: "dorm20",
      stt: 10,
      name: "Tập thể 20",
      enName: "Dorm 20",
      qty: 1,
      stdGuests: 20,
      category: "Phòng tập thể",
      weekday: 9000000,
      saturday: 10000000,
      holiday: 11000000,
      ctvWeekday: 7650000,
      ctvSaturday: 9000000,
      ctvHoliday: 9900000
    },
    {
      id: "dorm30",
      stt: 11,
      name: "Tập thể 30",
      enName: "Dorm 30",
      qty: 1,
      stdGuests: 30,
      category: "Phòng tập thể",
      weekday: 13000000,
      saturday: 14000000,
      holiday: 15400000,
      ctvWeekday: 11050000,
      ctvSaturday: 12600000,
      ctvHoliday: 13860000
    }
  ],

  surcharges: {
    adult: 400000,
    child: 200000,
    extraBed: 200000
  },

  dayServices: [
    { name: "Dịch vụ trong ngày cơ bản", audience: "Trẻ em dưới 3 tuổi", price: 0, discount: 0, ctv: 0, note: "Miễn phí" },
    { name: "Dịch vụ trong ngày cơ bản", audience: "Trẻ em từ 3–11 tuổi", price: 150000, discount: 50000, ctv: 100000 },
    { name: "Dịch vụ trong ngày cơ bản", audience: "Người lớn", price: 250000, discount: 50000, ctv: 200000 },
    { name: "Combo trong ngày cơ bản", audience: "Trẻ em từ 3–11 tuổi", price: 350000, discount: 60000, ctv: 290000 },
    { name: "Combo trong ngày cơ bản", audience: "Người lớn", price: 500000, discount: 80000, ctv: 420000 },
    { name: "Combo trong ngày cao cấp", audience: "Người lớn", price: 800000, discount: 100000, ctv: 700000 }
  ],

  spaServices: [
    { group: "Massage trị liệu", name: "Massage trị liệu body 60'", price: 400000, discount: 40000, ctv: 360000 },
    { group: "Massage trị liệu", name: "Massage trị liệu body 90'", price: 550000, discount: 55000, ctv: 495000 },
    { group: "Massage trị liệu", name: "Massage trị liệu body 120'", price: 700000, discount: 70000, ctv: 630000 },
    { group: "Massage trị liệu", name: "Massage trị liệu cổ vai gáy 30'", price: 250000, discount: 25000, ctv: 225000 },
    { group: "Massage trị liệu", name: "Massage trị liệu cổ vai gáy 60'", price: 400000, discount: 40000, ctv: 360000 },
    { group: "Massage trị liệu", name: "Massage trị liệu thận 60'", price: 400000, discount: 40000, ctv: 360000 },
    { group: "Spa thư giãn khác", name: "Ngâm chân thảo dược", price: 50000, discount: 5000, ctv: 45000 },
    { group: "Spa thư giãn khác", name: "Gội đầu thư giãn (35')", price: 80000, discount: 8000, ctv: 72000 },
    { group: "Spa thư giãn khác", name: "Gội đầu dưỡng sinh (60')", price: 250000, discount: 25000, ctv: 225000 },
    { group: "Spa thư giãn khác", name: "Massage chân 30'", price: 150000, discount: 15000, ctv: 135000 },
    { group: "Spa thư giãn khác", name: "Massage chân 60'", price: 250000, discount: 25000, ctv: 225000 }
  ],

  eventsServices: [
    { group: "Teambuilding & Gala", name: "Teambuilding không đồ hơi (dưới 30 người)", price: 3000000, ctv: 2700000, note: "" },
    { group: "Teambuilding & Gala", name: "Teambuilding không đồ bơm hơi (30–50 người)", price: 3500000, ctv: 3150000, note: "" },
    { group: "Teambuilding & Gala", name: "Teambuilding có đồ hơi (dưới 50 người)", price: 4500000, ctv: 4050000, note: "" },
    { group: "Teambuilding & Gala", name: "MC Gala Dinner", price: 2500000, ctv: 2250000, note: "Dẫn chương trình & tổ chức 1–3 mini game" },
    { group: "Hội trường & Bổ trợ", name: "Hội trường 200 khách – 1 ca (4 tiếng)", price: 3000000, ctv: 2700000, note: "Loa, mic, màn LED 5×2.5m, mixer, đèn sự kiện, máy khói, sân khấu (đã giảm 50% cho khách Melody)" },
    { group: "Hội trường & Bổ trợ", name: "Hội trường 200 khách – 1 ngày", price: 7500000, ctv: 6750000, note: "Đầy đủ âm thanh, màn LED, ánh sáng cao cấp (đã giảm 50% cho khách Melody)" },
    { group: "Hội trường & Bổ trợ", name: "Loa + mic cơ bản + máy chiếu", price: 500000, ctv: 500000, note: "Sử dụng tại nhà hàng tầng 1" },
    { group: "Hội trường & Bổ trợ", name: "Đốt lửa trại", price: 500000, ctv: 500000, note: "Không gian ngoài trời" },
    { group: "Backdrop & Sân khấu", name: "Backdrop tròn không bóng", price: 1500000, ctv: 1350000, note: "Bao gồm thiết kế back" },
    { group: "Backdrop & Sân khấu", name: "Thêm bóng vào backdrop", price: 1000000, ctv: 1000000, note: "" },
    { group: "Backdrop & Sân khấu", name: "Backdrop chữ nhật 2.5m × 3m", price: 1500000, ctv: 1350000, note: "Bao gồm thiết kế back" },
    { group: "Backdrop & Sân khấu", name: "Backdrop chữ nhật 2.5m × 4m", price: 2000000, ctv: 1800000, note: "Bao gồm thiết kế back" },
    { group: "Backdrop & Sân khấu", name: "Backdrop chữ nhật 3m × 5m", price: 2500000, ctv: 2250000, note: "Bao gồm thiết kế back" },
    { group: "Backdrop & Sân khấu", name: "Bục sân khấu nhỏ 2m × 3m × 50cm", price: 600000, ctv: 540000, note: "" },
    { group: "Backdrop & Sân khấu", name: "Bục sân khấu to 3m × 6m × 50cm", price: 1200000, ctv: 1080000, note: "" },
    { group: "Backdrop & Sân khấu", name: "Thuê khung căng backdrop", price: 300000, ctv: 270000, note: "" },
    { group: "Backdrop & Sân khấu", name: "Thuê khung căng + bắn treo bạt", price: 600000, ctv: 540000, note: "" }
  ],

  shuttleServices: [
    { id: "car7", name: "Thuê xe 7 chỗ khứ hồi", weekday: 1600000, weekend: 2100000 },
    { id: "car16", name: "Thuê xe 16 chỗ khứ hồi", weekday: 2000000, weekend: 2400000 },
    { id: "car29", name: "Thuê xe 29 chỗ khứ hồi", weekday: 2900000, weekend: 3400000 },
    { id: "car35", name: "Thuê xe 35 chỗ khứ hồi", weekday: 4200000, weekend: 4900000 },
    { id: "car45", name: "Thuê xe 45 chỗ khứ hồi", weekday: 4900000, weekend: 5900000 }
  ],

  addonsForCalc: [
    { id: "campfire", name: "Đốt lửa trại", price: 500000, ctv: 500000 },
    { id: "karaoke", name: "Karaoke dưới lòng đất (1 giờ)", price: 300000, ctv: 300000 },
    { id: "spa60", name: "Massage trị liệu body 60' (1 suất)", price: 400000, ctv: 360000 },
    { id: "hall4h", name: "Hội trường 200 khách (1 ca 4h)", price: 3000000, ctv: 2700000 },
    { id: "team30", name: "Teambuilding dưới 30 người", price: 3000000, ctv: 2700000 },
    { id: "team50", name: "Teambuilding có đồ hơi (<50 người)", price: 4500000, ctv: 4050000 },
    { id: "mcgala", name: "MC Gala Dinner + mini game", price: 2500000, ctv: 2250000 }
  ],

  // 8 đầu mục Hệ sinh thái dịch vụ chính thức của Melody
  ecosystemServices: [
    {
      num: "01",
      title: "Phòng nghỉ dưỡng lưu trú",
      short: "24 căn từ Superior, Suite, Bungalow, Villa 1–2 PN đến Dorm 4–30 khách.",
      desc: "Hệ thống 24 căn lưu trú mở ra đồi xanh yên tĩnh, bao gồm ăn sáng tiêu chuẩn và toàn bộ tiện ích miễn phí trong khuôn viên.",
      image: "assets/images/eco-01-stay.jpg",
      thumbs: ["assets/images/eco-01-stay.jpg", "assets/images/image6.jpeg", "assets/images/image5.jpeg", "assets/images/image4.jpeg"]
    },
    {
      num: "02",
      title: "Nhà hàng & Café",
      short: "Ẩm thực đặc sản tươi ngon & bộ sưu tập trà thảo mộc, nước ép, cà phê.",
      desc: "Không gian nhà hàng phục vụ từ bữa cơm gia đình ấm cúng đến tiệc Gala Dinner, kết hợp khu café thoáng view đồi núi.",
      image: "assets/images/eco-02-dining.jpg",
      thumbs: ["assets/images/eco-02-dining.jpg", "assets/images/image8.jpeg", "assets/images/image7.jpeg", "assets/images/image4.jpeg"]
    },
    {
      num: "03",
      title: "Phòng hội trường & Khu sự kiện ngoài trời",
      short: "Hội trường 200 khách (màn LED 5×2.5m) & khu ca nhạc, sinh nhật, đám cưới ngoài trời.",
      desc: "Trang bị đầy đủ âm thanh, ánh sáng, màn LED 5m × 2.5m, sân khấu trong hội trường 200 khách cùng không gian tổ chức ca nhạc, sinh nhật và đám cưới ngoài trời.",
      image: "assets/images/eco-03-hall.jpg",
      thumbs: ["assets/images/eco-03-hall.jpg", "assets/images/image9.jpeg", "assets/images/image10.jpeg", "assets/images/image8.jpeg"]
    },
    {
      num: "04",
      title: "Khu chăm sóc sức khỏe",
      short: "Khoáng nóng Onsen, xông hơi đá muối – thảo dược, massage, bấm huyệt & lá Dao Đỏ.",
      desc: "Không gian chăm sóc thân tâm tĩnh tại giữa thiên nhiên với bể sục Onsen trong nhà, xông hơi đá muối Himalaya, xông hơi thảo dược, Spa trị liệu và ngâm bồn lá người Dao Đỏ.",
      image: "assets/images/eco-04-wellness.jpg",
      thumbs: ["assets/images/eco-04-wellness.jpg", "assets/images/image3.jpeg", "assets/images/image2.jpeg", "assets/images/image4.jpeg"]
    },
    {
      num: "05",
      title: "Khu bể bơi vô cực",
      short: "Bể bơi vô cực rộng hơn 200m² hướng núi đồi xanh mát (miễn phí cho khách lưu trú).",
      desc: "Bể bơi vô cực diện tích hơn 200m² hòa mình vào khung cảnh đồi núi và cây xanh — điểm thư giãn và check-in biểu tượng tại Melody.",
      image: "assets/images/eco-05-pool.jpg",
      thumbs: ["assets/images/eco-05-pool.jpg", "assets/images/image4.jpeg", "assets/images/image1.jpeg", "assets/images/image2.jpeg"]
    },
    {
      num: "06",
      title: "Khu sân bóng đá & chơi Team building",
      short: "Sân cỏ ngoài trời rộng rãi cho bóng đá, vận động nhóm & trò chơi team building.",
      desc: "Không gian sân bóng đá và sân team building ngoài trời phù hợp cho gia đình, nhóm bạn, lớp học và đoàn doanh nghiệp từ dưới 30 đến trên 50 người.",
      image: "assets/images/eco-06-teambuilding.jpg",
      thumbs: ["assets/images/eco-06-teambuilding.jpg", "assets/images/image9.jpeg", "assets/images/image10.jpeg", "assets/images/image4.jpeg"]
    },
    {
      num: "07",
      title: "Khu chơi game, câu cá & Khu chơi Bi-a",
      short: "Giải trí đa dạng: chơi game, câu cá thư giãn, Bi-a (100k/giờ) & Karaoke dưới lòng đất.",
      desc: "Khu giải trí phong phú gồm khu chơi game, câu cá thư giãn trong khuôn viên xanh, khu chơi Bi-a (100k/giờ/bàn 4 gậy) cùng phòng Karaoke dưới lòng đất.",
      image: "assets/images/eco-07-games.jpg",
      thumbs: ["assets/images/eco-07-games.jpg", "assets/images/image4.jpeg", "assets/images/image9.jpeg", "assets/images/image2.jpeg"]
    },
    {
      num: "08",
      title: "Khu sân Pickleball (Sân PICK)",
      short: "Sân Pickleball vận động hiện đại giữa không gian thiên nhiên trong lành.",
      desc: "Khu sân Pickleball (Sân PICK) ngoài trời thoáng mát, kết hợp cùng các môn thể thao cầu lông, bóng chuyền, bóng rổ dành cho mọi lứa tuổi.",
      image: "assets/images/eco-08-pickleball.jpg",
      thumbs: ["assets/images/eco-08-pickleball.jpg", "assets/images/image10.jpeg", "assets/images/image4.jpeg", "assets/images/image9.jpeg"]
    }
  ],

  // Danh sách video dọc 9:16 theo từng dịch vụ (hỗ trợ mp4Url trực tiếp hoặc driveId)
  videos: [
    {
      id: "overview",
      tag: "Nghỉ dưỡng",
      title: "Không gian xanh giữa thiên nhiên",
      duration: "02:36",
      mp4Url: "assets/videos/melody-overview.mp4",
      fallbackPoster: "assets/videos/poster-1.jpg"
    },
    {
      id: "wellness-group",
      tag: "Thân tâm & Kết nối",
      title: "Tái tạo năng lượng & trải nghiệm bản địa",
      duration: "02:59",
      mp4Url: "assets/videos/melody-wellness.mp4",
      fallbackPoster: "assets/videos/poster-2.jpg"
    },
    {
      id: "onsen",
      tag: "Chăm sóc sức khỏe",
      title: "Onsen, Xông hơi & Bấm huyệt (5N4Đ)",
      duration: "",
      driveId: "",
      fallbackPoster: "assets/images/image3.jpeg"
    },
    {
      id: "stay",
      tag: "Lưu trú",
      title: "Bungalow, Villa & Phòng gia đình",
      duration: "",
      driveId: "",
      fallbackPoster: "assets/images/image6.jpeg"
    },
    {
      id: "dining",
      tag: "Ẩm thực bản địa",
      title: "Nhà hàng đặc sản & Café đồi xanh",
      duration: "",
      driveId: "",
      fallbackPoster: "assets/images/image8.jpeg"
    },
    {
      id: "teambuilding",
      tag: "Doanh nghiệp & Đào tạo",
      title: "Hội trường 200 khách & Team building",
      duration: "",
      driveId: "",
      fallbackPoster: "assets/images/image9.jpeg"
    },
    {
      id: "events",
      tag: "Sự kiện & Quốc tế",
      title: "Đám cưới riêng & Local Experience",
      duration: "",
      driveId: "",
      fallbackPoster: "assets/images/image10.jpeg"
    }
  ]
};
