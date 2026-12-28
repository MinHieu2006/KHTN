import type { Lesson } from '../types/chemistry';

export const LESSONS: Lesson[] = [
  // ===================== KHTN 6 (KNTT) =====================
  {
    id: 'khtn6-bai9',
    grade: 6,
    chapter: 'Chương II: Chất quanh ta',
    lessonNumber: 'Bài 9',
    title: 'Sự đa dạng của chất',
    summary:
      'Phân biệt vật thể tự nhiên, vật thể nhân tạo, vật sống, vật không sống và nắm vững tính chất vật lí – tính chất hóa học của chất.',
    durationMin: 10,
    sections: [
      {
        heading: '1. Chất có ở đâu?',
        paragraphs: [
          'Mọi vật thể xung quanh chúng ta đều được tạo nên từ một hay nhiều chất. Ví dụ: chiếc nồi nhôm được làm từ nhôm (Aluminium), nước uống là nước (H2O), không khí là hỗn hợp gồm Nitrogen, Oxygen và một số khí khác.',
        ],
        bullets: [
          'Vật thể tự nhiên: cây cối, đá, sông suối, cơ thể người.',
          'Vật thể nhân tạo: bàn ghế, sách vở, điện thoại, cốc thủy tinh.',
          'Một vật thể có thể gồm nhiều chất (ví dụ: xe đạp gồm sắt, cao su, nhựa) và một chất có thể tạo nên nhiều vật thể khác nhau.',
        ],
      },
      {
        heading: '2. Tính chất của chất',
        paragraphs: [
          'Mỗi chất đều có những tính chất nhất định giúp ta nhận biết và ứng dụng chúng vào đời sống.',
        ],
        bullets: [
          'Tính chất vật lí: thể (rắn, lỏng, khí), màu sắc, mùi, vị, tính tan, nhiệt độ nóng chảy, nhiệt độ sôi, tính dẫn điện, dẫn nhiệt (không tạo chất mới).',
          'Tính chất hóa học: khả năng biến đổi thành chất khác (ví dụ: than cháy thành khí carbon dioxide, sắt bị gỉ trong không khí ẩm).',
        ],
        highlight: {
          title: 'Mẹo phân biệt nhanh',
          content:
            'Nếu quá trình KHÔNG tạo ra chất mới (như nước đá tan, đường tan trong nước) thì đó là tính chất vật lí. Nếu CÓ chất mới sinh ra (cháy, lên men, gỉ sét) thì đó là tính chất hóa học.',
        },
      },
    ],
    keyTakeaways: [
      'Chất tạo nên vật thể; mỗi chất có tính chất vật lí và tính chất hóa học đặc trưng.',
      'Hiểu tính chất của chất giúp sử dụng an toàn và hiệu quả trong đời sống.',
    ],
  },
  {
    id: 'khtn6-bai10',
    grade: 6,
    chapter: 'Chương II: Chất quanh ta',
    lessonNumber: 'Bài 10',
    title: 'Các thể của chất và sự chuyển thể',
    summary:
      'Tìm hiểu đặc điểm sắp xếp hạt ở 3 thể rắn, lỏng, khí và các quá trình chuyển thể: nóng chảy, đông đặc, bay hơi, sôi, ngưng tụ.',
    durationMin: 12,
    labId: 'states-of-matter',
    sections: [
      {
        heading: '1. Đặc điểm ba thể của chất',
        paragraphs: [
          'Chất tồn tại ở 3 thể cơ bản tùy thuộc vào lực liên kết và khoảng cách giữa các hạt tạo nên chất.',
        ],
        bullets: [
          'Thể rắn: Các hạt liên kết chặt chẽ, sắp xếp trật tự, chỉ dao động tại chỗ → có hình dạng và thể tích xác định, rất khó nén.',
          'Thể lỏng: Các hạt liên kết yếu hơn, trượt lên nhau → có thể tích xác định nhưng không có hình dạng riêng (lấy hình dạng vật chứa).',
          'Thể khí (hơi): Các hạt ở rất xa nhau, chuyển động tự do hỗn loạn → không có hình dạng và thể tích xác định, dễ bị nén.',
        ],
      },
      {
        heading: '2. Các quá trình chuyển thể',
        paragraphs: [
          'Khi cung cấp nhiệt (đun nóng) hoặc làm lạnh, chất có thể chuyển từ thể này sang thể khác mà không tạo ra chất mới.',
        ],
        equations: [
          'Rắn  ──(Nóng chảy)──▶  Lỏng  ──(Bay hơi / Sôi)──▶  Khí',
          'Khí  ──(Ngưng tụ)──▶  Lỏng  ──(Đông đặc)──▶  Rắn',
        ],
        highlight: {
          title: 'Mốc nhiệt độ của nước tinh khiết (1 atm)',
          content:
            'Nước đông đặc / nước đá nóng chảy ở 0 °C (273 K) và sôi ở 100 °C (373 K). Trong suốt thời gian đang nóng chảy hoặc đang sôi, nhiệt độ của chất tinh khiết giữ không đổi.',
        },
      },
    ],
    keyTakeaways: [
      'Rắn – Lỏng – Khí khác nhau về khoảng cách và mức độ chuyển động của các hạt.',
      'Sự chuyển thể là quá trình vật lí, phụ thuộc vào nhiệt độ.',
    ],
  },
  {
    id: 'khtn6-bai11',
    grade: 6,
    chapter: 'Chương II: Chất quanh ta',
    lessonNumber: 'Bài 11',
    title: 'Oxygen. Không khí',
    summary:
      'Tính chất và vai trò của khí Oxygen; thành phần phần trăm các khí trong không khí và biện pháp bảo vệ bầu không khí trong lành.',
    durationMin: 10,
    sections: [
      {
        heading: '1. Tính chất và tầm quan trọng của Oxygen',
        paragraphs: [
          'Oxygen (O2) là chất khí không màu, không mùi, không vị, nặng hơn không khí một chút và ít tan trong nước.',
        ],
        bullets: [
          'Duy trì sự hô hấp của con người, động vật và sinh vật dưới nước.',
          'Duy trì sự cháy và quá trình đốt nhiên liệu (càng nhiều oxygen, ngọn lửa cháy càng mạnh).',
        ],
      },
      {
        heading: '2. Thành phần của không khí',
        paragraphs: [
          'Không khí là hỗn hợp nhiều chất khí với tỉ lệ thể tích gần đúng như sau:',
        ],
        bullets: [
          '78% khí Nitrogen (N2).',
          '21% khí Oxygen (O2).',
          '1% các khí khác: Argon (Ar), Carbon dioxide (CO2), hơi nước, bụi mịn...',
        ],
      },
    ],
    keyTakeaways: [
      'Không khí gồm khoảng 78% Nitrogen, 21% Oxygen và 1% các khí khác.',
      'Oxygen duy trì sự sống và sự cháy; trồng cây xanh và giảm khí thải giúp bảo vệ không khí.',
    ],
  },
  {
    id: 'khtn6-bai16',
    grade: 6,
    chapter: 'Chương IV: Hỗn hợp. Tách chất',
    lessonNumber: 'Bài 16–17',
    title: 'Hỗn hợp và Tách chất ra khỏi hỗn hợp',
    summary:
      'Phân biệt chất tinh khiết, hỗn hợp đồng nhất (dung dịch), hỗn hợp không đồng nhất (huyền phù, nhũ tương) và các phương pháp tách chất.',
    durationMin: 12,
    sections: [
      {
        heading: '1. Chất tinh khiết và Hỗn hợp',
        paragraphs: [
          'Chất tinh khiết chỉ chứa một chất duy nhất (ví dụ: nước cất, muối ăn tinh khiết). Hỗn hợp gồm hai hay nhiều chất trộn lẫn với nhau.',
        ],
        bullets: [
          'Dung dịch (hỗn hợp đồng nhất): chất tan hòa tan hoàn toàn trong dung môi (ví dụ: nước muối, nước đường).',
          'Huyền phù: chất rắn không tan lơ lửng trong chất lỏng (nước phù sa, bột sắn dây khuấy trong nước).',
          'Nhũ tương: chất lỏng không tan phân tán trong chất lỏng khác (dầu ăn khuấy với nước, sữa tươi).',
        ],
      },
      {
        heading: '2. Các phương pháp tách chất cơ bản',
        paragraphs: [
          'Dựa vào sự khác nhau về tính chất vật lí (kích thước hạt, tính tan, khối lượng riêng, nhiệt độ sôi), ta chọn phương pháp tách phù hợp:',
        ],
        bullets: [
          'Lọc: tách chất rắn không tan ra khỏi chất lỏng (lọc cát khỏi nước).',
          'Cô cạn: tách chất rắn tan, khó bay hơi ra khỏi dung dịch (làm muối từ nước biển).',
          'Chiết: tách hai chất lỏng không tan vào nhau có khối lượng riêng khác nhau (tách dầu ăn khỏi nước bằng phễu chiết).',
        ],
      },
    ],
    keyTakeaways: [
      'Dung dịch = Chất tan + Dung môi.',
      'Ba kỹ thuật tách chất nền tảng ở lớp 6: Lọc, Cô cạn và Chiết.',
    ],
  },

  // ===================== KHTN 7 (KNTT) =====================
  {
    id: 'khtn7-bai2',
    grade: 7,
    chapter: 'Chương I: Nguyên tử & Bảng tuần hoàn',
    lessonNumber: 'Bài 2 & 3',
    title: 'Nguyên tử và Nguyên tố hóa học',
    summary:
      'Cấu tạo nguyên tử theo mô hình Rutherford–Bohr (proton, neutron, electron), khối lượng nguyên tử (amu) và định nghĩa nguyên tố hóa học.',
    durationMin: 15,
    labId: 'build-atom',
    sections: [
      {
        heading: '1. Cấu tạo nguyên tử',
        paragraphs: [
          'Nguyên tử là hạt vô cùng nhỏ, trung hòa về điện, gồm hai phần chính: hạt nhân ở tâm và lớp vỏ electron chuyển động xung quanh.',
        ],
        bullets: [
          'Hạt nhân chứa Proton (mang điện tích dương +1, khối lượng ≈ 1 amu) và Neutron (không mang điện, khối lượng ≈ 1 amu).',
          'Lớp vỏ chứa các Electron (mang điện tích âm −1, khối lượng rất nhỏ ≈ 0,00055 amu) sắp xếp thành từng lớp theo thứ tự từ trong ra ngoài (lớp 1 tối đa 2e, lớp 2 tối đa 8e, lớp 3 tối đa 8e với 20 nguyên tố đầu).',
          'Vì nguyên tử trung hòa về điện nên: Số Proton (p) = Số Electron (e).',
        ],
        equations: ['Khối lượng nguyên tử (amu) ≈ Số Proton + Số Neutron'],
      },
      {
        heading: '2. Nguyên tố hóa học',
        paragraphs: [
          'Nguyên tố hóa học là tập hợp những nguyên tử cùng loại, có cùng số proton trong hạt nhân. Số proton đặc trưng cho nguyên tố hóa học.',
        ],
        highlight: {
          title: 'Danh pháp IUPAC (CT GDPT 2018)',
          content:
            'Ký hiệu hóa học gồm 1 hoặc 2 chữ cái (chữ đầu viết hoa, chữ sau viết thường) và tên gọi dùng theo chuẩn IUPAC tiếng Anh: Hydrogen (H), Carbon (C), Oxygen (O), Sodium (Na), Iron (Fe), Copper (Cu)...',
        },
      },
    ],
    keyTakeaways: [
      'Số proton = Số electron trong nguyên tử trung hòa.',
      'Các nguyên tử cùng số proton đều thuộc cùng một nguyên tố hóa học.',
    ],
  },
  {
    id: 'khtn7-bai4',
    grade: 7,
    chapter: 'Chương I: Nguyên tử & Bảng tuần hoàn',
    lessonNumber: 'Bài 4',
    title: 'Sơ lược về Bảng tuần hoàn các nguyên tố hóa học',
    summary:
      'Nguyên tắc sắp xếp bảng tuần hoàn theo chiều tăng dần điện tích hạt nhân; cấu tạo ô nguyên tố, chu kì (hàng ngang) và nhóm (cột dọc).',
    durationMin: 12,
    labId: 'build-atom',
    sections: [
      {
        heading: '1. Nguyên tắc sắp xếp',
        paragraphs: [
          'Các nguyên tố hóa học trong bảng tuần hoàn được sắp xếp theo chiều tăng dần điện tích hạt nhân nguyên tử (số hiệu nguyên tử Z).',
        ],
        bullets: [
          'Chu kì (hàng ngang): các nguyên tố trong cùng một chu kì có cùng số lớp electron.',
          'Nhóm (cột dọc): các nguyên tố trong cùng một nhóm A có cùng số electron ở lớp ngoài cùng nên có tính chất hóa học tương tự nhau.',
        ],
      },
      {
        heading: '2. Vị trí Kim loại, Phi kim và Khí hiếm',
        paragraphs: [
          'Hơn 80% các nguyên tố là kim loại (nằm ở bên trái và giữa bảng tuần hoàn). Phi kim chủ yếu ở góc trên bên phải, còn nhóm VIIIA (cột ngoài cùng bên phải) là các khí hiếm bền vững.',
        ],
      },
    ],
    keyTakeaways: [
      'Số thứ tự ô = Số hiệu nguyên tử (Z) = Số proton = Số electron.',
      'Số thứ tự chu kì = Số lớp electron; Số thứ tự nhóm A = Số electron lớp ngoài cùng.',
    ],
  },
  {
    id: 'khtn7-bai6',
    grade: 7,
    chapter: 'Chương II: Phân tử & Liên kết hóa học',
    lessonNumber: 'Bài 5, 6 & 7',
    title: 'Phân tử, Liên kết hóa học và Hóa trị',
    summary:
      'Phân biệt đơn chất và hợp chất; liên kết ion và liên kết cộng hóa trị; áp dụng quy tắc hóa trị để lập công thức hóa học.',
    durationMin: 15,
    sections: [
      {
        heading: '1. Đơn chất, Hợp chất và Liên kết hóa học',
        paragraphs: [
          'Đơn chất được tạo nên từ một nguyên tố hóa học (O2, Fe, Cu). Hợp chất được tạo nên từ hai nguyên tố hóa học trở lên (H2O, NaCl, CO2).',
        ],
        bullets: [
          'Liên kết ion: hình thành do lực hút tĩnh điện giữa ion dương (kim loại nhường electron) và ion âm (phi kim nhận electron). Ví dụ: NaCl, MgO.',
          'Liên kết cộng hóa trị: hình thành do sự dùng chung một hay nhiều cặp electron giữa các nguyên tử phi kim. Ví dụ: H2, O2, H2O, CO2.',
        ],
      },
      {
        heading: '2. Quy tắc hóa trị và Công thức hóa học',
        paragraphs: [
          'Trong công thức hóa học của hợp chất hai nguyên tố AxBy (với a, b là hóa trị của A, B), tích của chỉ số và hóa trị của nguyên tố này bằng tích của chỉ số và hóa trị của nguyên tố kia:',
        ],
        equations: ['x × a = y × b   ⇒   x / y = b / a'],
        highlight: {
          title: 'Ví dụ lập công thức Aluminium oxide',
          content:
            'Al có hóa trị III, O có hóa trị II. Theo quy tắc hóa trị: x × III = y × II ⇒ x = 2, y = 3. Công thức hóa học là Al2O3.',
        },
      },
    ],
    keyTakeaways: [
      'Kim loại + Phi kim thường tạo liên kết ion; Phi kim + Phi kim tạo liên kết cộng hóa trị.',
      'Quy tắc hóa trị: x · a = y · b giúp lập nhanh công thức hóa học và tính hóa trị chưa biết.',
    ],
  },

  // ===================== KHTN 8 (KNTT) =====================
  {
    id: 'khtn8-bai2',
    grade: 8,
    chapter: 'Chương I: Phản ứng hóa học',
    lessonNumber: 'Bài 2 & 3',
    title: 'Phản ứng hóa học, Mol và Tỉ khối chất khí',
    summary:
      'Phân biệt biến đổi vật lí và hóa học; khái niệm Mol (6,022×10²³ hạt), khối lượng mol (M), thể tích mol khí (24,79 L ở đkc) và tỉ khối chất khí.',
    durationMin: 15,
    sections: [
      {
        heading: '1. Bản chất của phản ứng hóa học',
        paragraphs: [
          'Trong phản ứng hóa học, chỉ có liên kết giữa các nguyên tử thay đổi làm phân tử này biến đổi thành phân tử khác (tạo ra chất mới). Số nguyên tử của mỗi nguyên tố trước và sau phản ứng giữ nguyên.',
        ],
        bullets: [
          'Phản ứng tỏa nhiệt: giải phóng năng lượng dạng nhiệt (đốt cháy than, gas).',
          'Phản ứng thu nhiệt: hấp thụ năng lượng dạng nhiệt (nung đá vôi CaCO3).',
        ],
      },
      {
        heading: '2. Công thức tính Mol và Tỉ khối (điều kiện chuẩn 25°C, 1 bar)',
        paragraphs: [
          'Theo chương trình GDPT 2018, 1 mol bất kỳ chất khí nào ở điều kiện chuẩn (25 °C và 1 bar) đều chiếm thể tích 24,79 lít.',
        ],
        equations: [
          'n = m / M   (mol)',
          'V = n × 24,79   (L, ở đkc 25°C, 1 bar)',
          'd(A/B) = M(A) / M(B)   ;   d(A/kk) = M(A) / 29',
        ],
      },
    ],
    keyTakeaways: [
      'Ở điều kiện chuẩn mới (25 °C, 1 bar): V = 24,79 × n.',
      'Khí A nặng hơn không khí khi M(A) > 29 (ví dụ CO2 = 44, O2 = 32).',
    ],
  },
  {
    id: 'khtn8-bai4',
    grade: 8,
    chapter: 'Chương I: Phản ứng hóa học',
    lessonNumber: 'Bài 4',
    title: 'Dung dịch và Nồng độ dung dịch',
    summary:
      'Độ tan của một chất trong nước, phân biệt dung dịch chưa bão hòa – bão hòa, và hai đại lượng quan trọng: nồng độ phần trăm (C%) và nồng độ mol (CM).',
    durationMin: 15,
    labId: 'solution-concentration',
    sections: [
      {
        heading: '1. Độ tan và Dung dịch bão hòa',
        paragraphs: [
          'Độ tan (S) của một chất trong nước là số gam chất đó hòa tan trong 100 gam nước để tạo thành dung dịch bão hòa ở một nhiệt độ, áp suất xác định.',
        ],
        bullets: [
          'Khi lượng chất tan vượt quá độ tan, phần dư không tan được sẽ lắng xuống đáy tạo tinh thể (dung dịch đã bão hòa).',
          'Với đa số chất rắn, tăng nhiệt độ sẽ làm tăng độ tan.',
        ],
      },
      {
        heading: '2. Công thức tính Nồng độ phần trăm và Nồng độ mol',
        paragraphs: [
          'Để biểu diễn độ đặc hay loãng của dung dịch, ta sử dụng hai công thức nền tảng sau:',
        ],
        equations: [
          'C% = (m_ct / m_dd) × 100%   (với m_dd = m_ct + m_dm)',
          'CM = n / V   (đơn vị: mol/L hay M)',
        ],
        highlight: {
          title: 'Lưu ý đơn vị thể tích',
          content:
            'Trong công thức CM = n / V, thể tích dung dịch V luôn phải đổi sang đơn vị Lít (L). Ví dụ: 250 mL = 0,25 L.',
        },
      },
    ],
    keyTakeaways: [
      'C% cho biết số gam chất tan trong 100 g dung dịch.',
      'CM cho biết số mol chất tan trong 1 lít dung dịch.',
    ],
  },
  {
    id: 'khtn8-bai5',
    grade: 8,
    chapter: 'Chương I: Phản ứng hóa học',
    lessonNumber: 'Bài 5 & 6',
    title: 'Định luật bảo toàn khối lượng và Phương trình hóa học',
    summary:
      'Phát biểu Định luật bảo toàn khối lượng, các bước lập & cân bằng phương trình hóa học, và tính toán theo phương trình hóa học.',
    durationMin: 16,
    labId: 'balance-equation',
    sections: [
      {
        heading: '1. Định luật bảo toàn khối lượng (Lomonosov – Lavoisier)',
        paragraphs: [
          'Trong một phản ứng hóa học, tổng khối lượng của các chất sản phẩm bằng tổng khối lượng của các chất tham gia phản ứng.',
        ],
        equations: ['m(A) + m(B) = m(C) + m(D)'],
      },
      {
        heading: '2. Ba bước lập Phương trình hóa học',
        paragraphs: [
          'Để biểu diễn ngắn gọn một phản ứng hóa học, ta thực hiện tuần tự 3 bước:',
        ],
        bullets: [
          'Bước 1: Viết sơ đồ phản ứng gồm công thức hóa học của chất tham gia và sản phẩm.',
          'Bước 2: Cân bằng số nguyên tử mỗi nguyên tố ở hai vế bằng cách đặt các hệ số thích hợp trước công thức hóa học (tuyệt đối không sửa chỉ số chân).',
          'Bước 3: Viết phương trình hóa học hoàn chỉnh với mũi tên (→) và đảm bảo các hệ số là số nguyên tối giản.',
        ],
        equations: ['4Fe + 3O2 → 2Fe2O3', '2Al + 6HCl → 2AlCl3 + 3H2↑'],
      },
    ],
    keyTakeaways: [
      'Tổng khối lượng các chất được bảo toàn vì số nguyên tử mỗi nguyên tố không đổi.',
      'Khi cân bằng PTHH chỉ thay đổi hệ số đứng trước, không thay đổi chỉ số bên trong công thức.',
    ],
  },
  {
    id: 'khtn8-bai8',
    grade: 8,
    chapter: 'Chương II: Một số hợp chất thông dụng',
    lessonNumber: 'Bài 8 & 9',
    title: 'Acid, Base và Thang pH',
    summary:
      'Khái niệm và tính chất hóa học của Acid, Base; cách sử dụng thang pH (0–14), giấy quỳ tím và phenolphthalein để nhận biết môi trường dung dịch.',
    durationMin: 15,
    labId: 'ph-scale',
    sections: [
      {
        heading: '1. Acid và Base là gì?',
        paragraphs: [
          'Acid là những hợp chất trong phân tử có nguyên tử hydrogen liên kết với gốc acid; khi tan trong nước tạo ra ion H+ (ví dụ: HCl, H2SO4, HNO3, CH3COOH).',
          'Base là những hợp chất trong phân tử có nguyên tử kim loại liên kết với nhóm hydroxide (–OH); khi tan trong nước tạo ra ion OH− (ví dụ: NaOH, KOH, Ca(OH)2, Ba(OH)2).',
        ],
        equations: [
          'Zn + 2HCl → ZnCl2 + H2↑',
          'NaOH + HCl → NaCl + H2O   (Phản ứng trung hòa)',
        ],
      },
      {
        heading: '2. Thang pH và Chất chỉ thị màu',
        paragraphs: [
          'Thang pH dùng để đánh giá độ acid hay độ base (kiềm) của dung dịch với giá trị thường từ 0 đến 14:',
        ],
        bullets: [
          'pH < 7: Môi trường Acid — làm giấy quỳ tím hóa ĐỎ; pH càng nhỏ thì độ acid càng mạnh.',
          'pH = 7: Môi trường Trung tính (nước tinh khiết) — quỳ tím giữ nguyên màu tím.',
          'pH > 7: Môi trường Base (kiềm) — làm giấy quỳ tím hóa XANH, làm dung dịch phenolphthalein không màu hóa HỒNG.',
        ],
      },
    ],
    keyTakeaways: [
      'Acid làm quỳ tím hóa đỏ (pH < 7); Base tan (kiềm) làm quỳ tím hóa xanh và phenolphthalein hóa hồng (pH > 7).',
      'Khi pha loãng acid hoặc base bằng nước cất, pH luôn tiến gần về 7 nhưng không vượt qua mốc 7.',
    ],
  },
  {
    id: 'khtn8-bai10',
    grade: 8,
    chapter: 'Chương II: Một số hợp chất thông dụng',
    lessonNumber: 'Bài 10 & 11',
    title: 'Oxide và Muối',
    summary:
      'Phân loại 4 loại Oxide (oxide acid, oxide base, oxide lưỡng tính, oxide trung tính), tính chất hóa học của Muối và điều kiện xảy ra phản ứng trao đổi.',
    durationMin: 14,
    sections: [
      {
        heading: '1. Phân loại Oxide',
        paragraphs: [
          'Oxide là hợp chất của hai nguyên tố, trong đó có một nguyên tố là Oxygen.',
        ],
        bullets: [
          'Oxide base (CuO, Fe2O3, CaO): tác dụng với dung dịch acid tạo muối và nước.',
          'Oxide acid (CO2, SO2, P2O5): tác dụng với dung dịch kiềm tạo muối và nước.',
          'Oxide lưỡng tính (Al2O3, ZnO): tác dụng được với cả acid và base.',
          'Oxide trung tính (CO, NO): không tác dụng với acid và base.',
        ],
      },
      {
        heading: '2. Tính chất hóa học của Muối',
        paragraphs: [
          'Muối gồm kim loại (hoặc nhóm NH4) liên kết với gốc acid. Muối tham gia phản ứng trao đổi với acid, base hoặc muối khác nếu sản phẩm có ít nhất một chất kết tủa (↓), chất khí (↑) hoặc nước.',
        ],
        equations: [
          'CaCO3 + 2HCl → CaCl2 + H2O + CO2↑',
          'BaCl2 + Na2SO4 → BaSO4↓ + 2NaCl',
        ],
      },
    ],
    keyTakeaways: [
      'Oxide base + Acid → Muối + Nước; Oxide acid + Base → Muối + Nước.',
      'Phản ứng trao đổi chỉ xảy ra khi tạo thành chất kết tủa, chất khí hoặc chất ít điện li (như H2O).',
    ],
  },

  // ===================== KHTN 9 (KNTT) =====================
  {
    id: 'khtn9-bai19',
    grade: 9,
    chapter: 'Chương VI: Kim loại & Phi kim',
    lessonNumber: 'Bài 18 & 19',
    title: 'Tính chất kim loại và Dãy hoạt động hóa học',
    summary:
      'Tính chất vật lí – hóa học chung của kim loại; ý nghĩa và cách vận dụng Dãy hoạt động hóa học của kim loại.',
    durationMin: 16,
    labId: 'metal-reactivity',
    sections: [
      {
        heading: '1. Dãy hoạt động hóa học của kim loại',
        paragraphs: [
          'Mức độ hoạt động hóa học của các kim loại giảm dần từ trái sang phải:',
        ],
        equations: ['K  >  Na  >  Ca  >  Mg  >  Al  >  Zn  >  Fe  >  Pb  >  (H)  >  Cu  >  Ag  >  Au'],
        bullets: [
          'Kim loại đứng đầu dãy (K, Na, Ca) phản ứng mạnh với nước ở nhiệt độ thường tạo dung dịch kiềm và khí H2.',
          'Kim loại đứng trước H phản ứng với dung dịch acid (HCl, H2SO4 loãng) giải phóng khí H2.',
          'Từ Mg trở đi, kim loại đứng trước đẩy được kim loại đứng sau ra khỏi dung dịch muối.',
        ],
      },
      {
        heading: '2. Các phản ứng minh họa kinh điển',
        paragraphs: [
          'Bạn có thể trực tiếp kiểm chứng từng phản ứng dưới đây trong Phòng thí nghiệm Ống nghiệm ảo:',
        ],
        equations: [
          'Fe + CuSO4 → FeSO4 + Cu↓   (đồng đỏ bám ngoài đinh sắt)',
          'Cu + 2AgNO3 → Cu(NO3)2 + 2Ag↓   (bạc trắng bám ngoài dây đồng)',
        ],
      },
    ],
    keyTakeaways: [
      'Cu, Ag, Au đứng sau H nên không phản ứng với dung dịch HCl.',
      'Mẹo nhớ nhanh: Khi Nào Cần May Áo Záp Sắt Phải Hỏi Cửa Hàng Á Phi Âu.',
    ],
  },
  {
    id: 'khtn9-bai23',
    grade: 9,
    chapter: 'Chương VII: Hydrocarbon',
    lessonNumber: 'Bài 22, 23 & 24',
    title: 'Hợp chất hữu cơ, Alkane và Alkene',
    summary:
      'Đặc điểm hợp chất hữu cơ; cấu tạo và tính chất của Methane (Alkane) và Ethylene (Alkene) — phản ứng cháy, phản ứng cộng làm mất màu nước bromine.',
    durationMin: 15,
    sections: [
      {
        heading: '1. Alkane (Hydrocarbon no — chỉ có liên kết đơn)',
        paragraphs: [
          'Alkane có công thức chung CnH2n+2 (n ≥ 1), tiêu biểu là Methane (CH4) — thành phần chính của khí thiên nhiên và khí biogas.',
        ],
        equations: ['CH4 + 2O2  ──(t°)──▶  CO2 + 2H2O   (tỏa nhiều nhiệt)'],
      },
      {
        heading: '2. Alkene (Hydrocarbon không no — có 1 liên kết đôi C=C)',
        paragraphs: [
          'Alkene có công thức chung CnH2n (n ≥ 2), tiêu biểu là Ethylene (C2H4, CH2=CH2). Do có liên kết đôi kém bền, Ethylene dễ tham gia phản ứng cộng và phản ứng trùng hợp.',
        ],
        equations: [
          'CH2=CH2 + Br2 → CH2Br–CH2Br   (làm mất màu da cam của nước bromine)',
          'n CH2=CH2  ──(t°, p, xt)──▶  (–CH2–CH2–)n   (nhựa PE)',
        ],
        highlight: {
          title: 'Cách nhận biết khí Ethylene (C2H4) và Methane (CH4)',
          content:
            'Dẫn hai khí qua dung dịch nước bromine (Br2) màu da cam: khí làm mất màu dung dịch Br2 là Ethylene (C2H4), khí không làm mất màu là Methane (CH4).',
        },
      },
    ],
    keyTakeaways: [
      'Alkane (CnH2n+2) có phản ứng cháy; Alkene (CnH2n) có thêm phản ứng cộng Br2 và trùng hợp tạo polymer.',
      'Nước bromine là thuốc thử kinh điển để phân biệt alkene với alkane.',
    ],
  },
  {
    id: 'khtn9-bai26',
    grade: 9,
    chapter: 'Chương VIII: Ethylic alcohol & Acetic acid',
    lessonNumber: 'Bài 26 & 27',
    title: 'Ethylic alcohol và Acetic acid',
    summary:
      'Công thức cấu tạo, tính chất hóa học đặc trưng của Ethylic alcohol (C2H5OH) và Acetic acid (CH3COOH), độ cồn và phản ứng ester hóa.',
    durationMin: 14,
    sections: [
      {
        heading: '1. Ethylic alcohol (C2H5OH)',
        paragraphs: [
          'Chất lỏng không màu, mùi thơm đặc trưng, tan vô hạn trong nước. Độ cồn là số mL ethylic alcohol nguyên chất có trong 100 mL dung dịch rượu ở 20 °C.',
        ],
        equations: [
          'C2H5OH + 3O2  ──(t°)──▶  2CO2 + 3H2O',
          '2C2H5OH + 2Na → 2C2H5ONa + H2↑',
        ],
      },
      {
        heading: '2. Acetic acid (CH3COOH) và Phản ứng ester hóa',
        paragraphs: [
          'Acetic acid là thành phần chính của giấm ăn (nồng độ 2% – 5%). Nó có đầy đủ tính chất của một acid yếu (làm quỳ tím hóa đỏ, tác dụng với kim loại trước H, base, oxide base, muối carbonate).',
        ],
        equations: [
          'CH3COOH + NaOH → CH3COONa + H2O',
          'CH3COOH + C2H5OH  ⇌(H2SO4 đặc, t°)  CH3COOC2H5 + H2O   (Ethyl acetate mùi thơm)',
        ],
      },
    ],
    keyTakeaways: [
      'Nhóm –OH trong C2H5OH phản ứng với Na giải phóng H2.',
      'Nhóm –COOH trong CH3COOH mang tính acid và tạo ester có mùi thơm khi đun với alcohol có H2SO4 đặc.',
    ],
  },
  {
    id: 'khtn9-bai29',
    grade: 9,
    chapter: 'Chương IX: Lipid, Carbohydrate, Protein',
    lessonNumber: 'Bài 29 & 30',
    title: 'Glucose, Saccharose, Tinh bột và Cellulose',
    summary:
      'Tính chất và cách nhận biết các hợp chất Carbohydrate quan trọng trong đời sống: phản ứng tráng bạc của Glucose và phản ứng màu với Iodine của Tinh bột.',
    durationMin: 12,
    sections: [
      {
        heading: '1. Glucose (C6H12O6) và Saccharose (C12H22O11)',
        paragraphs: [
          'Glucose có nhiều trong quả nho chín và mật ong, là nguồn năng lượng trực tiếp của tế bào. Saccharose là đường mía tinh thể trắng quen thuộc.',
        ],
        bullets: [
          'Glucose tham gia phản ứng tráng bạc (với AgNO3 trong dung dịch NH3) tạo lớp bạc sáng và phản ứng lên men rượu tạo C2H5OH + CO2.',
          'Saccharose không có phản ứng tráng bạc nhưng bị thủy phân trong môi trường acid (hoặc enzyme) tạo thành Glucose và Fructose.',
        ],
      },
      {
        heading: '2. Tinh bột và Cellulose: (C6H10O5)n',
        paragraphs: [
          'Tinh bột có nhiều trong gạo, ngô, khoai, sắn; Cellulose là thành phần chính của sợi bông và gỗ.',
        ],
        highlight: {
          title: 'Thuốc thử nhận biết Tinh bột',
          content:
            'Nhỏ vài giọt dung dịch Iodine (I2) màu nâu vào lát khoai tây hoặc hồ tinh bột → xuất hiện màu XANH TÍM đặc trưng.',
        },
      },
    ],
    keyTakeaways: [
      'Glucose có phản ứng tráng bạc và lên men rượu.',
      'Tinh bột tác dụng với dung dịch Iodine cho màu xanh tím đặc trưng.',
    ],
  },
];

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}
