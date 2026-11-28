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

  // Danh sách video dọc 9:16 theo từng dịch vụ (hỗ trợ mp4Url trực tiếp hoặc driveId)
  videos: [
    {
      id: "overview",
      tag: "Toàn cảnh",
      title: "Không gian xanh Melody Retreat",
      duration: "02:36",
      mp4Url: "assets/videos/melody-overview.mp4",
      driveId: "15FYo0ELLsvxhzMcc2DC-aXbWSpNG8Xvd",
      fallbackPoster: "assets/videos/poster-1.jpg"
    },
    {
      id: "wellness-group",
      tag: "Trải nghiệm",
      title: "Tái tạo năng lượng giữa thiên nhiên",
      duration: "02:59",
      mp4Url: "assets/videos/melody-wellness.mp4",
      driveId: "1hJ2sl8X7aSrAf1nWrdhsiKorhN3FbTv-",
      fallbackPoster: "assets/videos/poster-2.jpg"
    },
    {
      id: "onsen",
      tag: "Onsen & Xông hơi",
      title: "Khoáng nóng Onsen & Đá muối",
      duration: "",
      driveId: "",
      fallbackPoster: "assets/images/image3.jpeg"
    },
    {
      id: "stay",
      tag: "Lưu trú",
      title: "Bungalow, Villa & Phòng view núi",
      duration: "",
      driveId: "",
      fallbackPoster: "assets/images/image6.jpeg"
    },
    {
      id: "spa",
      tag: "Spa trị liệu",
      title: "Massage trị liệu & Lá Dao Đỏ",
      duration: "",
      driveId: "",
      fallbackPoster: "assets/images/image2.jpeg"
    },
    {
      id: "dining",
      tag: "Ẩm thực & Café",
      title: "Nhà hàng đặc sản & Đồ uống",
      duration: "",
      driveId: "",
      fallbackPoster: "assets/images/image8.jpeg"
    },
    {
      id: "teambuilding",
      tag: "Đoàn thể & Gala",
      title: "Teambuilding, Lửa trại & Hội trường",
      duration: "",
      driveId: "",
      fallbackPoster: "assets/images/image9.jpeg"
    }
  ]
};
