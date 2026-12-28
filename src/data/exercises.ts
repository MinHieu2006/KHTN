import type { QuizQuestion } from '../types/chemistry';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // KHTN 6
  {
    id: 'q6-1',
    grade: 6,
    lessonId: 'khtn6-bai9',
    type: 'mcq',
    prompt: 'Quá trình nào sau đây thể hiện tính chất HÓA HỌC của chất?',
    options: [
      'Nước đá tan chảy thành nước lỏng ở nhiệt độ phòng.',
      'Hòa tan muối ăn vào nước tạo dung dịch nước muối.',
      'Thanh sắt để lâu ngoài không khí ẩm bị gỉ tạo lớp gỉ màu nâu đỏ.',
      'Bẻ gãy một chiếc đũa gỗ thành hai phần.',
    ],
    correctIndex: 2,
    explanation:
      'Sắt bị gỉ tạo thành chất mới (iron oxide màu nâu đỏ) nên đây là tính chất hóa học. Các quá trình còn lại không tạo ra chất mới.',
  },
  {
    id: 'q6-2',
    grade: 6,
    lessonId: 'khtn6-bai10',
    type: 'mcq',
    prompt: 'Ở thể nào các hạt tạo nên chất chuyển động tự do hỗn loạn và có khoảng cách rất xa nhau?',
    options: ['Thể rắn', 'Thể lỏng', 'Thể khí (hơi)', 'Cả thể rắn và thể lỏng'],
    correctIndex: 2,
    explanation:
      'Ở thể khí, lực liên kết giữa các hạt rất yếu, khoảng cách giữa các hạt rất xa nên chúng chuyển động hỗn loạn và dễ bị nén.',
  },
  {
    id: 'q6-3',
    grade: 6,
    lessonId: 'khtn6-bai10',
    type: 'mcq',
    prompt: 'Hiện tượng sương đọng trên lá cây vào buổi sáng sớm là quá trình chuyển thể nào?',
    options: ['Nóng chảy', 'Bay hơi', 'Đông đặc', 'Ngưng tụ'],
    correctIndex: 3,
    explanation:
      'Hơi nước trong không khí gặp lạnh vào ban đêm chuyển từ thể khí sang thể lỏng tạo thành giọt sương — đó là sự ngưng tụ.',
  },
  {
    id: 'q6-4',
    grade: 6,
    lessonId: 'khtn6-bai11',
    type: 'mcq',
    prompt: 'Trong không khí sạch, khí Oxygen chiếm khoảng bao nhiêu phần trăm thể tích?',
    options: ['78%', '21%', '1%', '50%'],
    correctIndex: 1,
    explanation: 'Không khí gồm khoảng 78% Nitrogen, 21% Oxygen và 1% các khí khác.',
  },
  {
    id: 'q6-5',
    grade: 6,
    lessonId: 'khtn6-bai16',
    type: 'mcq',
    prompt: 'Để tách dầu ăn không tan nổi trên mặt nước, ta sử dụng phương pháp nào phù hợp nhất?',
    options: ['Cô cạn', 'Lọc qua giấy lọc', 'Chiết bằng phễu chiết', 'Nung nóng'],
    correctIndex: 2,
    explanation:
      'Dầu ăn và nước là hai chất lỏng không tan vào nhau và tách thành hai lớp có khối lượng riêng khác nhau, nên dùng phương pháp chiết.',
  },

  // KHTN 7
  {
    id: 'q7-1',
    grade: 7,
    lessonId: 'khtn7-bai2',
    type: 'mcq',
    prompt: 'Nguyên tử Carbon có 6 proton và 6 neutron trong hạt nhân. Số electron ở lớp vỏ của nguyên tử Carbon trung hòa là bao nhiêu?',
    options: ['6', '12', '4', '8'],
    correctIndex: 0,
    explanation:
      'Nguyên tử trung hòa về điện nên số electron luôn bằng số proton: e = p = 6.',
  },
  {
    id: 'q7-2',
    grade: 7,
    lessonId: 'khtn7-bai2',
    type: 'mcq',
    prompt: 'Theo danh pháp IUPAC mới, ký hiệu hóa học Na tương ứng với tên nguyên tố nào?',
    options: ['Nitrogen', 'Neon', 'Sodium', 'Natrium'],
    correctIndex: 2,
    explanation: 'Theo CT GDPT 2018 (chuẩn IUPAC), Na có tên là Sodium.',
  },
  {
    id: 'q7-3',
    grade: 7,
    lessonId: 'khtn7-bai4',
    type: 'mcq',
    prompt: 'Nguyên tố Sodium (Z = 11) có cấu hình lớp vỏ electron là (2, 8, 1). Sodium thuộc chu kì và nhóm nào trong bảng tuần hoàn?',
    options: [
      'Chu kì 2, nhóm IA',
      'Chu kì 3, nhóm IA',
      'Chu kì 3, nhóm IIA',
      'Chu kì 1, nhóm IIIA',
    ],
    correctIndex: 1,
    explanation:
      'Sodium có 3 lớp electron → Chu kì 3; có 1 electron ở lớp ngoài cùng → Nhóm IA.',
  },
  {
    id: 'q7-4',
    grade: 7,
    lessonId: 'khtn7-bai6',
    type: 'mcq',
    prompt: 'Hợp chất tạo bởi Aluminium (hóa trị III) và Oxygen (hóa trị II) có công thức hóa học đúng là:',
    options: ['AlO', 'Al3O2', 'Al2O3', 'AlO2'],
    correctIndex: 2,
    explanation:
      'Áp dụng quy tắc hóa trị: x × III = y × II ⇒ x/y = 2/3. Vậy công thức hóa học là Al2O3.',
  },
  {
    id: 'q7-5',
    grade: 7,
    lessonId: 'khtn7-bai6',
    type: 'true-false',
    prompt: 'Liên kết trong phân tử muối ăn (NaCl) là liên kết cộng hóa trị.',
    options: ['Đúng', 'Sai'],
    correctIndex: 1,
    explanation:
      'Sai. NaCl được tạo thành từ ion dương Na+ và ion âm Cl− hút nhau bằng lực tĩnh điện, nên đó là liên kết ION.',
  },

  // KHTN 8
  {
    id: 'q8-1',
    grade: 8,
    lessonId: 'khtn8-bai2',
    type: 'mcq',
    prompt: 'Ở điều kiện chuẩn (25 °C và 1 bar), 0,5 mol khí Oxygen (O2) chiếm thể tích là bao nhiêu lít?',
    options: ['11,2 lít', '12,395 lít', '24,79 lít', '22,4 lít'],
    correctIndex: 1,
    explanation:
      'Ở điều kiện chuẩn mới (25 °C, 1 bar): V = n × 24,79 = 0,5 × 24,79 = 12,395 lít.',
  },
  {
    id: 'q8-2',
    grade: 8,
    lessonId: 'khtn8-bai4',
    type: 'mcq',
    prompt: 'Hòa tan 20 g muối ăn (NaCl) vào 180 g nước thu được dung dịch có nồng độ phần trăm (C%) là:',
    options: ['10%', '11,1%', '20%', '9%'],
    correctIndex: 0,
    explanation:
      'Khối lượng dung dịch m_dd = 20 + 180 = 200 g. Nồng độ phần trăm C% = (20 / 200) × 100% = 10%.',
  },
  {
    id: 'q8-3',
    grade: 8,
    lessonId: 'khtn8-bai5',
    type: 'mcq',
    prompt: 'Tổng các hệ số nguyên tối giản của phương trình hóa học: a Al + b O2 → c Al2O3 là:',
    options: ['7', '9', '5', '11'],
    correctIndex: 1,
    explanation:
      'Phương trình cân bằng đúng là: 4Al + 3O2 → 2Al2O3. Tổng hệ số = 4 + 3 + 2 = 9.',
  },
  {
    id: 'q8-4',
    grade: 8,
    lessonId: 'khtn8-bai8',
    type: 'mcq',
    prompt: 'Nhúng giấy quỳ tím vào dung dịch NaOH (pH = 13), giấy quỳ tím sẽ chuyển sang màu nào?',
    options: ['Màu đỏ', 'Màu xanh', 'Không đổi màu', 'Màu vàng'],
    correctIndex: 1,
    explanation:
      'NaOH là dung dịch base (kiềm) có pH > 7 nên làm giấy quỳ tím chuyển sang màu xanh.',
  },
  {
    id: 'q8-5',
    grade: 8,
    lessonId: 'khtn8-bai10',
    type: 'mcq',
    prompt: 'Cặp chất nào sau đây xảy ra phản ứng trao đổi tạo kết tủa trắng?',
    options: [
      'NaCl và KNO3',
      'BaCl2 và Na2SO4',
      'HCl và NaNO3',
      'KCl và NaOH',
    ],
    correctIndex: 1,
    explanation:
      'BaCl2 + Na2SO4 → BaSO4↓ (kết tủa trắng) + 2NaCl.',
  },

  // KHTN 9
  {
    id: 'q9-1',
    grade: 9,
    lessonId: 'khtn9-bai19',
    type: 'mcq',
    prompt: 'Kim loại nào sau đây KHÔNG phản ứng với dung dịch HCl loãng?',
    options: ['Magnesium (Mg)', 'Zinc (Zn)', 'Iron (Fe)', 'Copper (Cu)'],
    correctIndex: 3,
    explanation:
      'Copper (Cu) đứng sau Hydrogen (H) trong dãy hoạt động hóa học nên không đẩy được H ra khỏi dung dịch HCl.',
  },
  {
    id: 'q9-2',
    grade: 9,
    lessonId: 'khtn9-bai19',
    type: 'mcq',
    prompt: 'Khi thả một đinh sắt (Fe) sạch vào ống nghiệm đựng dung dịch CuSO4 màu xanh lam, hiện tượng quan sát được là:',
    options: [
      'Không có hiện tượng gì xảy ra.',
      'Sủi bọt khí không màu mãnh liệt.',
      'Có lớp kim loại màu đỏ nâu (Cu) bám ngoài đinh sắt và màu xanh của dung dịch nhạt dần.',
      'Xuất hiện kết tủa trắng lắng xuống đáy.',
    ],
    correctIndex: 2,
    explanation:
      'Fe đứng trước Cu trong dãy hoạt động hóa học: Fe + CuSO4 → FeSO4 + Cu↓.',
  },
  {
    id: 'q9-3',
    grade: 9,
    lessonId: 'khtn9-bai23',
    type: 'mcq',
    prompt: 'Thuốc thử nào dùng để phân biệt nhanh khí Ethylene (C2H4) và khí Methane (CH4)?',
    options: [
      'Dung dịch nước bromine (Br2)',
      'Giấy quỳ tím ẩm',
      'Dung dịch NaCl',
      'Nước cất',
    ],
    correctIndex: 0,
    explanation:
      'Ethylene có liên kết đôi C=C nên phản ứng cộng làm mất màu da cam của dung dịch nước bromine, còn Methane không phản ứng.',
  },
  {
    id: 'q9-4',
    grade: 9,
    lessonId: 'khtn9-bai26',
    type: 'mcq',
    prompt: 'Chất nào sau đây có thể tác dụng được với cả kim loại Na và dung dịch NaOH?',
    options: [
      'Ethylic alcohol (C2H5OH)',
      'Acetic acid (CH3COOH)',
      'Methane (CH4)',
      'Ethylene (C2H4)',
    ],
    correctIndex: 1,
    explanation:
      'Acetic acid (CH3COOH) có nhóm –COOH nên vừa phản ứng với Na giải phóng H2, vừa trung hòa được base NaOH.',
  },
  {
    id: 'q9-5',
    grade: 9,
    lessonId: 'khtn9-bai29',
    type: 'mcq',
    prompt: 'Nhỏ vài giọt dung dịch Iodine vào hồ tinh bột sẽ thấy xuất hiện màu gì?',
    options: ['Màu đỏ gạch', 'Màu xanh tím', 'Màu vàng chanh', 'Không đổi màu'],
    correctIndex: 1,
    explanation:
      'Tinh bột tác dụng với dung dịch iodine tạo hợp chất có màu xanh tím đặc trưng.',
  },
];
