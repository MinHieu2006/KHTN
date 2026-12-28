// Pure chemistry calculation utilities shared across PhET-style simulations and unit tests

export interface AtomAnalysis {
  valid: boolean;
  z: number;
  symbol: string;
  name: string;
  massNumber: number;
  charge: number;
  chargeLabel: string;
  shells: number[];
  stability: 'Bền' | 'Kém bền (phóng xạ)' | 'Không tồn tại';
}

const FIRST_20_ELEMENTS: Array<{ symbol: string; name: string; stableNeutrons: number[] }> = [
  { symbol: 'H', name: 'Hydrogen', stableNeutrons: [0, 1] },
  { symbol: 'He', name: 'Helium', stableNeutrons: [1, 2] },
  { symbol: 'Li', name: 'Lithium', stableNeutrons: [3, 4] },
  { symbol: 'Be', name: 'Beryllium', stableNeutrons: [5] },
  { symbol: 'B', name: 'Boron', stableNeutrons: [5, 6] },
  { symbol: 'C', name: 'Carbon', stableNeutrons: [6, 7] },
  { symbol: 'N', name: 'Nitrogen', stableNeutrons: [7, 8] },
  { symbol: 'O', name: 'Oxygen', stableNeutrons: [8, 9, 10] },
  { symbol: 'F', name: 'Fluorine', stableNeutrons: [10] },
  { symbol: 'Ne', name: 'Neon', stableNeutrons: [10, 11, 12] },
  { symbol: 'Na', name: 'Sodium', stableNeutrons: [12] },
  { symbol: 'Mg', name: 'Magnesium', stableNeutrons: [12, 13, 14] },
  { symbol: 'Al', name: 'Aluminium', stableNeutrons: [14] },
  { symbol: 'Si', name: 'Silicon', stableNeutrons: [14, 15, 16] },
  { symbol: 'P', name: 'Phosphorus', stableNeutrons: [16] },
  { symbol: 'S', name: 'Sulfur', stableNeutrons: [16, 17, 18, 20] },
  { symbol: 'Cl', name: 'Chlorine', stableNeutrons: [18, 20] },
  { symbol: 'Ar', name: 'Argon', stableNeutrons: [18, 20, 22] },
  { symbol: 'K', name: 'Potassium', stableNeutrons: [20, 22] },
  { symbol: 'Ca', name: 'Calcium', stableNeutrons: [20, 22, 23, 24] },
];

export function computeBohrShells(electrons: number): number[] {
  const capacities = [2, 8, 8, 2];
  const shells: number[] = [];
  let remaining = Math.max(0, Math.min(20, Math.floor(electrons)));
  for (const cap of capacities) {
    if (remaining <= 0) break;
    const placed = Math.min(cap, remaining);
    shells.push(placed);
    remaining -= placed;
  }
  return shells;
}

export function analyzeAtom(protons: number, neutrons: number, electrons: number): AtomAnalysis {
  if (protons < 1 || protons > 20) {
    return {
      valid: false,
      z: protons,
      symbol: '?',
      name: 'Chưa xác định',
      massNumber: protons + neutrons,
      charge: protons - electrons,
      chargeLabel: '0',
      shells: computeBohrShells(electrons),
      stability: 'Không tồn tại',
    };
  }
  const el = FIRST_20_ELEMENTS[protons - 1];
  const charge = protons - electrons;
  let chargeLabel = 'Trung hòa (0)';
  if (charge > 0) chargeLabel = `Ion dương (+${charge})`;
  if (charge < 0) chargeLabel = `Ion âm (${charge})`;

  const isStable = el.stableNeutrons.includes(neutrons);

  return {
    valid: true,
    z: protons,
    symbol: el.symbol,
    name: el.name,
    massNumber: protons + neutrons,
    charge,
    chargeLabel,
    shells: computeBohrShells(electrons),
    stability: isStable ? 'Bền' : 'Kém bền (phóng xạ)',
  };
}

// Solution concentration calculation (Molarity & Mass percentage)
export interface SolutionMetrics {
  molarity: number; // mol/L (capped by solubility)
  dissolvedMoles: number;
  precipitateMoles: number;
  massPercent: number; // %
  isSaturated: boolean;
}

export function calculateSolutionMetrics(
  totalMoles: number,
  volumeLiters: number,
  molarMass: number,
  maxSolubilityMolPerL: number
): SolutionMetrics {
  const safeVol = Math.max(0.05, volumeLiters);
  const safeMoles = Math.max(0, totalMoles);
  const maxDissolvableMoles = safeVol * maxSolubilityMolPerL;
  const isSaturated = safeMoles > maxDissolvableMoles + 1e-6;
  const dissolvedMoles = Math.min(safeMoles, maxDissolvableMoles);
  const precipitateMoles = Math.max(0, safeMoles - maxDissolvableMoles);
  const molarity = dissolvedMoles / safeVol;

  const soluteMassG = dissolvedMoles * molarMass;
  const waterMassG = safeVol * 1000; // density of water ~ 1000 g/L
  const massPercent =
    soluteMassG + waterMassG > 0 ? (soluteMassG / (soluteMassG + waterMassG)) * 100 : 0;

  return {
    molarity,
    dissolvedMoles,
    precipitateMoles,
    massPercent,
    isSaturated,
  };
}

// pH dilution calculation (keeps acidic solutions <= 7 and basic solutions >= 7)
export function calculateDilutedPh(
  stockPh: number,
  stockVolumeMl: number,
  waterVolumeMl: number
): number {
  const totalVol = stockVolumeMl + waterVolumeMl;
  if (stockVolumeMl <= 0 || totalVol <= 0) return 7.0;
  if (Math.abs(stockPh - 7.0) < 1e-4) return 7.0;

  const dilutionFactor = stockVolumeMl / totalVol;

  if (stockPh < 7.0) {
    const hStock = Math.pow(10, -stockPh);
    // Account for water auto-ionization equilibrium approximately: [H+]_total = (c + sqrt(c^2 + 4*Kw))/2
    const cAcid = hStock * dilutionFactor;
    const hTotal = 0.5 * (cAcid + Math.sqrt(cAcid * cAcid + 4e-14));
    return Math.min(7.0, Math.max(0, -Math.log10(hTotal)));
  } else {
    const stockPoh = 14 - stockPh;
    const ohStock = Math.pow(10, -stockPoh);
    const cBase = ohStock * dilutionFactor;
    const ohTotal = 0.5 * (cBase + Math.sqrt(cBase * cBase + 4e-14));
    const poh = -Math.log10(ohTotal);
    return Math.max(7.0, Math.min(14, 14 - poh));
  }
}

// Balancing chemical equations
export interface ChemicalTerm {
  formula: string;
  atoms: Record<string, number>;
}

export interface EquationChallenge {
  id: string;
  grade: 8 | 9;
  title: string;
  reactants: ChemicalTerm[];
  products: ChemicalTerm[];
  solution: number[]; // concatenated reactants + products minimal integer coefficients
}

export interface BalanceCheckResult {
  leftCounts: Record<string, number>;
  rightCounts: Record<string, number>;
  elements: string[];
  isBalanced: boolean;
  isMinimal: boolean;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export function checkEquationBalance(
  reactants: ChemicalTerm[],
  products: ChemicalTerm[],
  coeffs: number[]
): BalanceCheckResult {
  const leftCounts: Record<string, number> = {};
  const rightCounts: Record<string, number> = {};
  const elementSet = new Set<string>();

  reactants.forEach((term, idx) => {
    const c = coeffs[idx] ?? 0;
    Object.entries(term.atoms).forEach(([el, count]) => {
      elementSet.add(el);
      leftCounts[el] = (leftCounts[el] ?? 0) + count * c;
    });
  });

  products.forEach((term, idx) => {
    const c = coeffs[reactants.length + idx] ?? 0;
    Object.entries(term.atoms).forEach(([el, count]) => {
      elementSet.add(el);
      rightCounts[el] = (rightCounts[el] ?? 0) + count * c;
    });
  });

  const elements = Array.from(elementSet);
  const allPositive = coeffs.every((c) => c >= 1);
  const isBalanced =
    allPositive && elements.every((el) => (leftCounts[el] ?? 0) === (rightCounts[el] ?? 0));

  const overallGcd = coeffs.reduce((acc, cur) => gcd(acc, cur), 0);
  const isMinimal = isBalanced && overallGcd === 1;

  return {
    leftCounts,
    rightCounts,
    elements,
    isBalanced,
    isMinimal,
  };
}

// Metal Reactivity Series (KHTN 9 - Bài 19)
export type MetalKey = 'Na' | 'Mg' | 'Zn' | 'Fe' | 'Cu' | 'Ag';
export type ReagentKey = 'H2O' | 'HCl' | 'CuSO4' | 'AgNO3';

export interface MetalReactionOutcome {
  reacts: boolean;
  intensity: 'none' | 'slow' | 'moderate' | 'vigorous' | 'explosive';
  equation: string;
  observation: string;
  explanation: string;
  gasProduced: boolean;
  coatingColor?: string;
  finalSolutionColor: string;
}

export function evaluateMetalReaction(
  metal: MetalKey,
  reagent: ReagentKey
): MetalReactionOutcome {
  if (reagent === 'H2O') {
    if (metal === 'Na') {
      return {
        reacts: true,
        intensity: 'explosive',
        equation: '2Na + 2H2O → 2NaOH + H2↑',
        observation:
          'Mẫu Sodium nóng chảy thành giọt tròn, chạy nhanh trên mặt nước, tỏa nhiệt mạnh và sủi bọt khí Hydrogen dữ dội.',
        explanation:
          'Na là kim loại kiềm hoạt động hóa học rất mạnh, tác dụng mãnh liệt với nước ở nhiệt độ thường tạo dung dịch kiềm NaOH và khí H2.',
        gasProduced: true,
        finalSolutionColor: 'rgba(226, 232, 240, 0.35)',
      };
    }
    return {
      reacts: false,
      intensity: 'none',
      equation: 'Không xảy ra phản ứng ở nhiệt độ thường',
      observation: `Mẩu ${metal} chìm xuống đáy ống nghiệm, không có bọt khí hay sự thay đổi màu sắc.`,
      explanation: `Ở điều kiện thường, chỉ các kim loại kiềm và kiềm thổ mạnh (như K, Na, Ca, Ba) mới tác dụng mạnh với nước. ${metal} không phản ứng với nước lạnh.`,
      gasProduced: false,
      finalSolutionColor: 'rgba(219, 234, 254, 0.35)',
    };
  }

  if (reagent === 'HCl') {
    if (metal === 'Cu' || metal === 'Ag') {
      return {
        reacts: false,
        intensity: 'none',
        equation: 'Không xảy ra phản ứng',
        observation: `Không có hiện tượng gì xảy ra, kim loại ${metal} không tan trong dung dịch HCl.`,
        explanation: `${metal} đứng sau Hydrogen (H) trong dãy hoạt động hóa học nên không đẩy được H ra khỏi dung dịch acid HCl.`,
        gasProduced: false,
        finalSolutionColor: 'rgba(226, 232, 240, 0.35)',
      };
    }
    if (metal === 'Na') {
      return {
        reacts: true,
        intensity: 'explosive',
        equation: '2Na + 2HCl → 2NaCl + H2↑',
        observation: 'Phản ứng xảy ra cực kỳ mãnh liệt, sủi bọt khí H2 rất mạnh và tỏa nhiều nhiệt.',
        explanation: 'Na hoạt động hóa học rất mạnh, đứng đầu dãy nên phản ứng dữ dội với dung dịch acid.',
        gasProduced: true,
        finalSolutionColor: 'rgba(226, 232, 240, 0.35)',
      };
    }
    if (metal === 'Mg') {
      return {
        reacts: true,
        intensity: 'vigorous',
        equation: 'Mg + 2HCl → MgCl2 + H2↑',
        observation: 'Dải Magnesium tan nhanh, sủi bọt khí không màu (H2) mạnh mẽ, ống nghiệm ấm lên.',
        explanation: 'Mg đứng trước H khá xa trong dãy hoạt động hóa học nên phản ứng rất nhanh với HCl.',
        gasProduced: true,
        finalSolutionColor: 'rgba(226, 232, 240, 0.35)',
      };
    }
    if (metal === 'Zn') {
      return {
        reacts: true,
        intensity: 'moderate',
        equation: 'Zn + 2HCl → ZnCl2 + H2↑',
        observation: 'Viên Zinc tan dần, sủi bọt khí H2 đều đặn trên bề mặt kim loại.',
        explanation: 'Zn đứng trước H nên đẩy được Hydrogen ra khỏi dung dịch HCl. Đây là phản ứng phổ biến để điều chế H2 trong phòng thí nghiệm.',
        gasProduced: true,
        finalSolutionColor: 'rgba(226, 232, 240, 0.35)',
      };
    }
    // Fe
    return {
      reacts: true,
      intensity: 'slow',
      equation: 'Fe + 2HCl → FeCl2 + H2↑',
      observation: 'Đinh sắt tan chậm, sủi bọt khí H2 nhỏ, dung dịch chuyển dần sang màu xanh lục rất nhạt (FeCl2).',
      explanation: 'Fe đứng trước H trong dãy hoạt động hóa học nhưng hoạt động yếu hơn Mg và Zn.',
      gasProduced: true,
      finalSolutionColor: 'rgba(187, 247, 208, 0.42)',
    };
  }

  if (reagent === 'CuSO4') {
    if (metal === 'Cu' || metal === 'Ag') {
      return {
        reacts: false,
        intensity: 'none',
        equation: 'Không xảy ra phản ứng',
        observation: 'Dung dịch CuSO4 giữ nguyên màu xanh lam, không có chất rắn mới bám vào kim loại.',
        explanation:
          metal === 'Cu'
            ? 'Cu không tự đẩy chính mình ra khỏi dung dịch muối CuSO4.'
            : 'Ag đứng sau Cu trong dãy hoạt động hóa học nên không đẩy được Cu ra khỏi dung dịch muối.',
        gasProduced: false,
        finalSolutionColor: 'rgba(37, 99, 235, 0.45)',
      };
    }
    if (metal === 'Na') {
      return {
        reacts: true,
        intensity: 'vigorous',
        equation: '2Na + 2H2O → 2NaOH + H2↑ ; 2NaOH + CuSO4 → Cu(OH)2↓ + Na2SO4',
        observation:
          'Na phản ứng mạnh với nước tạo khí H2, đồng thời xuất hiện kết tủa xanh lơ Cu(OH)2 trong dung dịch.',
        explanation:
          'Kim loại kiềm như Na tác dụng với nước trong dung dịch trước, sau đó base NaOH phản ứng với CuSO4 tạo kết tủa Cu(OH)2 (không đẩy trực tiếp kim loại Cu).',
        gasProduced: true,
        finalSolutionColor: 'rgba(56, 189, 248, 0.55)',
      };
    }
    const colorMap: Record<'Mg' | 'Zn' | 'Fe', string> = {
      Mg: 'rgba(219, 234, 254, 0.35)',
      Zn: 'rgba(219, 234, 254, 0.35)',
      Fe: 'rgba(187, 247, 208, 0.45)',
    };
    return {
      reacts: true,
      intensity: metal === 'Mg' ? 'vigorous' : 'moderate',
      equation: `${metal} + CuSO4 → ${metal}SO4 + Cu↓`,
      observation: `Có lớp kim loại đồng (Cu) màu đỏ nâu bám ngoài thanh ${metal}; màu xanh lam của dung dịch CuSO4 nhạt dần.`,
      explanation: `${metal} đứng trước Cu trong dãy hoạt động hóa học nên đẩy được Cu ra khỏi dung dịch muối CuSO4.`,
      gasProduced: false,
      coatingColor: '#b45309',
      finalSolutionColor: colorMap[metal],
    };
  }

  // AgNO3
  if (metal === 'Ag') {
    return {
      reacts: false,
      intensity: 'none',
      equation: 'Không xảy ra phản ứng',
      observation: 'Không có hiện tượng gì xảy ra.',
      explanation: 'Ag không tự phản ứng với dung dịch muối AgNO3.',
      gasProduced: false,
      finalSolutionColor: 'rgba(226, 232, 240, 0.3)',
    };
  }
  if (metal === 'Na') {
    return {
      reacts: true,
      intensity: 'vigorous',
      equation: '2Na + 2H2O → 2NaOH + H2↑ (sau đó tạo kết tủa Ag2O nâu đen)',
      observation: 'Sủi bọt khí H2 dữ dội và xuất hiện kết tủa sẫm màu trong dung dịch.',
      explanation: 'Na tác dụng với nước trước khi tiếp xúc với ion Ag+ trong dung dịch.',
      gasProduced: true,
      finalSolutionColor: 'rgba(148, 163, 184, 0.5)',
    };
  }
  const isCu = metal === 'Cu';
  return {
    reacts: true,
    intensity: 'moderate',
    equation: `${metal} + 2AgNO3 → ${metal}(NO3)2 + 2Ag↓`,
    observation: isCu
      ? 'Có lớp tinh thể bạc (Ag) màu trắng xám bám sáng lấp lánh ngoài dây đồng; dung dịch không màu chuyển dần sang màu xanh lam (Cu(NO3)2).'
      : `Có lớp kim loại bạc (Ag) màu trắng xám bám ngoài thanh ${metal}.`,
    explanation: `${metal} đứng trước Ag trong dãy hoạt động hóa học nên đẩy được Ag ra khỏi dung dịch muối AgNO3.`,
    gasProduced: false,
    coatingColor: '#cbd5e1',
    finalSolutionColor: isCu ? 'rgba(37, 99, 235, 0.42)' : 'rgba(226, 232, 240, 0.35)',
  };
}
