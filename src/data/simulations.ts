import type { SimulationMeta } from '../types/chemistry';

export const SIMULATIONS: SimulationMeta[] = [
  {
    id: 'states-of-matter',
    grade: 6,
    lessonRef: 'KHTN 6 • Bài 10',
    lessonId: 'khtn6-bai10',
    title: 'Các thể của chất & Sự chuyển thể',
    shortDesc:
      'Đun nóng hoặc làm lạnh Nước, Oxygen, Neon để quan sát chuyển động hạt ở thể rắn, lỏng, khí và các mốc nóng chảy, bay hơi.',
    objective:
      'Quan sát sự thay đổi sắp xếp và tốc độ chuyển động của các hạt khi thay đổi nhiệt độ; phân biệt các quá trình nóng chảy, đông đặc, bay hơi và ngưng tụ.',
    tips: [
      'Kéo thanh nhiệt độ lên từ từ để quan sát tinh thể rắn tan ra thành chất lỏng.',
      'Chuyển giữa Nước (H2O), Oxygen (O2) và Neon (Ne) để so sánh nhiệt độ nóng chảy, nhiệt độ sôi.',
      'Bật chế độ hiển thị độ Kelvin (K) để làm quen với đơn vị nhiệt độ khoa học.',
    ],
    accentColor: '#15803d',
  },
  {
    id: 'build-atom',
    grade: 7,
    lessonRef: 'KHTN 7 • Bài 2 & 3',
    lessonId: 'khtn7-bai2',
    title: 'Xây dựng Nguyên tử (Mô hình Bohr)',
    shortDesc:
      'Tự tay thêm Proton, Neutron và Electron để lắp ráp 20 nguyên tố đầu tiên, theo dõi lớp vỏ electron, số khối và điện tích ion.',
    objective:
      'Hiểu số proton (Z) quyết định tên nguyên tố hóa học; nắm quy luật sắp xếp electron trên các lớp vỏ (2–8–8–2) và sự hình thành ion dương/âm.',
    tips: [
      'Thử tăng Proton lên 6, Neutron lên 6 và Electron lên 6 để tạo nguyên tử Carbon trung hòa.',
      'Giữ nguyên 11 Proton (Sodium) nhưng giảm Electron xuống 10 để quan sát ion Na+.',
      'Quan sát bảng tuần hoàn mini ở góc phải tự động làm nổi bật nguyên tố bạn vừa tạo.',
    ],
    accentColor: '#1d4ed8',
  },
  {
    id: 'solution-concentration',
    grade: 8,
    lessonRef: 'KHTN 8 • Bài 4',
    lessonId: 'khtn8-bai4',
    title: 'Nồng độ Dung dịch & Độ tan',
    shortDesc:
      'Rắc chất tan vào cốc, mở vòi thêm nước hoặc cho bay hơi để thấy màu dung dịch biến đổi, tính CM, C% và hiện tượng kết tinh khi bão hòa.',
    objective:
      'Trực quan hóa mối quan hệ giữa lượng chất tan (n), thể tích dung dịch (V), nồng độ mol (CM), nồng độ phần trăm (C%) và trạng thái bão hòa.',
    tips: [
      'Chọn Copper(II) sulfate (CuSO4) màu xanh lam và thêm dần chất tan đến khi xuất hiện tinh thể lắng ở đáy cốc.',
      'Mở vòi thêm nước để thấy nồng độ giảm và tinh thể dư tan trở lại.',
      'Tăng mức bay hơi để làm đặc dung dịch mà không cần thêm chất tan.',
    ],
    accentColor: '#c2410c',
  },
  {
    id: 'balance-equation',
    grade: 8,
    lessonRef: 'KHTN 8 • Bài 5 & 6',
    lessonId: 'khtn8-bai5',
    title: 'Cân bằng Phương trình Hóa học',
    shortDesc:
      'Điều chỉnh hệ số cân bằng kèm mô hình phân tử bóng-que và cán cân nguyên tử hai vế, có chế độ Thực hành và Thử thách tính điểm.',
    objective:
      'Vận dụng Định luật bảo toàn khối lượng để cân bằng số nguyên tử mỗi nguyên tố ở hai vế phương trình hóa học với bộ hệ số nguyên tối giản.',
    tips: [
      'Theo dõi cán cân nguyên tử: khi số nguyên tử trái = phải, thanh cân sẽ chuyển màu xanh và nằm ngang.',
      'Đảm bảo bộ hệ số là tối giản (ví dụ 2H2 + O2 → 2H2O thay vì 4H2 + 2O2 → 4H2O).',
      'Chuyển sang chế độ Thử thách (ẩn cán cân) để tự kiểm tra tốc độ cân bằng của bạn.',
    ],
    accentColor: '#c2410c',
  },
  {
    id: 'ph-scale',
    grade: 8,
    lessonRef: 'KHTN 8 • Bài 8 & 9',
    lessonId: 'khtn8-bai8',
    title: 'Thang pH & Chất chỉ thị màu',
    shortDesc:
      'Đo pH của các dung dịch quen thuộc, pha loãng bằng nước cất, nhúng giấy quỳ tím và nhỏ phenolphthalein để quan sát sự đổi màu.',
    objective:
      'Nhận biết môi trường Acid (pH < 7), Trung tính (pH = 7), Base (pH > 7); hiểu tác dụng của chất chỉ thị màu và ảnh hưởng của sự pha loãng lên giá trị pH.',
    tips: [
      'Thử chọn Giấm ăn hoặc Acid HCl rồi nhúng Giấy quỳ tím để xem quỳ chuyển đỏ.',
      'Chọn NaOH hoặc Nước vôi trong rồi nhỏ Phenolphthalein để quan sát dung dịch hóa hồng.',
      'Thêm nước cất vào cốc Acid để thấy pH tăng dần nhưng không bao giờ vượt quá 7.',
    ],
    accentColor: '#0d9488',
  },
  {
    id: 'metal-reactivity',
    grade: 9,
    lessonRef: 'KHTN 9 • Bài 19',
    lessonId: 'khtn9-bai19',
    title: 'Dãy hoạt động hóa học của Kim loại',
    shortDesc:
      'Thả các mẫu kim loại (Na, Mg, Zn, Fe, Cu, Ag) vào ống nghiệm chứa H2O, HCl, CuSO4, AgNO3 để quan sát sủi bọt khí và kết tủa bám kim loại.',
    objective:
      'Kiểm chứng quy luật dãy hoạt động hóa học của kim loại: kim loại mạnh hơn đẩy kim loại yếu hơn khỏi muối và kim loại đứng trước H tác dụng với acid giải phóng H2.',
    tips: [
      'So sánh tốc độ sủi bọt khí H2 khi thả lần lượt Mg, Zn, Fe và Cu vào dung dịch HCl.',
      'Thả đinh sắt (Fe) vào ống nghiệm CuSO4 xanh lam để thấy đồng đỏ bám ngoài đinh sắt.',
      'Thả dây đồng (Cu) vào AgNO3 để quan sát tinh thể bạc sáng và dung dịch chuyển xanh.',
    ],
    accentColor: '#be123c',
  },
];

export function getSimulationById(id: string): SimulationMeta | undefined {
  return SIMULATIONS.find((s) => s.id === id);
}
