export const PROBLEMS_S04_08 = [
  {
    id: 'TL-21',
    num: 21,
    slideId: '4',
    topicId: '4-2',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Slide 4 (Example 17) & Giáo trình Proakis Ch. 14',
    title: 'Tính Hồ sơ Công suất–Trễ Đa đường (PDP): Trễ Trung bình, Trải trễ RMS σ_τ & Băng thông Kết hợp B_c',
    statementHtml: `
      <p>Một kênh vô tuyến đa đường đô thị được đo đạc gồm $4$ thành phần tia phản xạ rời rạc có thời gian trễ và mức công suất thu tương đối (theo dB) như sau:</p>
      <ul>
        <li>Tia 1: $\\tau_1 = 0\\text{ }\\mu\\text{s}$, $P_1 = -10\\text{ dB}$</li>
        <li>Tia 2: $\\tau_2 = 1\\text{ }\\mu\\text{s}$, $P_2 = 0\\text{ dB}$</li>
        <li>Tia 3: $\\tau_3 = 2\\text{ }\\mu\\text{s}$, $P_3 = 0\\text{ dB}$</li>
        <li>Tia 4: $\\tau_4 = 5\\text{ }\\mu\\text{s}$, $P_4 = -10\\text{ dB}$</li>
      </ul>
      <p><b>a)</b> Tính trễ dư trung bình (Mean Excess Delay) $\\bar{\\tau}$ và độ trải trễ hiệu dụng (RMS Delay Spread) $\\sigma_\\tau$ của kênh truyền.</p>
      <p><b>b)</b> Tính băng thông kết hợp $B_c$ tương ứng mức tương quan tần số $0.5$ ($B_{c,0.5} \\approx \\frac{1}{5\\sigma_\\tau}$) và mức tương quan chặt $0.9$ ($B_{c,0.9} \\approx \\frac{1}{50\\sigma_\\tau}$). Nếu phát tín hiệu GSM tốc độ ký hiệu $R_s = 270.83\\text{ kbaud}$ qua kênh này thì kênh có bị chọn lọc tần số (ISI) không?</p>
    `,
    hintIdeaHtml: `
      <p><b>Cảnh báo bẫy số 1:</b> Tuyệt đối KHÔNG được thay trực tiếp số âm dB ($-10, 0$) vào công thức trung bình có trọng số! Phải đổi toàn bộ $P_i(\\text{dB})$ sang <b>tỉ số công suất tuyến tính</b> $p_i = 10^{P_i(\\text{dB})/10}$ trước ($0\\text{ dB} \\to 1.0$; $-10\\text{ dB} \\to 0.1$)!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Đổi công suất tuyến tính: $p_i = 10^{P_i(\\text{dB})/10} \\implies p_1 = 0.1,\\; p_2 = 1.0,\\; p_3 = 1.0,\\; p_4 = 0.1$.</li>
        <li>$\\bar{\\tau} = \\dfrac{\\sum p_i \\tau_i}{\\sum p_i}, \\qquad \\overline{\\tau^2} = \\dfrac{\\sum p_i \\tau_i^2}{\\sum p_i}, \\qquad \\sigma_\\tau = \\sqrt{\\overline{\\tau^2} - (\\bar{\\tau})^2}$.</li>
        <li>$B_{c,0.5} \\approx \\dfrac{1}{5\\sigma_\\tau}, \\qquad B_{c,0.9} \\approx \\dfrac{1}{50\\sigma_\\tau}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $\\bar{\\tau} \\approx \\mathbf{1.591\\text{ }\\mu\\text{s}}$, $\\sigma_\\tau \\approx \\mathbf{0.937\\text{ }\\mu\\text{s}}$; (b) $B_{c,0.5} \\approx \\mathbf{213.4\\text{ kHz}}$, $B_{c,0.9} \\approx \\mathbf{21.34\\text{ kHz}}$. Tín hiệu GSM ($R_s \\approx 270.83\\text{ kbaud} > B_{c,0.5}$, $T_s \\approx 3.69\\text{ }\\mu\\text{s}$ cùng cỡ với $\\sigma_\\tau, \\tau_{\\max}$) chịu <b>Fading chọn lọc tần số (có ISI)</b> nên bắt buộc phải dùng bộ cân bằng!</p>
    `,
    solutionHtml: `
      <p><b>a) Tính $\\bar{\\tau}$ và $\\sigma_\\tau$:</b></p>
      <ul>
        <li>Quy đổi mức công suất tương đối từ dB sang thang tuyến tính:
          $$p_1 = 10^{-10/10} = 0.1, \\quad p_2 = 10^{0} = 1.0, \\quad p_3 = 10^{0} = 1.0, \\quad p_4 = 10^{-10/10} = 0.1$$
          Tổng trọng số công suất: $P_{\\text{tot}} = 0.1 + 1.0 + 1.0 + 0.1 = 2.2$.</li>
        <li>Trễ dư trung bình:
          $$\\bar{\\tau} = \\frac{0.1(0) + 1.0(1) + 1.0(2) + 0.1(5)}{2.2} = \\frac{3.5}{2.2} \\approx \\mathbf{1.5909\\text{ }\\mu\\text{s}}$$</li>
        <li>Mô-men bậc hai của trễ:
          $$\\overline{\\tau^2} = \\frac{0.1(0^2) + 1.0(1^2) + 1.0(2^2) + 0.1(5^2)}{2.2} = \\frac{0 + 1 + 4 + 2.5}{2.2} = \\frac{7.5}{2.2} \\approx 3.4091\\text{ }\\mu\\text{s}^2$$</li>
        <li>Độ trải trễ hiệu dụng RMS:
          $$\\sigma_\\tau = \\sqrt{\\overline{\\tau^2} - (\\bar{\\tau})^2} = \\sqrt{3.4091 - (1.5909)^2} = \\sqrt{3.4091 - 2.5310} = \\sqrt{0.8781} \\approx \\mathbf{0.9371\\text{ }\\mu\\text{s}}$$</li>
      </ul>
      <p><b>b) Băng thông kết hợp và đánh giá kênh cho GSM:</b></p>
      <ul>
        <li>$B_{c,0.5} \\approx \\dfrac{1}{5 \\times 0.9371 \\times 10^{-6}} \\approx \\mathbf{213.4\\text{ kHz}}$; $B_{c,0.9} \\approx \\dfrac{1}{50 \\times 0.9371 \\times 10^{-6}} \\approx \\mathbf{21.34\\text{ kHz}}$.</li>
        <li>Tín hiệu GSM có $R_s = 270.83\\text{ kbaud}$ ($B_s \\approx 200\\text{ kHz} \\gg B_{c,0.9}$ và chu kỳ ký hiệu $T_s = 3.69\\text{ }\\mu\\text{s} < \\tau_{\\max} = 5\\text{ }\\mu\\text{s}$), không thỏa điều kiện $T_s \\gg \\sigma_\\tau$. Do đó kênh gây <b>Fading chọn lọc tần số và sinh ISI</b> giữa 2–3 ký hiệu liên tiếp (đó chính là lý do mỗi khe GSM đều phải nhúng 26 bit Training ở giữa để chạy bộ cân bằng Viterbi!).</li>
      </ul>
    `,
  },
  {
    id: 'TL-22',
    num: 22,
    slideId: '4',
    topicId: '4-2',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 4 (tr. 18–28) & Ngân hàng Ôn thi Cuối kỳ UET',
    title: 'Phân loại 4 Chế độ Fading cho Thiết bị Di động trên Đường Cao tốc (Doppler & Trải trễ)',
    statementHtml: `
      <p>Một thiết bị đầu cuối trên ô tô di chuyển với vận tốc $v = 108\\text{ km/h}$ thu sóng từ trạm gốc ở tần số sóng mang $f_c = 2.0\\text{ GHz}$. Kênh truyền đa đường tại khu vực này có độ trải trễ hiệu dụng $\\sigma_\\tau = 1.0\\text{ }\\mu\\text{s}$ (lấy vận tốc ánh sáng $c = 3 \\times 10^8\\text{ m/s}$).</p>
      <p><b>a)</b> Tính bước sóng $\\lambda$, độ dịch tần Doppler cực đại $f_d$, độ trải phổ Doppler $B_D = 2f_d$, thời gian kết hợp $T_c$ (theo quy tắc trung bình hình học $T_c = \\frac{0.423}{f_d}$) và băng thông kết hợp $B_c = \\frac{1}{5\\sigma_\\tau}$.</p>
      <p><b>b)</b> Phân loại đầy đủ chế độ Fading của kênh (Phẳng hay Chọn lọc tần số? Chậm hay Nhanh?) đối với 3 dịch vụ sau:</p>
      <ol>
        <li><b>Dịch vụ IoT băng siêu hẹp:</b> tốc độ ký hiệu $R_{s1} = 100\\text{ baud}$.</li>
        <li><b>Dịch vụ Thoại số băng hẹp:</b> tốc độ ký hiệu $R_{s2} = 10\\text{ kbaud}$.</li>
        <li><b>Dịch vụ Video băng rộng đơn sóng mang:</b> tốc độ ký hiệu $R_{s3} = 2\\text{ Mbaud}$.</li>
      </ol>
    `,
    hintIdeaHtml: `
      <p>Đổi ngay $v = 108 / 3.6 = 30\\text{ m/s}$! Tính cặp thông số chuẩn của kênh $(T_c, B_c)$ và $(\\sigma_\\tau, f_d)$. Với mỗi dịch vụ $R_{si}$, tính chu kỳ ký hiệu $T_{si} = 1 / R_{si}$ rồi lập bảng so sánh kép: $T_{si}$ so với $\\sigma_\\tau = 1\\text{ }\\mu\\text{s}$ (phân định Flat vs. Freq-Selective) và $T_{si}$ so với $T_c$ (phân định Slow vs. Fast)!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$v = \\dfrac{108}{3.6} = 30\\text{ m/s}, \\quad \\lambda = \\dfrac{c}{f_c}, \\quad f_d = \\dfrac{v}{\\lambda} = \\dfrac{v f_c}{c}$.</li>
        <li>$T_c = \\dfrac{0.423}{f_d}, \\quad B_c = \\dfrac{1}{5\\sigma_\\tau}$.</li>
        <li>So sánh thời lượng ký hiệu $T_s = 1/R_s$: $T_s \\gg \\sigma_\\tau \\to$ Phẳng; $T_s \\lesssim \\sigma_\\tau \\to$ Chọn lọc tần số; $T_s \\ll T_c \\to$ Chậm; $T_s \\gtrsim T_c \\to$ Nhanh.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $\\lambda = \\mathbf{0.15\\text{ m}}$, $f_d = \\mathbf{200\\text{ Hz}}$, $B_D = \\mathbf{400\\text{ Hz}}$, $T_c \\approx \\mathbf{2.115\\text{ ms}}$, $B_c = \\mathbf{200\\text{ kHz}}$; (b) Dịch vụ 1 ($T_{s1} = 10\\text{ ms} > T_c$, $T_{s1} \\gg \\sigma_\\tau$): <b>Fading Phẳng + Nhanh</b>; Dịch vụ 2 ($T_{s2} = 100\\text{ }\\mu\\text{s}$): <b>Fading Phẳng + Chậm</b>; Dịch vụ 3 ($T_{s3} = 0.5\\text{ }\\mu\\text{s} < \\sigma_\\tau$, $T_{s3} \\ll T_c$): <b>Fading Chọn lọc tần số + Chậm</b>.</p>
    `,
    solutionHtml: `
      <p><b>a) Tính các tham số đặc trưng của kênh vô tuyến di động:</b></p>
      <ul>
        <li>Đổi vận tốc sang đơn vị chuẩn SI: $v = \\dfrac{108}{3.6} = \\mathbf{30\\text{ m/s}}$.</li>
        <li>Bước sóng sóng mang: $\\lambda = \\dfrac{c}{f_c} = \\dfrac{3 \\times 10^8}{2.0 \\times 10^9} = \\mathbf{0.15\\text{ m}}$ ($15\\text{ cm}$).</li>
        <li>Độ dịch tần Doppler cực đại: $f_d = \\dfrac{v}{\\lambda} = \\dfrac{30}{0.15} = \\mathbf{200\\text{ Hz}} \\implies$ Độ trải Doppler $B_D = 2f_d = \\mathbf{400\\text{ Hz}}$.</li>
        <li>Thời gian kết hợp của kênh: $T_c = \\dfrac{0.423}{f_d} = \\dfrac{0.423}{200} = 2.115 \\times 10^{-3}\\text{ s} = \\mathbf{2.115\\text{ ms}}$.</li>
        <li>Băng thông kết hợp của kênh: $B_c = \\dfrac{1}{5\\sigma_\\tau} = \\dfrac{1}{5 \\times 10^{-6}} = \\mathbf{200\\text{ kHz}}$.</li>
      </ul>
      <p><b>b) Phân loại chế độ Fading cho 3 dịch vụ:</b></p>
      <ol>
        <li><b>Dịch vụ 1 ($R_{s1} = 100\\text{ baud} \\implies T_{s1} = 10\\text{ ms}$, $B_{s1} \\approx 100\\text{ Hz}$):</b>
          <ul>
            <li>Miền trễ/tần số: $T_{s1} = 10\\,000\\text{ }\\mu\\text{s} \\gg \\sigma_\\tau = 1\\text{ }\\mu\\text{s}$ ($B_{s1} \\ll B_c$) $\\implies$ <b>Fading phẳng (Flat Fading)</b>.</li>
            <li>Miền thời gian/Doppler: $T_{s1} = 10\\text{ ms} > T_c = 2.115\\text{ ms}$ ($B_{s1} < f_d$) $\\implies$ kênh biến đổi mạnh ngay trong 1 ký hiệu $\\implies$ <b>Fading nhanh (Fast Fading)</b>.</li>
          </ul>
        </li>
        <li><b>Dịch vụ 2 ($R_{s2} = 10\\text{ kbaud} \\implies T_{s2} = 100\\text{ }\\mu\\text{s} = 0.1\\text{ ms}$, $B_{s2} \\approx 10\\text{ kHz}$):</b>
          <ul>
            <li>$T_{s2} = 100\\text{ }\\mu\\text{s} \\gg \\sigma_\\tau = 1\\text{ }\\mu\\text{s}$ ($10\\text{ kHz} \\ll 200\\text{ kHz}$) $\\implies$ <b>Fading phẳng (Flat)</b>.</li>
            <li>$T_{s2} = 0.1\\text{ ms} \\ll T_c = 2.115\\text{ ms}$ ($10\\text{ kHz} \\gg 200\\text{ Hz}$) $\\implies$ kênh đứng yên qua $\\sim 21$ ký hiệu $\\implies$ <b>Fading chậm (Slow)</b>.</li>
          </ul>
        </li>
        <li><b>Dịch vụ 3 ($R_{s3} = 2\\text{ Mbaud} \\implies T_{s3} = 0.5\\text{ }\\mu\\text{s}$, $B_{s3} \\approx 2\\text{ MHz}$):</b>
          <ul>
            <li>$T_{s3} = 0.5\\text{ }\\mu\\text{s} < \\sigma_\\tau = 1.0\\text{ }\\mu\\text{s}$ ($2\\text{ MHz} \\gg 200\\text{ kHz}$) $\\implies$ <b>Fading chọn lọc tần số (Frequency-Selective, gây ISI nặng)</b>.</li>
            <li>$T_{s3} = 0.5\\text{ }\\mu\\text{s} \\ll T_c = 2115\\text{ }\\mu\\text{s}$ $\\implies$ <b>Fading chậm (Slow)</b> — kịch bản lý tưởng để áp dụng CP-OFDM!</li>
          </ul>
        </li>
      </ol>
    `,
  },
  {
    id: 'TL-23',
    num: 23,
    slideId: '4',
    topicId: '4-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 4 (tr. 30–35) & Giáo trình Proakis Ch. 14 (§14.2)',
    title: 'Định lượng Tổn thất Công suất 26 dB của BPSK trên Kênh Fading Rayleigh so với Kênh AWGN',
    statementHtml: `
      <p>Xét hệ thống điều chế BPSK kết hợp truyền trên hai môi trường khác nhau nhưng cùng yêu cầu đạt xác suất lỗi bit trung bình $\\bar{P}_b = 10^{-4}$:</p>
      <ul>
        <li><b>Môi trường 1:</b> Kênh tĩnh chỉ có tạp âm trắng AWGN (biết $Q(3.719) = 10^{-4}$).</li>
        <li><b>Môi trường 2:</b> Kênh vô tuyến đô thị NLOS chịu Fading Rayleigh phẳng chậm, không sử dụng phân tập.</li>
      </ul>
      <p><b>a)</b> Tính tỉ số $(E_b/N_0)$ yêu cầu (theo $\\text{dB}$) trong từng môi trường và xác định tổn thất Fading (Fading Margin) mà máy phát phải bù thêm ở Môi trường 2.</p>
      <p><b>b)</b> Nếu ở Môi trường 2 lắp thêm <b>phân tập thu không gian $L = 2$ anten</b> độc lập kết hợp tỉ số cực đại (MRC), hãy dùng công thức tiệm cận $\\bar{P}_{b,\\text{MRC}} \\approx \\binom{2L-1}{L}\\left(\\frac{1}{4\\bar{\\gamma}_b}\\right)^L$ tính mức $\\bar{\\gamma}_b$ (dB) cần thiết trên mỗi nhánh và lượng công suất tiết kiệm được!</p>
    `,
    hintIdeaHtml: `
      <p>Bài toán mở mắt cho thấy sức mạnh thần kỳ của Phân tập! Với Rayleigh $L=1$, giải $\\frac{1}{4\\bar{\\gamma}_b} = 10^{-4} \\implies \\bar{\\gamma}_b = 2500$ ($33.98\\text{ dB}$). Với MRC $L=2$, hệ số tổ hợp $\\binom{3}{2} = 3$, giải $3\\left(\\frac{1}{4\\bar{\\gamma}_b}\\right)^2 = 10^{-4} \\implies 4\\bar{\\gamma}_b = \\sqrt{3\\times 10^4} = 100\\sqrt{3}$ — giảm hàng chục dB ngay lập tức!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>AWGN: $P_b = Q(\\sqrt{2\\gamma_b}) = 10^{-4} \\implies \\gamma_b = \\dfrac{3.719^2}{2}$.</li>
        <li>Rayleigh ($L = 1$, SNR cao): $\\bar{P}_b \\approx \\dfrac{1}{4\\bar{\\gamma}_b}$.</li>
        <li>Rayleigh + MRC bậc $L = 2$: $\\bar{P}_b \\approx \\binom{3}{2}\\dfrac{1}{(4\\bar{\\gamma}_b)^2} = \\dfrac{3}{16\\,\\bar{\\gamma}_b^2}$ (tổng SNR 2 nhánh là $2\\bar{\\gamma}_b$).</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) AWGN cần $\\mathbf{8.40\\text{ dB}}$, Rayleigh $L=1$ cần $\\mathbf{33.98\\text{ dB}} \\implies$ tổn thất Fading lên tới $\\mathbf{25.58\\text{ dB}}$ (tốn gấp $361$ lần công suất!); (b) Với MRC $L=2$, mỗi nhánh chỉ cần $\\bar{\\gamma}_b \\approx 43.30 \\leftrightarrow \\mathbf{16.36\\text{ dB}}$ (tổng 2 nhánh $19.37\\text{ dB}$), <b>tiết kiệm ngay $17.62\\text{ dB}$</b> so với 1 anten!</p>
    `,
    solutionHtml: `
      <p><b>a) So sánh $E_b/N_0$ yêu cầu giữa AWGN và Rayleigh ($L = 1$):</b></p>
      <ul>
        <li><b>Trên kênh AWGN:</b>
          $$Q\\!\\left(\\sqrt{2\\gamma_b}\\right) = 10^{-4} = Q(3.719) \\implies \\gamma_b = \\frac{3.719^2}{2} = \\frac{13.831}{2} \\approx 6.915 \\xrightarrow{10\\log_{10}} \\mathbf{8.40\\text{ dB}}$$</li>
        <li><b>Trên kênh Rayleigh phẳng ($L = 1$):</b> Từ công thức chính xác $\\bar{P}_b = \\frac{1}{2}\\big(1 - \\sqrt{\\frac{\\bar{\\gamma}_b}{1+\\bar{\\gamma}_b}}\\big) \\approx \\frac{1}{4\\bar{\\gamma}_b}$ (rất chính xác vì $\\bar{\\gamma}_b \\gg 1$):
          $$\\frac{1}{4\\bar{\\gamma}_b} = 10^{-4} \\implies \\bar{\\gamma}_b = 2500 \\xrightarrow{10\\log_{10}} \\mathbf{33.98\\text{ dB}}$$</li>
        <li><b>Tổn thất công suất do Fading:</b> $\\Delta = 33.98 - 8.40 = \\mathbf{25.58\\text{ dB}}$ (máy phát phải phát công suất lớn gấp $2500 / 6.915 \\approx \\mathbf{361.5\\text{ lần}}$ chỉ để đạt cùng $\\text{BER} = 10^{-4}$!).</li>
      </ul>
      <p><b>b) Hiệu quả khi dùng Phân tập thu MRC $L = 2$ anten:</b></p>
      <ul>
        <li>Áp dụng công thức tiệm cận cho $L = 2$:
          $$\\bar{P}_b \\approx \\binom{2(2)-1}{2}\\left(\\frac{1}{4\\bar{\\gamma}_b}\\right)^2 = 3 \\cdot \\frac{1}{16\\bar{\\gamma}_b^2} = 10^{-4}$$
          $$\\implies 4\\bar{\\gamma}_b = \\sqrt{3 \\times 10^4} = 100\\sqrt{3} \\approx 173.205 \\implies \\bar{\\gamma}_b \\approx 43.301 \\xrightarrow{10\\log_{10}} \\mathbf{16.36\\text{ dB/nhánh}}$$</li>
        <li>Chỉ nhờ gắn thêm 1 anten thu thứ hai (không tốn thêm công suất phát và không tốn thêm 1 Hz băng thông nào!), mức $E_b/N_0$ cần thiết tại mỗi anten thu giảm từ $33.98\\text{ dB}$ xuống $16.36\\text{ dB}$ — đạt <b>độ lợi phân tập khổng lồ $+17.62\\text{ dB}$</b>!</li>
      </ul>
    `,
  },
  {
    id: 'TL-24',
    num: 24,
    slideId: '5',
    topicId: '5-1',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 5 (tr. 3–7) & Giáo trình Proakis Ch. 14 (§14.4)',
    title: 'Phân tập Không gian L Nhánh: So sánh Xác suất Sập kênh (Outage) & SNR của SC vs. MRC',
    statementHtml: `
      <p>Một máy thu di động sử dụng $L = 3$ nhánh anten độc lập thống kê đặt cách nhau $> \\lambda/2$ trong môi trường Fading Rayleigh, mỗi nhánh có cùng tỉ số SNR trung bình $\\bar{\\gamma} = 10\\text{ dB}$ (tức $\\bar{\\gamma}_{\\text{lin}} = 10$). Hệ thống bị coi là <b>sập kênh (Outage)</b> nếu SNR tức thời sau bộ kết hợp tụt xuống dưới ngưỡng tối thiểu $\\gamma_{\\text{th}} = 3\\text{ dB}$ (tức $\\gamma_{\\text{th,lin}} \\approx 2$).</p>
      <p><b>a)</b> Tính xác suất sập kênh $P_{\\text{out}}$ khi chỉ dùng $1$ anten đơn lẻ ($L = 1$) so với khi dùng bộ kết hợp chọn nhánh tốt nhất <b>Selection Combining (SC)</b> với $L = 3$ anten.</p>
      <p><b>b)</b> Tính tỉ số SNR trung bình đầu ra (theo tuyến tính và dB) của bộ kết hợp <b>SC</b> so với bộ kết hợp tối ưu <b>Maximal-Ratio Combining (MRC)</b> ở $L = 3$ nhánh.</p>
    `,
    hintIdeaHtml: `
      <p>Trên mỗi nhánh Rayleigh, SNR tức thời $\\gamma_i$ có phân bố mũ nên xác suất nhánh $i$ bị dưới ngưỡng $\\gamma_{\\text{th}}$ là $F(\\gamma_{\\text{th}}) = P(\\gamma_i < \\gamma_{\\text{th}}) = 1 - e^{-\\gamma_{\\text{th}}/\\bar{\\gamma}}$. Với bộ chọn nhánh tốt nhất SC ($\\gamma_{\\text{SC}} = \\max(\\gamma_1, \\gamma_2, \\gamma_3)$), giá trị lớn nhất nhỏ hơn $\\gamma_{\\text{th}}$ khi và chỉ khi <b>cả 3 nhánh độc lập cùng nhỏ hơn $\\gamma_{\\text{th}}$</b>, tức $P_{\\text{out,SC}} = [F(\\gamma_{\\text{th}})]^L$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$L = 1$: $P_{\\text{out},1} = 1 - \\exp\\!\\left(-\\dfrac{\\gamma_{\\text{th}}}{\\bar{\\gamma}}\\right)$.</li>
        <li>SC ($L$ nhánh độc lập i.i.d.): $P_{\\text{out,SC}} = \\left[1 - \\exp\\!\\left(-\\dfrac{\\gamma_{\\text{th}}}{\\bar{\\gamma}}\\right)\\right]^L$; $\\bar{\\gamma}_{\\text{SC}} = \\bar{\\gamma}\\sum_{i=1}^L \\dfrac{1}{i}$.</li>
        <li>MRC ($L$ nhánh): $\\gamma_{\\text{MRC}} = \\sum_{i=1}^L \\gamma_i \\implies \\bar{\\gamma}_{\\text{MRC}} = L\\,\\bar{\\gamma}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $1$ anten có $P_{\\text{out},1} \\approx \\mathbf{18.13\\%}$ (cứ 5.5 giây mất sóng 1 giây!); với SC $3$ anten giảm vọt xuống $P_{\\text{out,SC}} \\approx \\mathbf{0.596\\%}$ (giảm hơn $30$ lần!); (b) $\\bar{\\gamma}_{\\text{SC}} = 18.33 \\leftrightarrow \\mathbf{12.63\\text{ dB}}$, trong khi $\\bar{\\gamma}_{\\text{MRC}} = 30 \\leftrightarrow \\mathbf{14.77\\text{ dB}}$ (MRC lợi hơn SC $2.14\\text{ dB}$).</p>
    `,
    solutionHtml: `
      <p><b>a) Xác suất sập kênh (Outage Probability) cho $\\bar{\\gamma} = 10$ và $\\gamma_{\\text{th}} = 10^{3/10} \\approx 2.0$:</b></p>
      <ul>
        <li><b>Khi không phân tập ($L = 1$):</b>
          $$P_{\\text{out},1} = P(\\gamma_1 < 2) = 1 - e^{-2/10} = 1 - e^{-0.2} \\approx 1 - 0.81873 = \\mathbf{0.18127\\; (18.13\\%)}$$</li>
        <li><b>Khi dùng Selection Combining $L = 3$ nhánh độc lập:</b> $\\gamma_{\\text{SC}} = \\max(\\gamma_1, \\gamma_2, \\gamma_3) < \\gamma_{\\text{th}}$ chỉ xảy ra khi đồng thời $\\gamma_1 < \\gamma_{\\text{th}}$, $\\gamma_2 < \\gamma_{\\text{th}}$ và $\\gamma_3 < \\gamma_{\\text{th}}$:
          $$P_{\\text{out,SC}} = (P_{\\text{out},1})^3 = (0.18127)^3 \\approx \\mathbf{0.00596\\; (0.596\\%)}$$
          <i>(Nếu dùng MRC $L=3$, tổng $\\gamma_1+\\gamma_2+\\gamma_3$ theo phân bố Erlang bậc 3 cho $P_{\\text{out,MRC}} = 1 - e^{-0.2}(1 + 0.2 + 0.2^2/2) \\approx \\mathbf{0.00115\\; (0.115\\%)}$ — còn thấp hơn SC gấp 5 lần nữa!).</i></li>
      </ul>
      <p><b>b) So sánh SNR trung bình đầu ra của SC và MRC ($L = 3$):</b></p>
      <ul>
        <li><b>Với SC:</b> $\\bar{\\gamma}_{\\text{SC}} = \\bar{\\gamma}\\left(1 + \\dfrac{1}{2} + \\dfrac{1}{3}\\right) = 10 \\times \\dfrac{11}{6} \\approx \\mathbf{18.33} \\xrightarrow{10\\log_{10}} \\mathbf{12.63\\text{ dB}}$ (tăng $+2.63\\text{ dB}$ so với 1 nhánh).</li>
        <li><b>Với MRC:</b> $\\bar{\\gamma}_{\\text{MRC}} = L \\cdot \\bar{\\gamma} = 3 \\times 10 = \\mathbf{30.0} \\xrightarrow{10\\log_{10}} \\mathbf{14.77\\text{ dB}}$ (tăng $+4.77\\text{ dB}$ so với 1 nhánh, vượt trội hơn SC $2.14\\text{ dB}$ vì tận dụng năng lượng của cả 3 anten cùng lúc).</li>
      </ul>
    `,
  },
  {
    id: 'TL-25',
    num: 25,
    slideId: '5',
    topicId: '5-1',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Slide 5 & Giáo trình Proakis Ch. 14 (§14.5 – §14.6)',
    title: 'Chứng minh Giải mã Tuyến tính Tách rời của Mã Không-Thời gian Alamouti 2×1 & Máy thu RAKE',
    statementHtml: `
      <p><b>a)</b> Xét hệ thống MISO gồm $2$ anten phát và $1$ anten thu dùng <b>mã không-thời gian Alamouti</b> trên kênh Fading phẳng chậm có hệ số phức $(h_1, h_2)$ không đổi qua hai khe thời gian liên tiếp. Ở khe 1, hai anten phát $(s_1, s_2)$; ở khe 2, hai anten phát $(-s_2^*, s_1^*)$. Từ phương trình hai mẫu thu $(r_1, r_2)$, hãy chứng minh máy thu chỉ cần tổ hợp tuyến tính đơn giản là tách rời hoàn toàn được $s_1$ và $s_2$ với bậc phân tập $L = 2$!</p>
      <p><b>b)</b> Giải thích nguyên lý của <b>máy thu RAKE</b> trong hệ thống CDMA băng rộng: điều kiện độ rộng băng thông để tách được hai tia đa đường lệch nhau $\\Delta \\tau$ là gì và RAKE biến đa đường từ kẻ thù thành đồng minh như thế nào?</p>
    `,
    hintIdeaHtml: `
      <p>Ở câu (a), viết $r_1 = h_1 s_1 + h_2 s_2 + w_1$ và lấy <b>liên hợp phức</b> mẫu thứ hai $r_2^* = -h_1^* s_2 + h_2^* s_1 + w_2^*$! Ghép thành hệ ma trận $2\\times 2$ $\\mathbf{y} = \\mathbf{H}_{\\text{eff}}\\mathbf{s} + \\mathbf{w}$, bạn sẽ thấy hai cột của $\\mathbf{H}_{\\text{eff}}$ trực giao tuyệt đối $\\mathbf{H}_{\\text{eff}}^H \\mathbf{H}_{\\text{eff}} = (|h_1|^2 + |h_2|^2)I_2$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$\\begin{bmatrix} r_1 \\\\ r_2^* \\end{bmatrix} = \\underbrace{\\begin{bmatrix} h_1 & h_2 \\\\ h_2^* & -h_1^* \\end{bmatrix}}_{\\mathbf{H}_{\\text{eff}}} \\begin{bmatrix} s_1 \\\\ s_2 \\end{bmatrix} + \\begin{bmatrix} w_1 \\\\ w_2^* \\end{bmatrix}$.</li>
        <li>Nhân trái với $\\mathbf{H}_{\\text{eff}}^H$: $\\tilde{s}_1 = h_1^* r_1 + h_2 r_2^*, \\quad \\tilde{s}_2 = h_2^* r_1 - h_1 r_2^*$.</li>
        <li>Độ phân giải thời gian của máy thu RAKE tốc độ chip $R_c$: $\\Delta \\tau \\ge T_c = \\dfrac{1}{R_c} \\approx \\dfrac{1}{W}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Chốt kết quả:</b> (a) $\\tilde{s}_1 = (|h_1|^2 + |h_2|^2)s_1 + \\tilde{w}_1$ và $\\tilde{s}_2 = (|h_1|^2 + |h_2|^2)s_2 + \\tilde{w}_2$ (không hề dính nhiễu chéo giữa $s_1$ và $s_2$, đạt tổng năng lượng kênh $|h_1|^2+|h_2|^2$ tương đương phân tập bậc $2$!). (b) RAKE cần băng rộng $W \\ge 1/\\Delta\\tau$ để tự tương quan mã PN tách rời từng tia trễ trên các "ngón tay" (fingers), sau đó đồng bộ trễ và cộng gộp bằng MRC.</p>
    `,
    solutionHtml: `
      <p><b>a) Chứng minh giải mã tuyến tính tách rời của Alamouti $2 \\times 1$:</b></p>
      <ul>
        <li>Tín hiệu nhận được tại anten thu trong hai khe thời gian liên tiếp là:
          $$r_1 = h_1 s_1 + h_2 s_2 + w_1$$
          $$r_2 = -h_1 s_2^* + h_2 s_1^* + w_2$$
          với $w_1, w_2 \\sim \\mathcal{CN}(0, N_0)$ độc lập.</li>
        <li>Lấy liên hợp phức phương trình thứ hai: $r_2^* = h_2^* s_1 - h_1^* s_2 + w_2^*$, rồi viết dạng ma trận:
          $$\\mathbf{y} = \\begin{bmatrix} r_1 \\\\ r_2^* \\end{bmatrix} = \\underbrace{\\begin{bmatrix} h_1 & h_2 \\\\ h_2^* & -h_1^* \\end{bmatrix}}_{\\mathbf{H}_{\\text{eff}}} \\begin{bmatrix} s_1 \\\\ s_2 \\end{bmatrix} + \\begin{bmatrix} w_1 \\\\ w_2^* \\end{bmatrix}$$</li>
        <li>Kiểm tra tích chuyển vị liên hợp $\\mathbf{H}_{\\text{eff}}^H \\mathbf{H}_{\\text{eff}}$: phần tử đường chéo chính bằng $|h_1|^2 + |h_2|^2$, còn phần tử ngoài đường chéo là $h_1^* h_2 - h_2 h_1^* = 0$! Nhân $\\mathbf{H}_{\\text{eff}}^H$ vào $\\mathbf{y}$:
          $$\\begin{bmatrix} \\tilde{s}_1 \\\\ \\tilde{s}_2 \\end{bmatrix} = \\mathbf{H}_{\\text{eff}}^H \\mathbf{y} = \\begin{bmatrix} h_1^* r_1 + h_2 r_2^* \\\\ h_2^* r_1 - h_1 r_2^* \\end{bmatrix} = \\left(|h_1|^2 + |h_2|^2\\right)\\begin{bmatrix} s_1 \\\\ s_2 \\end{bmatrix} + \\begin{bmatrix} \\tilde{w}_1 \\\\ \\tilde{w}_2 \\end{bmatrix}$$
          Phương sai nhiễu $\\mathbb{E}[|\\tilde{w}_i|^2] = (|h_1|^2 + |h_2|^2)N_0$. Do hai phương trình đã tách rời hoàn toàn $s_1$ và $s_2$, máy thu quyết định ML riêng rẽ từng ký hiệu với $\\text{SNR} = \\frac{(|h_1|^2 + |h_2|^2)E_s}{N_0}$ (nếu mỗi anten phát công suất $E_s/2$ thì $\\text{SNR} = \\frac{|h_1|^2+|h_2|^2}{2}\\frac{E_s}{N_0}$), đạt trọn vẹn <b>bậc phân tập không gian $L = 2$</b> mà máy phát không cần biết trước kênh $(h_1, h_2)$!</li>
      </ul>
      <p><b>b) Nguyên lý máy thu RAKE trong CDMA:</b></p>
      <ul>
        <li>Khi tín hiệu trải phổ có tốc độ chip $R_c = 1/T_c$ rất lớn ($W \\gg B_c$), hàm tự tương quan của mã PN chỉ nhọn trong khoảng $\\pm T_c$ và gần bằng $0$ ở mọi độ lệch $|\\Delta\\tau| \\ge T_c$.</li>
        <li>Do đó mọi tia phản xạ đa đường cách nhau $\\Delta\\tau \\ge T_c \\approx 1/W$ đều được tách bạch như những nhánh kênh độc lập. Máy thu RAKE bố trí $M$ nhánh tương quan song song ("fingers"), mỗi ngón khóa trễ vào một tia mạnh nhất $\\tau_l$, ước lượng biên độ phức $h_l$, bù trễ cho thẳng hàng thời gian rồi cộng gộp theo luật <b>MRC</b> ($\\gamma_{\\text{RAKE}} = \\sum_{l=1}^M \\gamma_l$) — biến đa đường gây ISI thành <b>phân tập đa đường</b> chống Fading!</li>
      </ul>
    `,
  },
  {
    id: 'TL-26',
    num: 26,
    slideId: '5',
    topicId: '5-2',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 5 (tr. 15–38) & Ngân hàng Bài tập Cuối kỳ UET',
    title: 'Thiết kế Hệ thống Đa sóng mang CP-OFDM (Khoảng cách Δf, Tiền tố lặp CP & Tốc độ Bit Thực)',
    statementHtml: `
      <p>Cần thiết kế một hệ thống truyền dẫn <b>CP-OFDM</b> hoạt động trong băng thông tổng $B = 20\\text{ MHz}$ qua kênh vô tuyến đa đường ngoài trời có độ trải trễ tối đa $\\tau_{\\max} = 2.0\\text{ }\\mu\\text{s}$ và độ dịch Doppler cực đại $f_d = 150\\text{ Hz}$.</p>
      <p><b>a)</b> Để vừa khử hoàn toàn ISI/ICI vừa đảm bảo phần hao phí thời gian do Tiền tố lặp (Cyclic Prefix) không vượt quá $10\\%$ tổng thời lượng ký hiệu OFDM ($T_{\\text{CP}} \\le 0.1\\,T_{\\text{total}}$), hãy xác định độ dài tối thiểu $T_{\\text{CP}}$, thời lượng hữu ích $T_{\\text{sym}}$ tối thiểu, khoảng cách sóng mang con $\\Delta f$ tối đa và chọn kích thước FFT $N$ nhỏ nhất có dạng lũy thừa của $2$ ($N = 2^m$).</p>
      <p><b>b)</b> Với kích thước $N$ vừa chọn ở câu (a) trên băng thông $B = 20\\text{ MHz}$ và giữ $T_{\\text{CP}} = 2.5\\text{ }\\mu\\text{s}$, giả sử hệ thống dành $12\\%$ số sóng mang làm dải bảo vệ biên &amp; Pilot, các sóng mang dữ liệu còn lại điều chế $64$-QAM kết hợp mã hóa kênh tốc độ $R_c = 3/4$. Hãy tính tốc độ dữ liệu thuần $R_b$ (theo $\\text{Mbps}$) và kiểm tra xem các sóng mang con có chịu Fading phẳng và chậm hay không!</p>
    `,
    hintIdeaHtml: `
      <p>Từ điều kiện khử ISI chọn $T_{\\text{CP}} \\ge \\tau_{\\max} = 2.0\\text{ }\\mu\\text{s}$. Kết hợp $T_{\\text{CP}} / (T_{\\text{sym}} + T_{\\text{CP}}) \\le 0.1 \\implies T_{\\text{sym}} \\ge 9\\,T_{\\text{CP}} = 18\\text{ }\\mu\\text{s}$. Suy ra $\\Delta f = 1/T_{\\text{sym}} \\le 55.56\\text{ kHz}$ và số sóng mang $N = B / \\Delta f \\ge 20\\text{ MHz} / 55.56\\text{ kHz} = 360 \\implies$ lũy thừa của 2 nhỏ nhất là $N = 512$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$T_{\\text{CP}} \\ge \\tau_{\\max}$; $\\dfrac{T_{\\text{CP}}}{T_{\\text{sym}} + T_{\\text{CP}}} \\le 0.10 \\iff T_{\\text{sym}} \\ge 9\\,T_{\\text{CP}}$.</li>
        <li>$\\Delta f = \\dfrac{1}{T_{\\text{sym}}} = \\dfrac{B}{N} \\implies N = B \\cdot T_{\\text{sym}}$.</li>
        <li>$N_{\\text{data}} = \\lfloor 0.88\\,N \\rfloor$, $R_b = \\dfrac{N_{\\text{data}} \\cdot \\log_2(64) \\cdot R_c}{T_{\\text{sym}} + T_{\\text{CP}}}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $T_{\\text{CP,\\min}} = \\mathbf{2.0\\text{ }\\mu\\text{s}}$, $T_{\\text{sym}} \\ge 18\\text{ }\\mu\\text{s}$, chọn kích thước FFT $N = \\mathbf{512}$ (cho $\\Delta f = \\mathbf{39.0625\\text{ kHz}}$ và $T_{\\text{sym}} = \\mathbf{25.6\\text{ }\\mu\\text{s}}$); (b) Với $N_{\\text{data}} = 450$ (hoặc $451$), $T_{\\text{total}} = 28.1\\text{ }\\mu\\text{s}$, tốc độ dữ liệu thuần đạt $R_b \\approx \\mathbf{72.06\\text{ Mbps}}$, và mỗi sóng mang con hoàn toàn thỏa Fading phẳng + chậm!</p>
    `,
    solutionHtml: `
      <p><b>a) Thiết kế $T_{\\text{CP}}$, $T_{\\text{sym}}$, $\\Delta f$ và chọn kích thước FFT $N = 2^m$:</b></p>
      <ul>
        <li>Điều kiện chống ISI và ICI giữa các ký hiệu OFDM: $T_{\\text{CP}} \\ge \\tau_{\\max} = \\mathbf{2.0\\text{ }\\mu\\text{s}}$ (lấy mốc tối thiểu $T_{\\text{CP}} = 2.0\\text{ }\\mu\\text{s}$).</li>
        <li>Điều kiện hao phí CP không quá $10\\%$:
          $$\\frac{T_{\\text{CP}}}{T_{\\text{sym}} + T_{\\text{CP}}} \\le 0.10 \\implies T_{\\text{sym}} \\ge 9\\,T_{\\text{CP}} = 9 \\times 2.0 = \\mathbf{18.0\\text{ }\\mu\\text{s}}$$</li>
        <li>Khoảng cách sóng mang con tối đa: $\\Delta f = \\dfrac{1}{T_{\\text{sym}}} \\le \\dfrac{1}{18 \\times 10^{-6}} \\approx \\mathbf{55.56\\text{ kHz}}$.</li>
        <li>Số lượng sóng mang tối thiểu trên băng thông $B = 20\\text{ MHz}$:
          $$N = \\frac{B}{\\Delta f} = B \\cdot T_{\\text{sym}} \\ge 20 \\times 10^6 \\times 18 \\times 10^{-6} = 360$$
          Chọn lũy thừa của 2 nhỏ nhất thỏa $2^m \\ge 360$ là <b>$N = 2^9 = 512$</b>! Khi đó các tham số chính xác là:
          $$\\Delta f = \\frac{20\\text{ MHz}}{512} = \\mathbf{39.0625\\text{ kHz}}, \\qquad T_{\\text{sym}} = \\frac{1}{\\Delta f} = \\mathbf{25.6\\text{ }\\mu\\text{s}}$$</li>
      </ul>
      <p><b>b) Tính tốc độ bit thuần $R_b$ và kiểm chứng điều kiện Fading trên từng sóng mang con:</b></p>
      <ul>
        <li>Với $T_{\\text{CP}} = 2.5\\text{ }\\mu\\text{s} > \\tau_{\\max}$, tổng chu kỳ 1 ký hiệu OFDM là $T_{\\text{total}} = 25.6 + 2.5 = \\mathbf{28.1\\text{ }\\mu\\text{s}}$ (hao phí CP $= 2.5/28.1 \\approx 8.9\\% < 10\\%$).</li>
        <li>Số sóng mang dữ liệu hữu ích (trừ $12\\%$ guard + pilot): $N_{\\text{data}} = \\lfloor 0.88 \\times 512 \\rfloor = \\lfloor 450.56 \\rfloor = \\mathbf{450}$ sóng mang.</li>
        <li>Mỗi sóng mang dùng $64$-QAM ($\\log_2 64 = 6\\text{ bit}$) và mã kênh $R_c = 3/4$, nên mỗi ký hiệu OFDM chuyên chở:
          $$N_{\\text{info\\_bits}} = 450 \\times 6 \\times \\frac{3}{4} = 2025\\text{ bit thông tin}$$
          Tốc độ dữ liệu thuần:
          $$R_b = \\frac{2025}{28.1 \\times 10^{-6}} \\approx 72.064 \\times 10^6\\text{ bit/s} = \\mathbf{72.06\\text{ Mbps}}$$</li>
        <li><b>Kiểm chứng Fading trên từng sóng mang con:</b>
          <ul>
            <li>$\\Delta f = 39.06\\text{ kHz} \\ll B_c \\approx \\frac{1}{5\\tau_{\\max}} = 100\\text{ kHz}$ (và $T_{\\text{sym}} = 25.6\\text{ }\\mu\\text{s} \\gg \\tau_{\\max} = 2\\text{ }\\mu\\text{s}$) $\\implies$ mỗi sóng mang con chịu <b>Fading phẳng</b>!</li>
            <li>$T_{\\text{total}} = 28.1\\text{ }\\mu\\text{s} \\ll T_c \\approx \\frac{0.423}{150} = 2820\\text{ }\\mu\\text{s}$ ($\\Delta f = 39\\text{ kHz} \\gg f_d = 150\\text{ Hz}$) $\\implies$ chịu <b>Fading chậm</b> (ICI do Doppler không đáng kể)!</li>
          </ul>
        </li>
      </ul>
    `,
  },
  {
    id: 'TL-27',
    num: 27,
    slideId: '5',
    topicId: '5-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 5 (tr. 29–46) & Ngân hàng Tự luận Lý thuyết Cuối kỳ UET',
    title: 'Chứng minh Toán học Vai trò Tiền tố lặp (Cyclic Prefix), Bộ Cân bằng 1-Tap & Hai Nhược điểm của OFDM',
    statementHtml: `
      <p><b>a)</b> Tại sao trong hệ thống OFDM, nếu chỉ chèn một khoảng trống im lặng bằng không (Zero Guard Interval) độ dài $T_G \\ge \\tau_{\\max}$ giữa các ký hiệu thì dù tránh được nhiễu giữa hai ký hiệu OFDM (ISI/IBI) nhưng vẫn bị nhiễu xuyên sóng mang con (ICI)? Hãy chứng minh toán học cách <b>Tiền tố lặp (Cyclic Prefix — CP)</b> biến phép tích chập tuyến tính của kênh đa đường thành <b>tích chập vòng</b> và dẫn tới bộ cân bằng 1-tap $\\hat{X}[k] = Y[k]/H[k]$.</p>
      <p><b>b)</b> Phân tích ngắn gọn <b>hai nhược điểm kỹ thuật lớn nhất</b> của hệ thống OFDM và giải pháp khắc phục thực tế.</p>
    `,
    hintIdeaHtml: `
      <p>Ở câu (a), giải thích trực giác: nếu đầu ký hiệu là khoảng trắng $0$, tia trễ đa đường của chính ký hiệu hiện tại bị thiếu mất đoạn sóng sin ở đầu cửa sổ FFT $\\implies$ số chu kỳ sin không còn nguyên trên $[0, T_{\\text{sym}}]$, làm tích phân trực giao giữa hai sóng mang con khác $0$ (sinh ICI)! Sau đó viết công thức rời rạc $y[n] = \\sum_{l=0}^{L-1} h[l]x[n-l]$ với $x[-m] = x[N-m]$ để chứng minh $y[n] = (h \\circledast_N x)[n] \\xrightarrow{\\text{FFT}} Y[k] = H[k]X[k]$.</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Chèn CP độ dài $N_{\\text{CP}} \\ge L - 1$: $x[-m] = x[N - m]$ với $1 \\le m \\le N_{\\text{CP}}$.</li>
        <li>Trên cửa sổ thu sau cắt CP ($0 \\le n \\le N-1$): $y[n] = \\sum_{l=0}^{L-1} h[l]\\,x[(n - l) \\bmod N] + w[n]$.</li>
        <li>Định lý DFT tích chập vòng: $\\text{DFT}_N\\{h \\circledast_N x\\}[k] = H[k]\\cdot X[k]$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Chốt ý:</b> (a) Khoảng trắng Zero Guard làm tia trễ có bước nhảy biên độ bên trong cửa sổ FFT gây phá vỡ trực giao (sinh ICI); còn CP điền đầy phần đầu bằng đuôi lặp tuần hoàn $x[N-m]$, biến tích chập tuyến tính thành tích chập vòng chu kỳ $N$ để qua FFT chéo hóa thành $Y[k] = H[k]X[k] + W[k]$ (cân bằng 1-tap). (b) Hai nhược điểm lớn nhất: <b>PAPR rất cao</b> (khắc phục bằng SC-FDMA/DFT-s-OFDM, clipping, tone reservation) và <b>cực nhạy với lệch tần số CFO / pha nhiễu</b> (khắc phục bằng ước lượng CFO từ tự tương quan CP và Pilot).</p>
    `,
    solutionHtml: `
      <p><b>a) Tại sao Zero Guard vẫn gây ICI &amp; Chứng minh Tích chập Vòng của CP:</b></p>
      <ul>
        <li><b>Tại sao khoảng lặng bằng 0 (Zero Guard) gây ICI:</b> Trên kênh đa đường, tín hiệu thu trong cửa sổ tích phân FFT $[0, T_{\\text{sym}}]$ là tổng của tia chính và các tia trễ $\\tau_l$. Nếu trước $t=0$ là khoảng lặng bằng $0$, tia trễ một đoạn $\\tau_l$ sẽ bằng $0$ trên $[0, \\tau_l)$ và chỉ có sóng sin trên $[\\tau_l, T_{\\text{sym}}]$. Đường gãy khúc đột ngột này phá vỡ tính tuần hoàn nguyên chu kỳ của hàm mũ phức, làm $\\int_{\\tau_l}^{T_{\\text{sym}}} e^{j2\\pi k\\Delta f(t-\\tau_l)}e^{-j2\\pi m\\Delta f t}dt \\ne 0$ với $k \\ne m$ $\\implies$ <b>năng lượng các sóng mang con rò rỉ sang nhau (ICI)</b>!</li>
        <li><b>Chứng minh Tiền tố lặp (CP) tạo tích chập vòng &amp; cân bằng 1-tap:</b>
          Gọi khối $N$ mẫu sau IFFT là $x[0], \\dots, x[N-1]$ và kênh rời rạc có $L$ vòi $h[0], \\dots, h[L-1]$. Chèn tiền tố lặp dài $N_{\\text{CP}} \\ge L - 1$ bằng quy tắc $x[-m] = x[N - m]$ ($m = 1, \\dots, N_{\\text{CP}}$).
          <ul>
            <li><i>Loại bỏ ISI khối trước:</i> Đuôi kéo dài $L-1$ mẫu của khối OFDM trước chỉ rơi vào vùng $-N_{\\text{CP}} \\le n \\le -1$ và bị máy thu <b>cắt bỏ hoàn toàn</b>.</li>
            <li><i>Tích chập vòng trên $n \\in \\{0, 1, \\dots, N-1\\}$:</i> Mẫu thu là:
              $$y[n] = \\sum_{l=0}^{L-1} h[l]\\,x[n - l] + w[n]$$
              Với mọi chỉ số âm $- (L-1) \\le n - l < 0$, do tính chất của CP vừa chèn ta có $x[n - l] = x[N + n - l] = x[(n - l)\\bmod N]$. Do đó:
              $$y[n] = \\sum_{l=0}^{L-1} h[l]\\,x\\big[(n - l)\\bmod N\\big] + w[n] = \\big(h \\circledast_N x\\big)[n] + w[n]$$</li>
            <li><i>Đưa qua khối $\\text{FFT}_N$:</i> Áp dụng định lý DFT của tích chập vòng (đệm thêm $N-L$ số 0 vào $h[n]$ để lấy $\\text{DFT}_N\\{h\\} = H[k]$):
              $$Y[k] = H[k] \\cdot X[k] + W[k], \\quad k = 0, 1, \\dots, N-1$$
              Không còn bất kỳ xuyên nhiễu nào giữa $k$ và $m \\ne k$! Máy thu chỉ cần <b>1 phép chia phức duy nhất trên mỗi sóng mang con</b> (Cân bằng 1-tap: $\\hat{X}_{\\text{ZF}}[k] = Y[k]/H[k]$ hoặc MMSE $\\hat{X}[k] = \\frac{H^*[k]}{|H[k]|^2 + 1/\\text{SNR}}Y[k]$).</li>
          </ul>
        </li>
      </ul>
      <p><b>b) Hai nhược điểm lớn nhất của OFDM và hướng khắc phục:</b></p>
      <ol>
        <li><b>Tỉ số Công suất Đỉnh trên Trung bình (PAPR) rất lớn:</b> Khi $N$ sóng mang con ngẫu nhiên đồng pha, công suất đỉnh vọt gấp $N$ lần trung bình, đẩy khuếch đại công suất (PA) vào vùng bão hòa phi tuyến gây méo và bức xạ ngoài băng. <i>Khắc phục:</i> Dùng tiền mã hóa DFT tạo sóng mang đơn <b>SC-FDMA</b> cho đường lên di động, cắt đỉnh có lọc (Clipping &amp; Filtering), hoặc giảm công suất lùi (PA Back-off) kèm tiền méo số DPD.</li>
        <li><b>Độ nhạy cao với Sai lệch tần số sóng mang (CFO) và Pha nhiễu:</b> Lệch tần số do dao động thạch anh hoặc hiệu ứng Doppler dịch phổ làm các sóng mang con lệch khỏi điểm cắt không $\\text{sinc}$, gây ICI. <i>Khắc phục:</i> Tận dụng tính lặp giống nhau giữa đoạn đầu CP và đoạn cuối ký hiệu để ước lượng &amp; bù CFO chính xác trước khi đưa vào FFT, kết hợp sóng mang dẫn đường (Pilot tones) bám pha liên tục.</li>
      </ol>
    `,
  },
  {
    id: 'TL-28',
    num: 28,
    slideId: '6',
    topicId: '6-1',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Slide 6 (tr. 11, 16) & Tổ hợp 10 Dạng Bài Cuối kỳ UET',
    title: 'Tính toán Dung lượng Kênh & Số Thuê bao Đồng thời trong Hệ thống FDMA và FDMA/TDMA (GSM)',
    statementHtml: `
      <p>Một nhà mạng di động được cấp phát băng tần đường lên rộng $B_{\\text{total}} = 15\\text{ MHz}$ (và một băng tần đối xứng $15\\text{ MHz}$ cho đường xuống theo chế độ FDD). Để tránh can nhiễu với nhà mạng kế bên, hệ thống chừa dải tần bảo vệ biên $B_{\\text{guard,edge}} = 10\\text{ kHz}$ ở mỗi đầu của băng $15\\text{ MHz}$.</p>
      <p><b>a)</b> Nếu triển khai theo chuẩn <b>FDMA thuần túy</b> với bề rộng mỗi kênh thoại $B_c = 25\\text{ kHz}$, hệ thống tạo được tối đa bao nhiêu kênh tần số? Nếu quy hoạch mạng tổ ong với hệ số tái sử dụng tần số cụm $N_{\\text{cluster}} = 7$ ô (mỗi trạm gốc dùng 1 kênh cho báo hiệu điều khiển), mỗi ô phục vụ được tối đa bao nhiêu cuộc gọi đồng thời?</p>
      <p><b>b)</b> Nếu nâng cấp băng tần $15\\text{ MHz}$ trên sang kiến trúc lai <b>FDMA/TDMA kiểu GSM</b> với bề rộng mỗi sóng mang $B_c' = 200\\text{ kHz}$ (vẫn giữ hai biên bảo vệ $10\\text{ kHz}$ mỗi đầu) và mỗi khung TDMA chia thành $8$ khe thời gian (full-rate), tổng dung lượng thuê bao đồng thời toàn băng và dung lượng mỗi ô (với $N_{\\text{cluster}} = 4$, trừ 2 khe điều khiển mỗi ô) tăng lên như thế nào?</p>
    `,
    hintIdeaHtml: `
      <p>Chú ý chữ "mỗi đầu của băng" $\\implies$ tổng dải bảo vệ hai biên là $2 \\times 10\\text{ kHz} = 20\\text{ kHz}$! Đổi $15\\text{ MHz} = 15\\,000\\text{ kHz}$, lấy phần nguyên dưới $\\lfloor (15\\,000 - 20) / B_c \\rfloor$ cho số sóng mang, rồi chia đều cho $N_{\\text{cluster}}$ ô trong một cụm tái sử dụng tần số.</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Số sóng mang RF: $N_{\\text{RF}} = \\left\\lfloor \\dfrac{B_{\\text{total}} - 2B_{\\text{guard,edge}}}{B_c} \\right\\rfloor$.</li>
        <li>Số kênh mỗi ô trong cụm tái sử dụng $N_{\\text{cluster}}$: $N_{\\text{cell}} = \\left\\lfloor \\dfrac{N_{\\text{RF}} \\times K_{\\text{slots}}}{N_{\\text{cluster}}} \\right\\rfloor - N_{\\text{ctrl}}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) FDMA có $N_{\\text{RF}} = \\mathbf{599\\text{ kênh}}$, với $N_{\\text{cluster}} = 7$ và trừ 1 kênh điều khiển mỗi ô còn <b>$84\\text{ cuộc gọi/ô}$</b>; (b) FDMA/TDMA có $N_{\\text{RF}}' = \\mathbf{74\\text{ sóng mang}} \\implies \\mathbf{592\\text{ khe người dùng}}$ toàn băng; nhờ TDMA chịu nhiễu tốt hơn giảm cụm tái sử dụng xuống $N_{\\text{cluster}} = 4$, mỗi ô phục vụ tới <b>$146\\text{ cuộc gọi/ô}$</b> (tăng $73.8\\%$ dung lượng mỗi trạm!).</p>
    `,
    solutionHtml: `
      <p><b>a) Hệ thống FDMA thuần ($B_c = 25\\text{ kHz},\\; N_{\\text{cluster}} = 7$):</b></p>
      <ul>
        <li>Băng thông hữu ích sau khi trừ hai biên bảo vệ ($2 \\times 10 = 20\\text{ kHz}$): $15\\,000 - 20 = 14\\,980\\text{ kHz}$.</li>
        <li>Tổng số kênh tần số FDMA:
          $$N_{\\text{RF}} = \\left\\lfloor \\frac{14\\,980}{25} \\right\\rfloor = \\lfloor 599.2 \\rfloor = \\mathbf{599\\text{ kênh}}$$</li>
        <li>Chia cho cụm tái sử dụng $N_{\\text{cluster}} = 7$ ô: mỗi ô nhận $\\lfloor 599 / 7 \\rfloor = 85$ kênh. Trừ đi $1$ kênh điều khiển báo hiệu, mỗi trạm gốc phục vụ tối đa <b>$84$ cuộc gọi đồng thời</b>.</li>
      </ul>
      <p><b>b) Hệ thống lai FDMA/TDMA kiểu GSM ($B_c' = 200\\text{ kHz},\\; 8\\text{ khe/khung},\\; N_{\\text{cluster}} = 4$):</b></p>
      <ul>
        <li>Số sóng mang $200\\text{ kHz}$:
          $$N_{\\text{RF}}' = \\left\\lfloor \\frac{14\\,980}{200} \\right\\rfloor = \\lfloor 74.9 \\rfloor = \\mathbf{74\\text{ sóng mang}}$$</li>
        <li>Mỗi sóng mang ghép $8$ khe TDMA $\\implies$ tổng số kênh vật lý toàn băng là $74 \\times 8 = \\mathbf{592\\text{ kênh khe thời gian}}$.</li>
        <li>Nhờ mã hóa kênh + nhảy tần chậm trong GSM giúp chịu tỉ số $C/I$ thấp hơn ($9\\text{ dB}$ so với $18\\text{ dB}$ của FM 1G), kích thước cụm tái sử dụng giảm từ $7$ xuống $N_{\\text{cluster}} = 4$: mỗi ô được cấp $\\lfloor 592 / 4 \\rfloor = 148$ khe. Trừ $2$ khe điều khiển (BCCH/SDCCH), mỗi ô phục vụ được <b>$146$ cuộc gọi đồng thời</b> — tăng dung lượng thực tế mỗi trạm lên <b>$1.74$ lần</b> (và nếu dùng codec Half-Rate $16$ khe/sóng mang thì gấp $3.5$ lần)!</li>
      </ul>
    `,
  },
  {
    id: 'TL-29',
    num: 29,
    slideId: '6',
    topicId: '6-2',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 6 (tr. 17–40) & Đề Tự luyện Cuối kỳ UET',
    title: 'Dung lượng Đường lên CDMA, Bài toán Near–Far & Lý do 4G LTE Dùng OFDMA (DL) vs. SC-FDMA (UL)',
    statementHtml: `
      <p><b>a)</b> Một trạm gốc CDMA băng rộng (tốc độ chip $R_c = 3.84\\text{ Mcps}$) phục vụ đồng thời $K$ thuê bao thoại tốc độ $R_b = 12.2\\text{ kb/s}$ trên cùng một băng tần đường lên. Giả thiết điều khiển công suất hoàn hảo sao cho mọi thuê bao chạm tới trạm gốc với cùng công suất thu $P$, bỏ qua tạp âm nhiệt so với nhiễu đa truy nhập (MAI) và coi $(K - 1)$ thuê bao còn lại như nhiễu Gauss độc lập. Nếu bộ giải mã yêu cầu tỉ số $(E_b / I_0)_{\\text{req}} = 5\\text{ dB}$, hãy tính độ lợi xử lý $G_p$ và số người dùng đồng thời tối đa $K_{\\max}$ (và tính lại $K_{\\max}'$ khi kích hoạt ngắt phát lúc ngừng nói với hệ số tích cực thoại $\\nu = 0.4$).</p>
      <p><b>b)</b> Giải thích hiện tượng <b>Gần – Xa (Near–Far)</b> nếu không có điều khiển công suất ở câu (a), và giải thích vì sao sang thế hệ <b>4G LTE</b> người ta thay CDMA bằng <b>OFDMA cho đường xuống</b> nhưng lại dùng <b>SC-FDMA cho đường lên</b>.</p>
    `,
    hintIdeaHtml: `
      <p>Ở câu (a), tính $G_p = R_c / R_b = 3.84\\times 10^6 / (12.2\\times 10^3) \\approx 314.75$. Với $K$ thuê bao cùng công suất $P$, có $1$ tín hiệu hữu ích $P$ và $(K-1)$ nguồn nhiễu tổng công suất $(K-1)P$ trải đều trên $R_c$, nên sau giải trải phổ $E_b / I_0 = \\frac{P/R_b}{(K-1)P/R_c} = \\frac{G_p}{K - 1} \\ge 10^{5/10}$! Khi có hệ số tích cực thoại $\\nu = 0.4$, nhiễu trung bình giảm thành $\\nu(K' - 1)P$.</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$G_p = \\dfrac{R_c}{R_b}$; $(E_b/I_0)_{\\text{req,lin}} = 10^{5/10} \\approx 3.1623$.</li>
        <li>Phát liên tục ($\\nu = 1$): $\\dfrac{G_p}{K - 1} \\ge \\gamma_{\\text{req}} \\implies K_{\\max} = \\left\\lfloor 1 + \\dfrac{G_p}{\\gamma_{\\text{req}}} \\right\\rfloor$.</li>
        <li>Có ngắt thoại ($\\nu = 0.4$): $K_{\\max}' = \\left\\lfloor 1 + \\dfrac{G_p}{\\nu \\cdot \\gamma_{\\text{req}}} \\right\\rfloor$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $G_p \\approx \\mathbf{314.75}$ ($\\mathbf{24.98\\text{ dB}}$); phát liên tục đạt $K_{\\max} = \\mathbf{100\\text{ thuê bao}}$; khi bật tích cực thoại $\\nu = 0.4$ tăng vọt lên $K_{\\max}' = \\mathbf{249\\text{ thuê bao}}$! (b) Near–Far do bất đồng bộ đường lên làm mã có tương quan chéo khác 0 khiến user gần nhấn chìm user xa; 4G LTE dùng OFDMA (DL) để triệt tiêu hoàn toàn MAI nội ô &amp; khai thác phân tập đa người dùng, và dùng SC-FDMA (UL — thêm khối DFT trước IFFT) để giảm PAPR tiết kiệm pin và mạch PA trên điện thoại.</p>
    `,
    solutionHtml: `
      <p><b>a) Tính $G_p$ và dung lượng người dùng đường lên CDMA:</b></p>
      <ul>
        <li>Độ lợi xử lý: $G_p = \\dfrac{R_c}{R_b} = \\dfrac{3.84 \\times 10^6}{12.2 \\times 10^3} \\approx \\mathbf{314.75} \\iff 10\\log_{10}(314.75) \\approx \\mathbf{24.98\\text{ dB}}$.</li>
        <li>Mức $(E_b/I_0)_{\\text{req}} = 5\\text{ dB} \\implies \\gamma_{\\text{req}} = 10^{0.5} \\approx 3.1623$.</li>
        <li>Khi phát liên tục ($\\nu = 1$), năng lượng bit của user mong muốn là $E_b = P / R_b$, còn mật độ phổ nhiễu từ $K - 1$ user còn lại là $I_0 \\approx (K - 1)P / R_c$:
          $$\\frac{E_b}{I_0} = \\frac{P / R_b}{(K - 1)P / R_c} = \\frac{G_p}{K - 1} \\ge 3.1623 \\implies K \\le 1 + \\frac{314.75}{3.1623} \\approx 100.53 \\implies K_{\\max} = \\mathbf{100\\text{ thuê bao}}$$</li>
        <li>Khi áp dụng phát không liên tục theo tiếng nói ($\\nu = 0.4$): mật độ nhiễu trung bình giảm còn $I_0' = \\nu(K' - 1)P / R_c$:
          $$K' \\le 1 + \\frac{314.75}{0.4 \\times 3.1623} \\approx 249.83 \\implies K_{\\max}' = \\mathbf{249\\text{ thuê bao}}$$</li>
      </ul>
      <p><b>b) Hiệu ứng Near–Far và bước chuyển dịch sang OFDMA / SC-FDMA ở 4G LTE:</b></p>
      <ul>
        <li><b>Hiệu ứng Near–Far trong CDMA:</b> Ở đường lên, các thuê bao phát không đồng bộ thời gian tới trạm gốc nên tương quan chéo giữa hai mã PN khác 0. Nếu mọi máy phát cùng công suất, suy hao đường truyền $d^{-n}$ làm tín hiệu thuê bao gần trạm mạnh hơn thuê bao rìa ô tới $60\\text{–}80\\text{ dB}$ (lớn hơn nhiều độ lợi $G_p \\approx 25\\text{ dB}$), khiến phần nhiễu rò từ user gần làm mù hoàn toàn máy thu của user xa $\\implies$ bắt buộc phải điều khiển công suất vòng kín tốc độ cao ($1500\\text{ Hz}$).</li>
        <li><b>Lý do 4G LTE dùng OFDMA (Downlink) &amp; SC-FDMA (Uplink):</b>
          <ul>
            <li>Khi tốc độ dữ liệu tăng lên hàng chục–trăm Mbps, tốc độ chip CDMA phải lên tới hàng trăm Mcps (không thực tế), trong khi <b>OFDMA</b> cấp cho các user trong cùng ô các tập sóng mang con trực giao rời nhau nên <b>không có nhiễu MAI nội ô</b>, cân bằng đa đường 1-tap cực nhẹ và khai thác được phân tập chọn lọc tần số đa người dùng.</li>
            <li>Tuy nhiên sóng đa sóng mang OFDMA có <b>PAPR rất cao</b>. Trạm gốc (Downlink) cắm điện lưới dùng PA công suất lớn chịu được PAPR cao; nhưng điện thoại di động (Uplink) chạy pin nhỏ nên LTE chuyển đường lên sang <b>SC-FDMA (DFT-spread-OFDM)</b>: chèn khối tiền xử lý $M$-DFT trước khối $N$-IFFT để khôi phục dạng sóng đơn sóng mang có <b>PAPR thấp</b>, giúp PA trên điện thoại đạt hiệu suất năng lượng cao và vùng phủ đường lên xa hơn!</li>
          </ul>
        </li>
      </ul>
    `,
  },
  {
    id: 'TL-30',
    num: 30,
    slideId: '6',
    topicId: '6-3',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Slide 6 & Giáo trình Diễn giải Toàn tập UET (Mục 5.3 — NOMA)',
    title: 'Thiết kế Hệ thống Power-Domain NOMA 2 Thuê bao với Triệt nhiễu Nối tiếp (SIC) vs. TDMA',
    statementHtml: `
      <p>Một trạm gốc 5G phát đường xuống trên băng thông $B = 1\\text{ MHz}$ với tổng công suất phát $P = 1\\text{ W}$ và mật độ tạp âm trắng tại mọi máy thu là $N_0 = 10^{-9}\\text{ W/Hz}$ (suy ra công suất tạp âm $N = N_0 B = 10^{-3}\\text{ W}$). Có hai thuê bao nằm ở hai cự ly khác nhau:</p>
      <ul>
        <li><b>User 1 (ở xa, rìa ô — kênh yếu):</b> Độ lợi công suất kênh $|h_1|^2 = 10^{-2}$ (nên $\\text{SNR}$ tối đa nếu hưởng trọn công suất là $\\Gamma_1 = \\frac{P|h_1|^2}{N} = 10 \\leftrightarrow 10\\text{ dB}$).</li>
        <li><b>User 2 (ở gần trạm — kênh mạnh):</b> Độ lợi công suất kênh $|h_2|^2 = 10^{-1}$ (nên $\\Gamma_2 = \\frac{P|h_2|^2}{N} = 100 \\leftrightarrow 20\\text{ dB}$).</li>
      </ul>
      <p><b>a)</b> Nếu dùng <b>TDMA (OMA)</b> chia đều mỗi thuê bao một nửa thời gian ($\\tau_1 = \\tau_2 = 0.5$) và phát toàn bộ công suất $P$ ở mỗi khe, hãy tính tốc độ dữ liệu $(R_1^{\\text{OMA}}, R_2^{\\text{OMA}})$ và tổng tốc độ $R_{\\text{sum}}^{\\text{OMA}}$.</p>
      <p><b>b)</b> Nếu dùng <b>Power-Domain NOMA</b> phát đồng thời trên toàn bộ thời gian &amp; băng tần với tỉ lệ phân bổ công suất $\\alpha_1 = 0.8$ cho User 1 và $\\alpha_2 = 0.2$ cho User 2: giải thích thứ tự giải mã SIC tại từng thuê bao, tính tốc độ $(R_1^{\\text{NOMA}}, R_2^{\\text{NOMA}})$ và chứng minh NOMA vượt trội hoàn toàn cả $R_1$ lẫn $R_2$ so với TDMA!</p>
    `,
    hintIdeaHtml: `
      <p>Ghi nhớ quy tắc bất di bất dịch của NOMA: User yếu (User 1) được cấp $\\alpha_1 = 0.8 > \\alpha_2 = 0.2$, giải mã trực tiếp và chịu nhiễu từ $\\alpha_2$ ở mẫu số: $\\text{SINR}_1 = \\frac{\\alpha_1 \\Gamma_1}{\\alpha_2 \\Gamma_1 + 1}$. Còn User mạnh (User 2) giải mã bản tin của User 1 trước (với $\\text{SINR}_{2\\to 1} = \\frac{\\alpha_1 \\Gamma_2}{\\alpha_2 \\Gamma_2 + 1} > \\text{SINR}_1$ nên chắc chắn giải mã sạch không lỗi!), trừ bỏ hoàn toàn tín hiệu User 1 bằng SIC rồi hưởng kênh sạch không nhiễu chéo: $\\text{SNR}_2 = \\alpha_2 \\Gamma_2$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>TDMA chia đôi thời gian: $R_i^{\\text{OMA}} = \\dfrac{1}{2}B\\log_2(1 + \\Gamma_i)$.</li>
        <li>NOMA ($\\alpha_1 + \\alpha_2 = 1,\\; \\alpha_1 > \\alpha_2$):
          $$R_1^{\\text{NOMA}} = B\\log_2\\!\\left(1 + \\frac{\\alpha_1 \\Gamma_1}{\\alpha_2 \\Gamma_1 + 1}\\right), \\qquad R_2^{\\text{NOMA}} = B\\log_2(1 + \\alpha_2 \\Gamma_2)$$</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) TDMA đạt $R_1^{\\text{OMA}} \\approx \\mathbf{1.730\\text{ Mbps}}$, $R_2^{\\text{OMA}} \\approx \\mathbf{3.329\\text{ Mbps}}$, tổng $\\mathbf{5.059\\text{ Mbps}}$; (b) NOMA đạt $R_1^{\\text{NOMA}} \\approx \\mathbf{1.874\\text{ Mbps}}$ ($+8.3\\%$) và $R_2^{\\text{NOMA}} \\approx \\mathbf{4.392\\text{ Mbps}}$ ($+31.9\\%$), đẩy tổng thông lượng lên $\\mathbf{6.266\\text{ Mbps}}$ (tăng <b>$+23.9\\%$</b> cho cả hai user cùng thắng!).</p>
    `,
    solutionHtml: `
      <p><b>a) Tốc độ đạt được với TDMA chia đôi thời gian ($B = 1\\text{ MHz},\\; \\Gamma_1 = 10,\\; \\Gamma_2 = 100$):</b></p>
      <ul>
        <li>$R_1^{\\text{OMA}} = 0.5 \\times 1\\text{ MHz} \\times \\log_2(1 + 10) = 0.5 \\log_2(11) \\approx 0.5 \\times 3.4594 = \\mathbf{1.730\\text{ Mbps}}$.</li>
        <li>$R_2^{\\text{OMA}} = 0.5 \\times 1\\text{ MHz} \\times \\log_2(1 + 100) = 0.5 \\log_2(101) \\approx 0.5 \\times 6.6582 = \\mathbf{3.329\\text{ Mbps}}$.</li>
        <li>Tổng thông lượng hệ thống OMA: $R_{\\text{sum}}^{\\text{OMA}} = 1.730 + 3.329 = \\mathbf{5.059\\text{ Mbps}}$.</li>
      </ul>
      <p><b>b) Quy trình SIC và Tốc độ đạt được với Power-Domain NOMA ($\\alpha_1 = 0.8,\\; \\alpha_2 = 0.2$):</b></p>
      <ul>
        <li><b>Tại User 1 (kênh yếu $\\Gamma_1 = 10$):</b> Giải mã trực tiếp $s_1$, coi phần công suất $\\alpha_2 P$ của User 2 như tạp âm cộng thêm:
          $$\\text{SINR}_1 = \\frac{\\alpha_1 \\Gamma_1}{\\alpha_2 \\Gamma_1 + 1} = \\frac{0.8 \\times 10}{0.2 \\times 10 + 1} = \\frac{8}{3} \\approx 2.6667$$
          $$\\implies R_1^{\\text{NOMA}} = 1\\text{ MHz} \\times \\log_2\\!\\left(1 + \\frac{8}{3}\\right) = \\log_2\\!\\left(\\frac{11}{3}\\right) \\approx \\mathbf{1.874\\text{ Mbps}} > R_1^{\\text{OMA}}$$</li>
        <li><b>Tại User 2 (kênh mạnh $\\Gamma_2 = 100$ — chạy SIC):</b>
          <ol>
            <li><i>Bước 1 (Giải mã hộ $s_1$):</i> Tỉ số SINR của bản tin $s_1$ nhìn từ máy thu User 2 là $\\text{SINR}_{2\\to 1} = \\frac{0.8 \\times 100}{0.2 \\times 100 + 1} = \\frac{80}{21} \\approx 3.81 > \\text{SINR}_1 = 2.67$, đảm bảo User 2 giải mã hoàn hảo $s_1$ không lỗi!</li>
            <li><i>Bước 2 (Trừ SIC &amp; giải mã $s_2$):</i> Sau khi tái tạo và trừ sạch $\\sqrt{\\alpha_1 P}h_2 s_1$, User 2 chỉ còn lại tín hiệu của riêng mình với $\\text{SNR}_2 = \\alpha_2 \\Gamma_2 = 0.2 \\times 100 = 20$:
              $$R_2^{\\text{NOMA}} = 1\\text{ MHz} \\times \\log_2(1 + 20) = \\log_2(21) \\approx \\mathbf{4.392\\text{ Mbps}} > R_2^{\\text{OMA}}$$</li>
          </ol>
        </li>
        <li><b>Tổng thông lượng NOMA:</b> $R_{\\text{sum}}^{\\text{NOMA}} = 1.874 + 4.392 = \\mathbf{6.266\\text{ Mbps}}$ (vượt TDMA $+1.207\\text{ Mbps}$, tức $+23.9\\%$, đồng thời cả thuê bao yếu lẫn thuê bao mạnh đều được tăng tốc độ vì được sử dụng 100% thời gian &amp; băng thông!).</li>
      </ul>
    `,
  },
  {
    id: 'TL-31',
    num: 31,
    slideId: '7',
    topicId: '7-1',
    difficulty: 'basic',
    diffLabel: 'Cơ bản',
    source: 'Slide 7 (tr. 12–14) & Giáo trình Proakis Ch. 15',
    title: 'Sinh Chuỗi Giả ngẫu nhiên m-sequence từ Thanh ghi LFSR m = 4 & Kiểm chứng Tính chất Golomb',
    statementHtml: `
      <p>Một bộ sinh mã giả ngẫu nhiên PN dùng thanh ghi dịch phản hồi tuyến tính (LFSR) gồm $m = 4$ ô nhớ $(s_3, s_2, s_1, s_0)$ dịch từ trái sang phải mỗi xung nhịp: lối ra lấy từ $s_0$, còn lối vào mới nạp vào $s_3$ được tính bằng phản hồi $s_3^+ = s_0 \\oplus s_1$ (ứng với đa thức nguyên thủy $g(D) = 1 + D^3 + D^4$). Khởi tạo trạng thái ban đầu $(s_3, s_2, s_1, s_0) = (1, 0, 0, 0)$.</p>
      <p><b>a)</b> Xác định chu kỳ cực đại $L$ của chuỗi m-sequence và liệt kê đủ $L$ trạng thái liên tiếp để tìm chuỗi $L$ chip đầu ra trong 1 chu kỳ.</p>
      <p><b>b)</b> Kiểm chứng 3 tính chất giả ngẫu nhiên của chuỗi vừa tìm được: số lượng bit <code>1</code> và <code>0</code> (tính cân bằng), phân bố các loạt liên tiếp cùng giá trị (run property), và giá trị hàm tự tương quan tuần hoàn $R_c(k) = \\sum_{n=0}^{L-1} c_n c_{(n+k)\\bmod L}$ (với ánh xạ lưỡng cực $0 \\to +1,\\; 1 \\to -1$).</p>
    `,
    hintIdeaHtml: `
      <p>Với $m = 4$, chu kỳ cực đại là $L = 2^4 - 1 = 15$ chip (trạng thái <code>0000</code> không bao giờ xuất hiện!). Mô phỏng từng bước dịch phải cực nhanh: ở mỗi dòng ghi $(s_3, s_2, s_1, s_0)$, bit xuất ra chính là cột cuối $s_0$, còn bit mới sẽ đặt vào cột đầu dòng sau là $s_1 \\oplus s_0$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>Chu kỳ m-sequence: $L = 2^m - 1 = 15$.</li>
        <li>Quy luật chuyển trạng thái: $(s_3, s_2, s_1, s_0) \\longrightarrow (s_1 \\oplus s_0,\\; s_3,\\; s_2,\\; s_1)$, xuất $s_0$.</li>
        <li>Tự tương quan tuần hoàn chưa chuẩn hóa: $R_c(0) = L = 15$, $R_c(k \\not\\equiv 0 \\pmod{15}) = -1$ (chuẩn hóa chia $L$ là $1$ và $-1/15$).</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) Chu kỳ $L = \\mathbf{15\\text{ chip}}$, chuỗi 1 chu kỳ xuất từ $s_0$ là <code>000100110101111</code>; (b) Có đúng <b>$8$ bit <code>1</code> và $7$ bit <code>0</code></b>; tổng cộng $8$ loạt (gồm $4$ loạt dài 1, $2$ loạt dài 2, $1$ loạt dài 3 là <code>000</code> và $1$ loạt dài 4 là <code>1111</code>); tự tương quan hai mức $R_c(0) = \\mathbf{15}$ và $R_c(k\\ne 0) = \\mathbf{-1}$.</p>
    `,
    solutionHtml: `
      <p><b>a) Chu kỳ và liệt kê 15 nhịp trạng thái của LFSR ($s_3^+ = s_1 \\oplus s_0$):</b></p>
      <p>Vì đa thức nguyên thủy bậc $m = 4$ nên thanh ghi duyệt qua toàn bộ $L = 2^4 - 1 = \\mathbf{15}$ trạng thái khác <code>0000</code>:</p>
      <ul>
        <li>$t=0$: <code>1000</code> (xuất $0$, phản hồi $0\\oplus 0 = 0$) $\\to t=1$: <code>0100</code> (xuất $0$, ph: $0\\oplus 0=0$) $\\to t=2$: <code>0010</code> (xuất $0$, ph: $1\\oplus 0=1$)</li>
        <li>$t=3$: <code>1001</code> (xuất $1$, ph: $0\\oplus 1=1$) $\\to t=4$: <code>1100</code> (xuất $0$, ph: $0\\oplus 0=0$) $\\to t=5$: <code>0110</code> (xuất $0$, ph: $1\\oplus 0=1$)</li>
        <li>$t=6$: <code>1011</code> (xuất $1$, ph: $1\\oplus 1=0$) $\\to t=7$: <code>0101</code> (xuất $1$, ph: $0\\oplus 1=1$) $\\to t=8$: <code>1010</code> (xuất $0$, ph: $1\\oplus 0=1$)</li>
        <li>$t=9$: <code>1101</code> (xuất $1$, ph: $0\\oplus 1=1$) $\\to t=10$: <code>1110</code> (xuất $0$, ph: $1\\oplus 0=1$) $\\to t=11$: <code>1111</code> (xuất $1$, ph: $1\\oplus 1=0$)</li>
        <li>$t=12$: <code>0111</code> (xuất $1$, ph: $1\\oplus 1=0$) $\\to t=13$: <code>0011</code> (xuất $1$, ph: $1\\oplus 1=0$) $\\to t=14$: <code>0001</code> (xuất $1$, ph: $0\\oplus 1=1$) $\\to t=15$: quay lại đúng <code>1000</code>!</li>
      </ul>
      <p>Chuỗi 15 chip xuất ra trong 1 chu kỳ: <b><code>0 0 0 1 0 0 1 1 0 1 0 1 1 1 1</code></b>.</p>
      <p><b>b) Kiểm chứng 3 tiên đề giả ngẫu nhiên Golomb:</b></p>
      <ol>
        <li><b>Tính cân bằng:</b> Đếm trong chuỗi <code>000100110101111</code> có đúng $2^{4-1} = \\mathbf{8}$ bit <code>1</code> và $2^{4-1} - 1 = \\mathbf{7}$ bit <code>0</code> (chỉ chênh đúng 1 chip).</li>
        <li><b>Tính phân bố loạt (Runs — nối vòng đầu-cuối):</b> Tách các cụm bit giống nhau liên tiếp: <code>000</code> (dài 3), <code>1</code> (dài 1), <code>00</code> (dài 2), <code>11</code> (dài 2), <code>0</code> (dài 1), <code>1</code> (dài 1), <code>0</code> (dài 1), <code>1111</code> (dài 4). Tổng cộng có $8$ loạt: $4$ loạt dài 1 ($50\\%$), $2$ loạt dài 2 ($25\\%$), $1$ loạt dài 3 ($12.5\\%$) và $1$ loạt dài 4 ($12.5\\%$).</li>
        <li><b>Tính tự tương quan 2 mức:</b> Với ánh xạ $c_n = (-1)^{b_n} \\in \\{+1, -1\\}$, tại $k = 0$ có $R_c(0) = \\sum_{n=0}^{14} c_n^2 = \\mathbf{15}$. Tại mọi độ dịch $k \\not\\equiv 0 \\pmod{15}$, tích $c_n c_{n+k}$ tương ứng phép cộng XOR $b_n \\oplus b_{n+k}$, mà tổng XOR của m-sequence với bản dịch của chính nó lại sinh ra đúng m-sequence đó ở pha khác (có $8$ số $-1$ và $7$ số $+1$), nên $R_c(k) = 7(+1) + 8(-1) = \\mathbf{-1}$!</li>
      </ol>
    `,
  },
  {
    id: 'TL-32',
    num: 32,
    slideId: '7',
    topicId: '7-2',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 7 (tr. 18–30) & Tổ hợp 10 Dạng Bài Cuối kỳ UET',
    title: 'Hệ thống BPSK-DSSS: Tính Độ lợi Xử lý G_p, Biên độ Chống Phá sóng M_j & Phân tích BER trước AWGN',
    statementHtml: `
      <p>Một tuyến thông tin chiến thuật sử dụng trải phổ chuỗi trực tiếp điều chế BPSK (<b>BPSK-DSSS</b>) truyền dữ liệu tốc độ $R_b = 9.6\\text{ kb/s}$ với mã trải phổ có tốc độ chip $R_c = 1.2288\\text{ Mchip/s}$. Biết bộ thu yêu cầu tỉ số năng lượng bit trên mật độ nhiễu tối thiểu $(E_b / I_0)_{\\text{req}} = 7.0\\text{ dB}$ để đảm bảo BER cho phép, và suy hao thực thi phần cứng máy thu là $L_{\\text{sys}} = 1.5\\text{ dB}$.</p>
      <p><b>a)</b> Tính số chip trên mỗi bit dữ liệu, độ lợi xử lý $G_p$ (tuyến tính và dB), bề rộng búp phổ chính thông dải $B_{ss}$ và biên độ dự trữ chống phá sóng (Jamming Margin) $M_j$ của hệ thống.</p>
      <p><b>b)</b> Nếu đối phương bật máy phá sóng băng hẹp tại đúng tần số sóng mang $f_c$ khiến công suất phá sóng tại anten thu mạnh gấp $10$ lần công suất tín hiệu hữu ích ($J / S = +10\\text{ dB}$, bỏ qua tạp âm nhiệt), hãy tính tỉ số $(E_b / J_0)$ thực tế sau giải trải phổ (đã trừ $L_{\\text{sys}}$) và kết luận hệ thống có giữ được liên lạc không?</p>
      <p><b>c)</b> Nếu tắt máy phá sóng chỉ còn tạp âm trắng Gauss AWGN mật độ $N_0/2$, việc tăng tốc độ chip $R_c$ lên gấp $10$ lần có giúp giảm BER của BPSK-DSSS không? Giải thích bản chất!</p>
    `,
    hintIdeaHtml: `
      <p>Tính $N = G_p = R_c / R_b = 1228.8 / 9.6 = 128 \\implies G_{p,\\text{dB}} = 10\\log_{10}(128) = 21.07\\text{ dB}$. Bề rộng búp phổ chính thông dải (null-to-null) của xung chip chữ nhật rộng $T_c$ là $B_{ss} = 2R_c$. Ở câu (b), so sánh $J/S = +10\\text{ dB}$ với biên độ $M_j = 21.07 - 7.0 - 1.5 = 12.57\\text{ dB}$. Ở câu (c), khẳng định ngay là <b>KHÔNG ĐỔI</b> và giải thích bằng mật độ phổ phẳng vô hạn của AWGN!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$G_p = N = \\dfrac{R_c}{R_b}, \\quad G_{p,\\text{dB}} = 10\\log_{10}G_p, \\quad B_{ss,\\text{null-to-null}} = 2R_c$.</li>
        <li>$M_{j,\\text{dB}} = G_{p,\\text{dB}} - (E_b/I_0)_{\\text{req,dB}} - L_{\\text{sys,dB}}$.</li>
        <li>$(E_b/J_0)_{\\text{eff,dB}} = G_{p,\\text{dB}} - (J/S)_{\\text{dB}} - L_{\\text{sys,dB}}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $N = G_p = \\mathbf{128\\text{ chip/bit}}$ ($\\mathbf{21.07\\text{ dB}}$), $B_{ss} = \\mathbf{2.4576\\text{ MHz}}$, $M_j = \\mathbf{12.57\\text{ dB}}$ (chịu được nhiễu phá sóng mạnh gấp $18.1$ lần tín hiệu!); (b) Với $J/S = +10\\text{ dB}$, $(E_b/J_0)_{\\text{eff}} = \\mathbf{9.57\\text{ dB}} > 7.0\\text{ dB} \\implies$ <b>giữ vững liên lạc tốt</b> (dư $2.57\\text{ dB}$); (c) <b>Không giảm BER trong AWGN</b> vì tạp âm trắng vốn đã trải rộng vô hạn nên nhân $c(t) = \\pm 1$ không làm giảm mật độ $N_0/2$ trong băng lọc thu.</p>
    `,
    solutionHtml: `
      <p><b>a) Các tham số trải phổ và Jamming Margin:</b></p>
      <ul>
        <li>Số chip trải phổ trên 1 bit dữ liệu (cũng là hệ số xử lý tuyến tính):
          $$G_p = N = \\frac{R_c}{R_b} = \\frac{1.2288 \\times 10^6}{9.6 \\times 10^3} = \\mathbf{128}$$</li>
        <li>Độ lợi xử lý theo decibel: $G_{p,\\text{dB}} = 10\\log_{10}(128) \\approx \\mathbf{21.07\\text{ dB}}$.</li>
        <li>Băng thông búp chính thông dải (null-to-null): $B_{ss} = 2R_c = 2 \\times 1.2288 = \\mathbf{2.4576\\text{ MHz}}$ (nếu tính băng thông Nyquist tối thiểu thông dải là $R_c = 1.2288\\text{ MHz}$).</li>
        <li>Biên độ chống phá sóng tối đa:
          $$M_j = G_{p,\\text{dB}} - \\left(\\frac{E_b}{I_0}\\right)_{\\text{req,dB}} - L_{\\text{sys,dB}} = 21.07 - 7.0 - 1.5 = \\mathbf{12.57\\text{ dB}}$$
          <i>(Tương đương tỉ số $(J/S)_{\\max} = 10^{1.257} \\approx 18.07$ lần).</i></li>
      </ul>
      <p><b>b) Kiểm tra khả năng liên lạc khi bị phá sóng $J/S = +10\\text{ dB}$:</b></p>
      <ul>
        <li>Sau bộ nhân giải trải phổ và trừ suy hao phần cứng, tỉ số năng lượng bit trên mật độ nhiễu phá sóng hiệu dụng là:
          $$\\left(\\frac{E_b}{J_0}\\right)_{\\text{eff,dB}} = G_{p,\\text{dB}} - \\left(\\frac{J}{S}\\right)_{\\text{dB}} - L_{\\text{sys,dB}} = 21.07 - 10.0 - 1.5 = \\mathbf{9.57\\text{ dB}}$$</li>
        <li>Vì $9.57\\text{ dB} > 7.0\\text{ dB}$ yêu cầu (còn dư lề an toàn $2.57\\text{ dB}$), <b>hệ thống hoàn toàn duy trì liên lạc ổn định</b> dù công suất kẻ phá sóng mạnh gấp 10 lần tín hiệu!</li>
      </ul>
      <p><b>c) Vì sao tăng $R_c$ không giảm BER trước tạp âm trắng AWGN:</b></p>
      <p>Phép giải trải phổ giảm được nhiễu phá sóng vì nhiễu phá sóng có <i>tổng công suất hữu hạn $J$</i> nên khi bị nhân với mã $c(t)$ tốc độ $R_c$, mật độ phổ của nó bị dàn mỏng thành $J / R_c$. Ngược lại, <b>tạp âm trắng Gauss AWGN có mật độ phổ công suất không đổi $N_0/2$ trên mọi tần số</b> (tổng công suất trên toàn trục tần số là vô hạn). Khi nhân quá trình Gauss trắng $w(t)$ với chuỗi tất định $c(t) = \\pm 1$, quá trình thu được $w(t)c(t)$ vẫn có hàm tự tương quan $\\frac{N_0}{2}\\delta(\\tau)$ và mật độ phổ $N_0/2$ y hệt ban đầu! Do đó đầu ra bộ tích phân trên chu kỳ bit $T_b$ vẫn cho $\\text{SNR} = 2E_b/N_0$ và $P_b = Q(\\sqrt{2E_b/N_0})$ hoàn toàn bất biến với $R_c$!</p>
    `,
  },
  {
    id: 'TL-33',
    num: 33,
    slideId: '7',
    topicId: '7-3',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Slide 7 (tr. 15–17) & Giáo trình Proakis Ch. 15 (§15.3)',
    title: 'Phân tích Hệ thống Trải phổ Nhảy tần M-FSK FHSS: Slow vs. Fast Hopping & Độ lợi Xử lý',
    statementHtml: `
      <p>Một hệ thống trải phổ nhảy tần (FHSS) truyền dữ liệu ở tốc độ bit $R_b = 12\\text{ kb/s}$ sử dụng điều chế $8$-FSK trực giao không kết hợp. Bộ tổng hợp tần số tại máy phát lấy mỗi nhịp $k_h = 9\\text{ bit}$ từ bộ sinh mã PN để chọn một trong $M_h = 2^{k_h}$ tần số sóng mang khả dĩ.</p>
      <p><b>a)</b> Tính tốc độ ký hiệu $8$-FSK $R_s$, khoảng cách tần số tối thiểu giữa các tông trực giao không kết hợp ($\\Delta f_{\\text{tone}} = R_s$), băng thông một kênh $8$-FSK, tổng băng thông trải phổ $W_{ss}$ và độ lợi xử lý $G_p$ (dB) của hệ thống.</p>
      <p><b>b)</b> Xét hai chế độ vận hành của đồng hồ nhảy tần: (i) Tốc độ nhảy $R_{h1} = 1\\,000\\text{ hops/s}$; và (ii) Tốc độ nhảy $R_{h2} = 16\\,000\\text{ hops/s}$. Hãy phân loại chế độ nào là <b>Slow FHSS</b>, chế độ nào là <b>Fast FHSS</b>, tính số ký hiệu trên 1 bước nhảy (hoặc số bước nhảy trên 1 ký hiệu) và so sánh khả năng sống sót của hai chế độ khi $10\\%$ số kênh tần số bị kẻ địch phá sóng hoàn toàn!</p>
    `,
    hintIdeaHtml: `
      <p>Với $8$-FSK, mỗi ký hiệu mang $k_s = \\log_2 8 = 3\\text{ bit} \\implies$ tốc độ ký hiệu $R_s = R_b / 3 = 4\\,000\\text{ baud}$! Với FSK không kết hợp, khoảng cách trực giao tối thiểu giữa hai tông kế tiếp là $\\Delta f = 1/T_{\\text{chip/tone}}$: ở Slow FHSS ($T_h > T_s$) độ rộng xung trên một tần số là $T_s$ nên mỗi kênh $8$-FSK chiếm $B_{\\text{ch}} = 8 R_s$, tổng $W_{ss} = 2^9 B_{\\text{ch}} \\implies G_p = W_{ss} / B_{\\text{ch}} = 2^9 = 512$! (Chú ý ở Fast FHSS mỗi chip nhảy chỉ ngắn $T_h < T_s$ nên mỗi tông phình ra $R_h$!).</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$R_s = \\dfrac{R_b}{\\log_2 8} = \\dfrac{12\\text{ kb/s}}{3} = 4\\text{ kbaud}$; số khe nhảy $M_h = 2^9 = 512$.</li>
        <li>Độ lợi xử lý nhảy tần qua $M_h$ kênh rời nhau: $G_p = M_h = 2^{k_h}$, $G_{p,\\text{dB}} = 10\\log_{10}(M_h)$.</li>
        <li>So sánh $R_h$ với $R_s = 4\\,000\\text{ baud}$: $R_h < R_s \\to$ Slow FHSS; $R_h > R_s \\to$ Fast FHSS.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $R_s = \\mathbf{4\\text{ kbaud}}$, $M_h = 512$ khe nhảy, ở Slow FHSS mỗi kênh $8$-FSK rộng $32\\text{ kHz} \\implies W_{ss} = \\mathbf{16.384\\text{ MHz}}$, độ lợi xử lý $G_p = 512 \\leftrightarrow \\mathbf{27.09\\text{ dB}}$; (b) $R_{h1} = 1000\\text{ hops/s} < R_s$ là <b>Slow FHSS</b> ($4$ ký hiệu = $12$ bit/bước nhảy, bị lỗi chùm với xác suất $10\\%$ mỗi hop nếu không mã hóa kênh); $R_{h2} = 16\\,000\\text{ hops/s} > R_s$ là <b>Fast FHSS</b> ($4$ bước nhảy/ký hiệu — phân tập tần số bậc 4, xác suất cả 4 bước nhảy cùng dính $10\\%$ băng phá sóng giảm xuống chỉ còn $0.1^4 = \\mathbf{10^{-4}}$!).</p>
    `,
    solutionHtml: `
      <p><b>a) Tốc độ ký hiệu, băng thông và độ lợi xử lý:</b></p>
      <ul>
        <li>Mỗi ký hiệu $8$-FSK mang $\\log_2 8 = 3\\text{ bit} \\implies$ tốc độ ký hiệu $R_s = \\dfrac{12\\,000}{3} = \\mathbf{4\\,000\\text{ baud}}$ ($T_s = 0.25\\text{ ms}$).</li>
        <li>Số kênh nhảy tần khả dĩ từ $k_h = 9$ bit mã PN: $M_h = 2^9 = \\mathbf{512\\text{ kênh nhảy}}$.</li>
        <li>Với tách sóng không kết hợp ở chế độ chuẩn (xung dài $T_s$), khoảng cách tần số trực giao tối thiểu giữa hai tông của $8$-FSK là $\\Delta f = R_s = 4\\text{ kHz}$, nên một kênh $8$-FSK rộng $B_{\\text{ch}} = M \\cdot R_s = 8 \\times 4 = \\mathbf{32\\text{ kHz}}$.</li>
        <li>Ghép $512$ kênh nhảy không chồng lấn cho tổng băng thông trải phổ $W_{ss} = 512 \\times 32\\text{ kHz} = \\mathbf{16.384\\text{ MHz}}$ (và độ lợi xử lý nhảy tần là $G_p = W_{ss} / B_{\\text{ch}} = M_h = 512 \\leftrightarrow 10\\log_{10}(512) \\approx \\mathbf{27.09\\text{ dB}}$).</li>
      </ul>
      <p><b>b) Phân loại và đối chiếu hai chế độ nhảy tần trước phá sóng $10\\%$ băng tần:</b></p>
      <ol>
        <li><b>Chế độ (i) $R_{h1} = 1\\,000\\text{ hops/s} < R_s = 4\\,000\\text{ baud}$ ($T_{h1} = 1\\text{ ms} = 4T_s$):</b>
          Đây là <b>Nhảy tần chậm (Slow FHSS)</b>, truyền <b>$4$ ký hiệu ($12$ bit) trong 1 bước nhảy</b>. Nếu $10\\%$ số kênh bị phá sóng nặng, xác suất một bước nhảy rơi trúng vùng jam là $0.10$, làm hỏng liền cả cụm $4$ ký hiệu ($P_s \\approx 0.10$ khá cao $\\implies$ bắt buộc phải ghép ngoài một bộ mã sửa lỗi ký hiệu như <b>Reed–Solomon</b>!).</li>
        <li><b>Chế độ (ii) $R_{h2} = 16\\,000\\text{ hops/s} > R_s = 4\\,000\\text{ baud}$ ($T_{h2} = 62.5\\text{ }\\mu\\text{s} = T_s / 4$):</b>
          Đây là <b>Nhảy tần nhanh (Fast FHSS)</b>, mỗi ký hiệu dữ liệu được phát lặp trên <b>$L = R_{h2}/R_s = 4$ tần số nhảy độc lập</b> (lưu ý lúc này mỗi chip nhảy ngắn $T_{h2}$ nên băng thông mỗi tông mở rộng gấp 4 lần lên $16\\text{ kHz}$). Nhờ phân tập tần số bậc $4$, nếu dùng quyết định biểu quyết/cắt ngưỡng chống jam, một ký hiệu chỉ chắc chắn bị hủy khi cả $4$ bước nhảy đều rơi trúng $10\\%$ băng bị jam, với xác suất giảm vọt xuống $(0.10)^4 = \\mathbf{10^{-4}}$ (giảm $1000$ lần so với Slow FHSS không mã hóa!).</li>
      </ol>
    `,
  },
  {
    id: 'TL-34',
    num: 34,
    slideId: '8',
    topicId: '8-2',
    difficulty: 'adv',
    diffLabel: 'Nâng cao',
    source: 'Bài toán Tổng hợp Lớp Vật lý (Slide 1 – Slide 5)',
    title: 'Thiết kế Tuyến Truyền dẫn Đầu–Cuối: Từ Nguồn Tương tự PCM → Lọc SRRC vs. CP-OFDM',
    statementHtml: `
      <p>Một trạm đo đạc viễn thám thu thập đồng thời $16$ kênh tín hiệu cảm biến tương tự, mỗi kênh có tần số cực đại $f_{\\max} = 15\\text{ kHz}$. Mỗi kênh được lấy mẫu vượt $25\\%$ so với tốc độ Nyquist tối thiểu và lượng tử hóa đều với độ phân giải đảm bảo $\\text{SQNR} \\ge 58\\text{ dB}$ cho sóng sin toàn dải. Toàn bộ $16$ luồng PCM được ghép kênh thời gian (TDM) thành một dòng dữ liệu tổng tốc độ $R_b$.</p>
      <p><b>a)</b> Tính tần số lấy mẫu $f_s$ mỗi kênh, số bit lượng tử $n$/mẫu và tổng tốc độ dòng bit $R_b$ (theo $\\text{Mbps}$).</p>
      <p><b>b)</b> Dòng bit $R_b$ cần truyền qua kênh vô tuyến thông dải quanh $f_c = 2.4\\text{ GHz}$ có trải trễ đa đường tối đa $\\tau_{\\max} = 1.5\\text{ }\\mu\\text{s}$ bằng điều chế <b>$16$-QAM</b>:</p>
      <ol>
        <li><i>Phương án Đơn sóng mang:</i> Dùng cặp lọc căn Cosin nâng (SRRC) với $\\alpha = 0.25$. Tính băng thông thông dải RF chiếm dụng $B_{\\text{RF}}$ và chu kỳ ký hiệu $T_s$; giải thích tại sao phương án này bị ISI đa đường nặng?</li>
        <li><i>Phương án Đa sóng mang CP-OFDM:</i> Chia thành $N = 128$ sóng mang con (giả sử dùng cả 128 sóng mang cho dữ liệu 16-QAM để so sánh công bằng) và chèn tiền tố lặp $T_{\\text{CP}} = 2.0\\text{ }\\mu\\text{s}$. Tính chu kỳ ký hiệu hữu ích $T_{\\text{sym}}$ và băng thông OFDM $B_{\\text{OFDM}}$ cần thiết để truyền kịp tốc độ $R_b$ trên!</li>
      </ol>
    `,
    hintIdeaHtml: `
      <p>Bài tổng hợp kết nối mượt mà kiến thức Slide 1 + Slide 2 + Slide 4 + Slide 5! Lưu ý hai chi tiết tinh tế: (1) Lấy mẫu vượt $25\\%$ tốc độ Nyquist ($2f_{\\max} = 30\\text{ kHz}$) cho $f_s = 1.25 \\times 30 = 37.5\\text{ kHz}$; (2) Ở phương án 16-QAM thông dải (Passband), băng thông RF hai biên rộng <b>gấp đôi</b> băng thông băng cơ sở: $B_{\\text{RF}} = 2 \\times \\frac{1+\\alpha}{2}R_s = (1 + \\alpha)R_s$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>$f_N = 2f_{\\max}, \\quad f_s = 1.25 f_N$; $6.02n + 1.76 \\ge 58 \\implies n = \\lceil 56.24/6.02 \\rceil = 10\\text{ bit}$.</li>
        <li>$R_b = 16 \\cdot n \\cdot f_s$. Với 16-QAM ($4$ bit/symbol): $R_s = R_b / 4$, $B_{\\text{RF,single}} = (1 + \\alpha)R_s$.</li>
        <li>OFDM: Mỗi khối mang $128 \\times 4 = 512\\text{ bit}$ trong thời gian $T_{\\text{sym}} + T_{\\text{CP}} = \\dfrac{512}{R_b} \\implies T_{\\text{sym}} \\implies B_{\\text{OFDM}} = N \\cdot \\Delta f = \\dfrac{N}{T_{\\text{sym}}}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) $f_s = \\mathbf{37.5\\text{ kHz}}$, $n = \\mathbf{10\\text{ bit/mẫu}}$, tổng $R_b = \\mathbf{6.0\\text{ Mbps}}$; (b1) Đơn sóng mang 16-QAM có $R_s = 1.5\\text{ Mbaud}$, $T_s = \\mathbf{0.667\\text{ }\\mu\\text{s}} < \\tau_{\\max} = 1.5\\text{ }\\mu\\text{s}$ (bị ISI trải qua 3 ký hiệu!), băng thông RF $B_{\\text{RF}} = \\mathbf{1.875\\text{ MHz}}$; (b2) CP-OFDM $N=128$ có $T_{\\text{total}} = 85.33\\text{ }\\mu\\text{s} \\implies T_{\\text{sym}} = \\mathbf{83.33\\text{ }\\mu\\text{s}} \\gg \\tau_{\\max}$ (khử sạch 100% ISI!), $\\Delta f = 12\\text{ kHz}$, băng thông $B_{\\text{OFDM}} = \\mathbf{1.536\\text{ MHz}}$ (còn hẹp hơn cả đơn sóng mang $\\alpha=0.25$!).</p>
    `,
    solutionHtml: `
      <p><b>a) Thiết kế khâu số hóa nguồn PCM 16 kênh:</b></p>
      <ul>
        <li>Tốc độ Nyquist mỗi kênh: $f_N = 2f_{\\max} = 2 \\times 15 = 30\\text{ kHz}$. Lấy mẫu vượt $25\\%$:
          $$f_s = 1.25 \\times 30 = \\mathbf{37.5\\text{ kHz}}$$</li>
        <li>Số bit lượng tử trên mỗi mẫu từ điều kiện $\\text{SQNR} \\ge 58\\text{ dB}$:
          $$6.02n + 1.76 \\ge 58 \\implies n \\ge \\frac{56.24}{6.02} \\approx 9.342 \\implies n = \\mathbf{10\\text{ bit/mẫu}}\\quad (q = 1024\\text{ mức})$$</li>
        <li>Tổng tốc độ dòng bit ghép kênh $16$ cảm biến:
          $$R_b = 16 \\times 10 \\times 37.5\\text{ kHz} = 6\\,000\\text{ kb/s} = \\mathbf{6.0\\text{ Mbps}}$$</li>
      </ul>
      <p><b>b) Đối chiếu hai phương án truyền dẫn thông dải $16$-QAM ($\\log_2 16 = 4\\text{ bit/ký hiệu}$):</b></p>
      <ol>
        <li><b>Phương án Đơn sóng mang (SRRC $\\alpha = 0.25$):</b>
          <ul>
            <li>Tốc độ ký hiệu: $R_s = \\dfrac{R_b}{4} = \\dfrac{6.0\\text{ Mbps}}{4} = \\mathbf{1.5\\text{ Mbaud}} \\implies$ chu kỳ ký hiệu $T_s = \\dfrac{1}{1.5 \\times 10^6} \\approx \\mathbf{0.667\\text{ }\\mu\\text{s}}$.</li>
            <li>Băng thông thông dải RF hai biên: $B_{\\text{RF}} = 2 \\cdot \\dfrac{1 + \\alpha}{2}R_s = (1 + 0.25) \\times 1.5\\text{ MHz} = \\mathbf{1.875\\text{ MHz}}$.</li>
            <li><i>Vấn đề ISI:</i> Vì $T_s = 0.667\\text{ }\\mu\\text{s} < \\tau_{\\max} = 1.5\\text{ }\\mu\\text{s}$, đuôi đa đường tràn qua $\\lceil 1.5 / 0.667 \\rceil = 3$ ký hiệu kế tiếp, gây Fading chọn lọc tần số và ISI rất nặng, đòi hỏi bộ cân bằng phức tạp.</li>
          </ul>
        </li>
        <li><b>Phương án Đa sóng mang CP-OFDM ($N = 128,\\; T_{\\text{CP}} = 2.0\\text{ }\\mu\\text{s} > \\tau_{\\max}$):</b>
          <ul>
            <li>Mỗi khối ký hiệu OFDM mang $128 \\times 4 = 512\\text{ bit}$. Để truyền đúng lưu lượng $R_b = 6.0\\text{ Mbps}$, tổng thời lượng một khối OFDM phải bằng:
              $$T_{\\text{total}} = T_{\\text{sym}} + T_{\\text{CP}} = \\frac{512\\text{ bit}}{6.0 \\times 10^6\\text{ bit/s}} \\approx 85.333\\text{ }\\mu\\text{s}$$</li>
            <li>Suy ra thời lượng hữu ích: $T_{\\text{sym}} = 85.333 - 2.0 = \\mathbf{83.333\\text{ }\\mu\\text{s}} \\gg \\tau_{\\max} = 1.5\\text{ }\\mu\\text{s}$, và khoảng cách sóng mang con $\\Delta f = \\dfrac{1}{T_{\\text{sym}}} = \\mathbf{12.0\\text{ kHz}}$.</li>
            <li>Băng thông thông dải xấp xỉ của khối OFDM: $B_{\\text{OFDM}} \\approx N \\cdot \\Delta f = 128 \\times 12\\text{ kHz} = \\mathbf{1.536\\text{ MHz}}$ — vừa gọn hơn $1.875\\text{ MHz}$ của lọc SRRC $\\alpha = 0.25$, vừa triệt tiêu 100% ISI nhờ CP và chỉ cần cân bằng 1-tap!</li>
          </ul>
        </li>
      </ol>
    `,
  },
  {
    id: 'TL-35',
    num: 35,
    slideId: '8',
    topicId: '8-1',
    difficulty: 'uet',
    diffLabel: 'Chuẩn đề UET',
    source: 'Cầu nối Lý thuyết Thông tin & Mã hóa Kênh (Slide 1, 3 & 9)',
    title: 'Đo Khoảng cách (Gap to Capacity) từ QPSK & 16-QAM Không Mã hóa tới Giới hạn Shannon',
    statementHtml: `
      <p>Xét hai hệ thống truyền dẫn thông dải không mã hóa kênh (uncoded) sử dụng xung Nyquist lý tưởng ($\\alpha = 0$, băng thông thông dải $B_{\\text{RF}} = R_s$) trên kênh AWGN với yêu cầu xác suất lỗi bit $P_b = 10^{-5}$ (biết $Q(4.265) = 10^{-5}$):</p>
      <ul>
        <li><b>Hệ thống A:</b> Điều chế QPSK ánh xạ Gray (hiệu suất phổ $\\eta_A = R_b / B_{\\text{RF}} = 2\\text{ bit/s/Hz}$).</li>
        <li><b>Hệ thống B:</b> Điều chế $16$-QAM vuông ánh xạ Gray (hiệu suất phổ $\\eta_B = 4\\text{ bit/s/Hz}$, biết ở SNR cao $P_b \\approx \\frac{3}{4}Q\\!\\left(\\sqrt{\\frac{4}{5}\\frac{E_b}{N_0}}\\right)$, lấy $Q(4.23) \\approx \\frac{4}{3}\\times 10^{-5}$).</li>
      </ul>
      <p><b>a)</b> Tính mức $(E_b / N_0)_{\\text{uncoded}}$ (theo $\\text{dB}$) mà Hệ thống A và Hệ thống B đòi hỏi để đạt $P_b = 10^{-5}$.</p>
      <p><b>b)</b> Dùng phương trình giới hạn Shannon theo hiệu suất phổ $\\left(\\frac{E_b}{N_0}\\right)_{\\text{Shannon}} = \\frac{2^\\eta - 1}{\\eta}$, hãy tính ngưỡng $(E_b/N_0)_{\\text{Shannon}}$ (dB) tại $\\eta_A = 2$ và $\\eta_B = 4$. Từ đó xác định <b>Độ lợi mã hóa tối đa khả dĩ</b> (khoảng hụt so với Shannon) ở từng hệ thống!</p>
    `,
    hintIdeaHtml: `
      <p>Chú ý ở truyền dẫn thông dải 2 biên (QAM/PSK), băng thông RF Nyquist tối thiểu là $B_{\\text{RF}} = 2 W_{\\text{baseband}} = R_s$, nên QPSK ($2$ bit/symbol) đạt $\\eta = 2\\text{ bit/s/Hz}$ và 16-QAM ($4$ bit/symbol) đạt $\\eta = 4\\text{ bit/s/Hz}$, khớp hoàn toàn với công thức dung lượng kênh phức thông dải $C = B_{\\text{RF}}\\log_2(1 + \\text{SNR})$!</p>
    `,
    hintFormulaHtml: `
      <ul>
        <li>QPSK: $\\sqrt{2(E_b/N_0)_A} = 4.265 \\implies (E_b/N_0)_A = \\dfrac{4.265^2}{2}$.</li>
        <li>16-QAM: $\\sqrt{\\dfrac{4}{5}(E_b/N_0)_B} = 4.23 \\implies (E_b/N_0)_B = \\dfrac{5 \\times 4.23^2}{4}$.</li>
        <li>Giới hạn Shannon tại hiệu suất phổ $\\eta$: $(E_b/N_0)_{\\text{min}}(\\eta) = \\dfrac{2^\\eta - 1}{\\eta}$.</li>
      </ul>
    `,
    finalAnswerHtml: `
      <p><b>Đáp số:</b> (a) QPSK cần $\\mathbf{9.59\\text{ dB}}$, 16-QAM cần $\\mathbf{13.50\\text{ dB}}$; (b) Ngưỡng Shannon tại $\\eta = 2$ là $1.5 \\leftrightarrow \\mathbf{1.76\\text{ dB}}$ (khoảng hụt của QPSK là $\\mathbf{7.83\\text{ dB}}$); ngưỡng Shannon tại $\\eta = 4$ là $3.75 \\leftrightarrow \\mathbf{5.74\\text{ dB}}$ (khoảng hụt của 16-QAM là $\\mathbf{7.76\\text{ dB}}$). Cả hai đều chừa dư địa gần $8\\text{ dB}$ cho Mã hóa kênh &amp; TCM khai thác!</p>
    `,
    solutionHtml: `
      <p><b>a) Mức $E_b/N_0$ yêu cầu của hai hệ thống không mã hóa tại $P_b = 10^{-5}$:</b></p>
      <ul>
        <li><b>Hệ thống A (QPSK, $\\eta_A = 2\\text{ bit/s/Hz}$):</b>
          $$P_b = Q\\!\\left(\\sqrt{2\\gamma_{b,A}}\\right) = 10^{-5} = Q(4.265) \\implies \\gamma_{b,A} = \\frac{4.265^2}{2} \\approx 9.095 \\xrightarrow{10\\log_{10}} \\mathbf{9.59\\text{ dB}}$$</li>
        <li><b>Hệ thống B (16-QAM, $\\eta_B = 4\\text{ bit/s/Hz}$):</b>
          $$\\frac{3}{4}Q\\!\\left(\\sqrt{\\frac{4}{5}\\gamma_{b,B}}\\right) = 10^{-5} \\implies Q\\!\\left(\\sqrt{0.8\\,\\gamma_{b,B}}\\right) = 1.333 \\times 10^{-5} \\approx Q(4.23)$$
          $$\\implies \\gamma_{b,B} = \\frac{4.23^2}{0.8} = \\frac{17.8929}{0.8} \\approx 22.366 \\xrightarrow{10\\log_{10}} \\mathbf{13.50\\text{ dB}}$$</li>
      </ul>
      <p><b>b) Ngưỡng Shannon tại cùng hiệu suất phổ và Khoảng cách tới Dung lượng (Gap to Capacity):</b></p>
      <ul>
        <li><b>Tại $\\eta_A = 2\\text{ bit/s/Hz}$:</b>
          $$\\gamma_{\\text{Shannon}}(2) = \\frac{2^2 - 1}{2} = \\frac{3}{2} = 1.5 \\xrightarrow{10\\log_{10}} \\mathbf{1.76\\text{ dB}}$$
          $\\implies$ Khoảng hụt của QPSK không mã hóa: $\\Delta_A = 9.59 - 1.76 = \\mathbf{7.83\\text{ dB}}$.</li>
        <li><b>Tại $\\eta_B = 4\\text{ bit/s/Hz}$:</b>
          $$\\gamma_{\\text{Shannon}}(4) = \\frac{2^4 - 1}{4} = \\frac{15}{4} = 3.75 \\xrightarrow{10\\log_{10}} \\mathbf{5.74\\text{ dB}}$$
          $\\implies$ Khoảng hụt của 16-QAM không mã hóa: $\\Delta_B = 13.50 - 5.74 = \\mathbf{7.76\\text{ dB}}$.</li>
        <li><b>Ý nghĩa cầu nối sang Slide 9–13:</b> Khoảng trống gần $\\sim 8\\text{ dB}$ này chính là "mỏ vàng" mà các kỹ thuật Mã khối, Mã vòng, Mã xoắn Viterbi, TCM (đạt $3\\text{–}6\\text{ dB}$) và sau này là Turbo/LDPC/Polar (tiệm cận sát $< 0.5\\text{ dB}$ tới ranh giới Shannon) khai thác!</li>
      </ul>
    `,
  },
];
