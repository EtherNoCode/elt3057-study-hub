export const FORMULA_CARDS = [
  {
    slideId: '1',
    title: 'Hệ thống số, Lấy mẫu Nyquist, PCM & Giới hạn Shannon',
    items: [
      '<b>Định lý lấy mẫu Nyquist:</b> $f_s \\ge 2f_{\\max} = 2W \\iff T_s \\le \\frac{1}{2f_{\\max}}$ (Bộ lọc chống chồng phổ LPF đặt <b>trước</b> bộ lấy mẫu).',
      '<b>Số hóa PCM không nén:</b> $q = 2^n \\iff n = \\log_2 q$ (bit/mẫu); tốc độ bit $R_b = n \\cdot f_s = f_s \\log_2 q$.',
      '<b>SQNR lượng tử hóa đều:</b> $\\sigma_q^2 = \\frac{\\Delta^2}{12} \\implies \\text{SQNR}_{\\text{dB}} = 6.02\\,n + 1.76\\text{ dB}$ (tín hiệu sin toàn dải).',
      '<b>Entropy &amp; Mã nguồn không mất mát:</b> $H(X) = -\\sum_{i=1}^M p_i \\log_2 p_i \\le \\bar{L}_{\\text{lossless}}$ (bit/ký hiệu).',
      '<b>Dung lượng kênh AWGN:</b> $C = B\\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right)$; khi $B \\to \\infty$: $C_\\infty = \\frac{P}{N_0 \\ln 2} \\approx 1.443\\frac{P}{N_0}$, ngưỡng tuyệt đối $(E_b/N_0)_{\\min} = \\ln 2 \\leftrightarrow \\mathbf{-1.59\\text{ dB}}$.',
    ],
  },
  {
    slideId: '2',
    title: 'Kênh AWGN Giới hạn băng, Nyquist, Raised-Cosine & Matched Filter',
    items: [
      '<b>Hàm truyền ghép nối tiếp:</b> $P(f) = H_T(f)\\cdot H_C(f)\\cdot H_R(f)$.',
      '<b>Tiêu chuẩn Nyquist không ISI:</b> $p(nT_s) = \\delta_{n0} \\iff \\sum_{m=-\\infty}^{\\infty} P(f - mR_s) = T_s$; băng thông cơ sở tối thiểu $W = \\frac{R_s}{2} = \\frac{R_b}{2\\log_2 M}$.',
      '<b>Xung Cosin nâng (Raised-Cosine, $\\alpha \\in [0, 1]$):</b> $B = \\frac{1 + \\alpha}{2}R_s \\iff \\alpha = \\frac{2B}{R_s} - 1$; chia lọc phát–thu SRRC: $|H_T(f)| = |H_R(f)| = \\sqrt{P_{\\text{RC}}(f)}$.',
      '<b>Bộ lọc phù hợp (Matched Filter):</b> $h(t) = s(T - t)$, đỉnh $y_s(T) = E_s = \\int_0^T s^2(t)dt$, nhiễu $\\sigma_n^2 = \\frac{N_0}{2}E_s$, cực đại $\\text{SNR}_{\\max} = \\frac{2E_s}{N_0}$.',
      '<b>Điều chế $M$-PAM ($\\pm d, \\pm 3d,\\dots$):</b> $E_s = \\frac{M^2 - 1}{3}d^2$, $P_s = \\frac{2(M - 1)}{M}Q\\!\\left(\\sqrt{\\frac{6\\log_2 M}{M^2 - 1}\\frac{E_b}{N_0}}\\right)$.',
    ],
  },
  {
    slideId: '3',
    title: 'Không gian Tín hiệu, Gram–Schmidt, MAP/ML & Chòm sao 2D',
    items: [
      '<b>Biểu diễn trực chuẩn ($N \\le M$):</b> $s_{mj} = \\int_0^T s_m(t)\\phi_j(t)dt$; $E_m = \\|\\mathbf{s}_m\\|^2$; $d_{ik} = \\|\\mathbf{s}_i - \\mathbf{s}_k\\|$.',
      '<b>Gram–Schmidt:</b> $\\phi_1 = \\frac{s_1}{\\|s_1\\|}$; $g_k = s_k - \\sum_{j=1}^{k-1}\\langle s_k, \\phi_j\\rangle\\phi_j$, $\\phi_k = \\frac{g_k}{\\|g_k\\|}$ (nếu $g_k = 0$ thì bỏ qua).',
      '<b>Quyết định MAP &amp; ML:</b> $\\hat{m}_{\\text{MAP}} = \\arg\\max_i\\big(\\mathbf{r}^T\\mathbf{s}_i - \\frac{1}{2}E_i + \\frac{N_0}{2}\\ln P_i\\big)$; $\\hat{m}_{\\text{ML}} = \\arg\\min_i\\|\\mathbf{r}-\\mathbf{s}_i\\|^2 = \\arg\\max_i\\big(\\mathbf{r}^T\\mathbf{s}_i - \\frac{1}{2}E_i\\big)$.',
      '<b>BPSK/QPSK vs. BFSK:</b> $P_{b,\\text{BPSK}} = P_{b,\\text{QPSK}} = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$ ($d=2\\sqrt{E_b}$); BFSK kết hợp $P_b = Q\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$ (kém $3\\text{ dB}$); BFSK không kết hợp $P_b = \\frac{1}{2}e^{-E_b/(2N_0)}$.',
      '<b>Quay &amp; Tịnh tiến $\\mathbf{s}\' = R\\mathbf{s} + \\mathbf{c}$:</b> $d_{\\min}\' = d_{\\min}$; nếu $\\bar{\\mathbf{s}} = \\mathbf{0}$ thì $E_s\' = E_s + \\|\\mathbf{c}\\|^2$.',
    ],
  },
  {
    slideId: '4',
    title: 'Kênh Fading (Phần 1): Đa đường, Doppler & 4 Chế độ Fading',
    items: [
      '<b>Dịch tần Doppler &amp; Thời gian kết hợp:</b> $f_d = \\frac{v f_c}{c}$ ($v$ đổi ra $\\text{m/s}$!), trải Doppler $B_D = 2f_d$, $T_c \\approx \\frac{0.423}{f_d}$ (hoặc $\\frac{9}{16\\pi f_d}$).',
      '<b>Trải trễ RMS &amp; Băng thông kết hợp:</b> $\\sigma_\\tau = \\sqrt{\\overline{\\tau^2} - (\\bar{\\tau})^2}$ (nhớ đổi $P_i$ ra tuyến tính!), $B_{c,0.5} \\approx \\frac{1}{5\\sigma_\\tau}$.',
      '<b>Phẳng vs. Chọn lọc tần số:</b> $T_s \\gg \\sigma_\\tau$ ($B_s \\ll B_c$) $\\to$ Phẳng (không ISI); $T_s \\lesssim \\sigma_\\tau$ ($B_s \\gtrsim B_c$) $\\to$ Chọn lọc tần số (ISI nặng).',
      '<b>Chậm vs. Nhanh:</b> $T_s \\ll T_c$ ($B_s \\gg f_d$) $\\to$ Fading chậm; $T_s \\gtrsim T_c$ ($B_s \\lesssim f_d$) $\\to$ Fading nhanh.',
      '<b>BER BPSK trên kênh Rayleigh phẳng:</b> $\\bar{P}_b = \\frac{1}{2}\\left(1 - \\sqrt{\\frac{\\bar{\\gamma}_b}{1+\\bar{\\gamma}_b}}\\right) \\approx \\frac{1}{4\\bar{\\gamma}_b}$ (ở $\\bar{\\gamma}_b \\gg 1$).',
    ],
  },
  {
    slideId: '5',
    title: 'Kênh Fading (Phần 2): Phân tập MRC/RAKE, Alamouti & CP-OFDM',
    items: [
      '<b>Phân tập thu $L$ nhánh:</b> Selection Combining $\\bar{\\gamma}_{\\text{SC}} = \\bar{\\gamma}\\sum_{i=1}^L \\frac{1}{i}$, $P_{\\text{out,SC}} = (1 - e^{-\\gamma_{\\text{th}}/\\bar{\\gamma}})^L$; MRC tối ưu $\\gamma_{\\text{MRC}} = \\sum_{i=1}^L \\gamma_i$, $\\bar{P}_b \\approx \\binom{2L-1}{L}(4\\bar{\\gamma}_b)^{-L}$.',
      '<b>Máy thu RAKE &amp; Alamouti $2\\times 1$:</b> RAKE phân giải tia trễ cách nhau $\\ge 1/W$; Alamouti phát $\\begin{bmatrix}s_1 & s_2 \\\\ -s_2^* & s_1^*\\end{bmatrix}$ đạt bậc phân tập phát $L = 2$ không cần CSI.',
      '<b>Tham số CP-OFDM:</b> $\\Delta f = \\frac{1}{T_{\\text{sym}}} = \\frac{B}{N}$, $T_{\\text{total}} = T_{\\text{sym}} + T_{\\text{CP}}$ với điều kiện khử ISI/ICI: $T_{\\text{CP}} \\ge \\tau_{\\max}$.',
      '<b>Tốc độ bit &amp; Cân bằng 1-tap OFDM:</b> $R_b = \\frac{N_{\\text{data}}(\\log_2 M)R_c}{T_{\\text{sym}} + T_{\\text{CP}}}$; qua FFT tích chập vòng thành $Y[k] = H[k]X[k] + W[k] \\implies \\hat{X}[k] = Y[k]/H[k]$.',
    ],
  },
  {
    slideId: '6',
    title: 'Các Kỹ thuật Đa truy nhập: FDMA, TDMA, CDMA, OFDMA & NOMA',
    items: [
      '<b>FDMA &amp; TDMA:</b> $N_{\\text{ch}} = \\lfloor (B_t - 2B_{\\text{guard,edge}})/B_c \\rfloor$; tổng kênh FDMA/TDMA $= N_{\\text{ch}} \\times K_{\\text{slots}}$ (GSM: $200\\text{ kHz}$, $8$ khe/khung $4.615\\text{ ms}$).',
      '<b>CDMA / WCDMA:</b> Tái sử dụng tần số $N = 1$; đường lên $K$ user đồng công suất: $\\frac{E_b}{I_0} \\approx \\frac{G_p}{\\nu(K - 1)}$; bắt buộc điều khiển công suất nhanh chống Near–Far.',
      '<b>4G LTE:</b> Downlink dùng <b>OFDMA</b>; Uplink dùng <b>SC-FDMA</b> (thêm khối $M$-DFT trước $N$-IFFT) để giảm PAPR tiết kiệm pin di động.',
      '<b>Power-Domain NOMA:</b> Cấp công suất lớn hơn cho user kênh yếu ($P_{\\text{yếu}} > P_{\\text{mạnh}}$); user mạnh dùng <b>SIC</b> giải mã tín hiệu user yếu trước, trừ đi rồi mới giải mã tín hiệu của mình.',
    ],
  },
  {
    slideId: '7',
    title: 'Kỹ thuật Trải phổ: Chuỗi m-sequence, DSSS & FHSS',
    items: [
      '<b>Chuỗi PN m-sequence ($m$ ô nhớ LFSR):</b> Chu kỳ cực đại $L = 2^m - 1$ chip ($2^{m-1}$ bit <code>1</code>, $2^{m-1}-1$ bit <code>0</code>, tự tương quan $L$ và $-1$).',
      '<b>Độ lợi xử lý DSSS:</b> $G_p = N = \\frac{R_c}{R_b} = \\frac{T_b}{T_c} = \\frac{B_{ss}}{B}$, $G_{p,\\text{dB}} = 10\\log_{10}(R_c/R_b)$.',
      '<b>Biên độ chống phá sóng:</b> $M_{j,\\text{dB}} = (J/S)_{\\max,\\text{dB}} = G_{p,\\text{dB}} - (E_b/I_0)_{\\text{req,dB}} - L_{\\text{sys,dB}}$ (Lưu ý: DSSS <b>không</b> giảm BER trước AWGN trắng!).',
      '<b>Trải phổ nhảy tần FHSS:</b> Slow FHSS khi $T_h \\ge T_s$ ($R_h \\le R_s$, nhiều ký hiệu/hop); Fast FHSS khi $T_h < T_s$ ($R_h > R_s$, 1 ký hiệu nhảy qua nhiều tần số).',
    ],
  },
  {
    slideId: '8',
    title: 'Tổng hợp Lớp Vật lý & Cầu nối sang Lý thuyết Mã hóa Kênh',
    items: [
      '<b>Quan hệ Công suất – Năng lượng:</b> $P_r = E_b R_b = E_s R_s$; với mã kênh tốc độ $R_c = k/n$: năng lượng bit mã kênh $E_c = R_c E_b$.',
      '<b>Băng thông Cơ sở vs. Thông dải (QAM/PSK):</b> $B_{\\text{RF}} = 2 B_{\\text{baseband}} = (1 + \\alpha)R_s$.',
      '<b>Ranh giới hiệu suất phổ Shannon:</b> $\\eta = \\frac{R_b}{B_{\\text{RF}}} \\le \\frac{C}{B_{\\text{RF}}} \\implies \\left(\\frac{E_b}{N_0}\\right)_{\\text{Shannon}} = \\frac{2^\\eta - 1}{\\eta}$.',
      '<b>Độ lợi mã hóa (Coding Gain):</b> $G_c(\\text{dB}) = (E_b/N_0)_{\\text{uncoded,dB}} - (E_b/N_0)_{\\text{coded,dB}}$ tại cùng mức BER mục tiêu.',
    ],
  },
  {
    slideId: '9',
    title: 'Nhập môn Mã hóa Kênh: Dung lượng BSC/BEC & Mã Lặp',
    items: [
      '<b>Dung lượng kênh BSC($p$):</b> $C_{\\text{BSC}} = 1 - H_2(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)$ (bằng $0$ tại $p=0.5$, bằng $1$ tại $p=0$ và $p=1$!).',
      '<b>Dung lượng kênh xóa BEC($\\epsilon$):</b> $C_{\\text{BEC}} = 1 - \\epsilon$ (luôn lớn hơn $C_{\\text{BSC}}(p)$ khi $0 < p = \\epsilon \\le 0.5$).',
      '<b>Mã lặp lẻ $(n, 1)$ trên BSC($p$):</b> $R_c = 1/n$, $d_{\\min} = n$, sửa $t = \\frac{n-1}{2}$ lỗi; $P_e = \\sum_{i=t+1}^n \\binom{n}{i}p^i(1-p)^{n-i}$.',
      '<b>Ma trận mã lặp $(n, 1)$:</b> $G_{1\\times n} = [1\\; 1\\dots 1]$, $H_{(n-1)\\times n} = [P^T \\mid I_{n-1}]$ (trên AWGN giữ nguyên $E_b$, mã lặp có $R_c d_{\\min} = 1 \\to 0\\text{ dB}$).',
    ],
  },
  {
    slideId: '10',
    title: 'Mã Khối Tuyến tính (n, k): Ma trận G, H, Syndrome & Hamming',
    items: [
      '<b>Cặp ma trận hệ thống:</b> $G_{k\\times n} = [I_k \\mid P] \\iff H_{(n-k)\\times n} = [P^T \\mid I_{n-k}]$, thỏa $G \\cdot H^T = \\mathbf{0} \\pmod 2$, $\\mathbf{c} = \\mathbf{u}\\cdot G$.',
      '<b>Khoảng cách &amp; Năng lực sửa lỗi:</b> $d_{\\min} = \\min_{\\mathbf{c}\\ne\\mathbf{0}} w(\\mathbf{c})$; phát hiện $s = d_{\\min} - 1$ lỗi; sửa $t = \\lfloor(d_{\\min} - 1)/2\\rfloor$ lỗi.',
      '<b>Biên Hamming (điều kiện cần):</b> $2^{n-k} \\ge \\sum_{i=0}^t \\binom{n}{i}$ (đạt dấu "$=$" gọi là Mã hoàn hảo).',
      '<b>Giải mã Hội chứng (Syndrome):</b> $\\mathbf{s} = \\mathbf{r}\\cdot H^T = \\mathbf{e}\\cdot H^T \\pmod 2$; lỗi đơn tại vị trí $i \\iff \\mathbf{s}^T$ trùng cột thứ $i$ của $H$, sửa $\\hat{\\mathbf{c}} = \\mathbf{r} \\oplus \\hat{\\mathbf{e}}$.',
      '<b>Họ mã Hamming ($m \\ge 2$):</b> $(n, k) = (2^m - 1,\\; 2^m - 1 - m)$, $d_{\\min} = 3, t = 1$ (gặp 2 lỗi sẽ sửa nhầm thành 3 lỗi!).',
    ],
  },
  {
    slideId: '11',
    title: 'Mã Vòng (Cyclic Codes), LFSR, CRC & Mã Reed–Solomon',
    items: [
      '<b>Đa thức sinh &amp; kiểm tra:</b> $\\deg g(X) = n - k$, $\\deg h(X) = k$, bắt buộc $g(X)\\cdot h(X) = X^n + 1 \\pmod 2$. (Nhớ $X^7+1 = (1+X)(1+X+X^3)(1+X^2+X^3)$).',
      '<b>Mã hóa vòng hệ thống:</b> $r(X) = [X^{n-k}u(X)] \\bmod g(X) \\implies c(X) = r(X) + X^{n-k}u(X)$.',
      '<b>Đa thức hội chứng &amp; CRC bậc $r$:</b> $s(X) = v(X) \\bmod g(X) = e(X) \\bmod g(X)$; CRC bắt $100\\%$ mọi chùm lỗi dài $\\le r$ bit (lỗi chỉ lọt khi $g(X) \\mid e(X)$).',
      '<b>Mã phi nhị phân Reed–Solomon $\\text{RS}(n, k)$ trên $\\text{GF}(2^m)$:</b> $n = 2^m - 1$ symbols ($m$ bit/symbol), $n - k = 2t \\implies t = \\frac{n-k}{2}$ symbols, đạt MDS $d_{\\min} = n - k + 1 = 2t + 1$; sửa chắc chắn mọi chùm bit dài $(t-1)m + 1$ (tối đa $tm$ bit).',
    ],
  },
  {
    slideId: '12',
    title: 'Mã Xoắn (Convolutional Codes), Lưới Trellis & Giải mã Viterbi',
    items: [
      '<b>Tham số $(n, 1, K)$:</b> Số ô nhớ $M = K - 1 \\implies$ số trạng thái Trellis $= 2^M = 2^{K-1}$ (bản tin $L$ bit có bit đuôi xuất ra $N = n(L + M)$ bit, $R_{\\text{eff}} = \\frac{L}{n(L+M)}$).',
      '<b>Nhân đa thức miền trễ $D$:</b> $c^{(i)}(D) = u(D)\\cdot g^{(i)}(D) \\pmod 2$ (tự động bao hàm $M$ nhịp bit đuôi).',
      '<b>Giải mã Viterbi (MLSE):</b> Chu trình ACS (Add – Compare – Select) giữ 1 Survivor Path tại mỗi nút; Hard dùng khoảng cách Hamming, Soft dùng khoảng cách Euclid (lợi hơn $\\approx 3\\text{ dB}$).',
      '<b>Hàm truyền $T(D)$ &amp; Độ lợi tiệm cận:</b> Bậc nhỏ nhất của $D$ trong $T(D)$ là $d_{\\text{free}}$ ($t = \\lfloor(d_{\\text{free}}-1)/2\\rfloor$); $G_{a,\\text{Soft}} = 10\\log_{10}(R_c d_{\\text{free}})\\text{ dB}$, $G_{a,\\text{Hard}} \\approx 10\\log_{10}\\!\\left(\\frac{R_c d_{\\text{free}}}{2}\\right)\\text{ dB}$.',
    ],
  },
  {
    slideId: '13',
    title: 'Điều chế Mã hóa Lưới (TCM — Ungerboeck)',
    items: [
      '<b>Triết lý TCM:</b> Mở rộng gấp đôi số điểm chòm sao ($2^k \\to 2^{k+1}$, VD QPSK $\\to$ 8-PSK) + mã xoắn tốc độ $\\frac{k}{k+1}$ + Set Partitioning $\\implies$ đạt $+3\\div 6\\text{ dB}$ mà <b>KHÔNG TĂNG BĂNG THÔNG</b>!',
      '<b>Phân hoạch 8-PSK ($E_s = 1$):</b> $d_0^2 = 2 - \\sqrt{2} \\approx 0.586 < d_1^2 = 2 < d_2^2 = 4$ (tham chiếu QPSK $d_{\\text{ref}}^2 = 2$).',
      '<b>Phân hoạch lưới vuông QAM:</b> Mỗi bước chia đôi tăng bình phương khoảng cách Euclid gấp $2$ lần: $d_m^2 = 2^m d_0^2$.',
      '<b>Độ lợi mã hóa tiệm cận TCM (bắt buộc giải mã Soft Viterbi Euclid):</b> $G_{a,\\text{TCM}} = 10\\log_{10}\\!\\left(\\frac{d_{\\text{free,coded}}^2 / E_{s,\\text{coded}}}{d_{\\text{ref,uncoded}}^2 / E_{s,\\text{uncoded}}}\\right)\\text{ dB}$ (8-PSK TCM 4 TT $\\to 3.01\\text{ dB}$, 8 TT $\\to 3.60\\text{ dB}$).',
    ],
  },
];

export const TOP_15_TRAPS = [
  {
    num: 1,
    slideRef: 'Slide 1, 2, 3',
    title: 'Bẫy Mật độ Phổ Tạp âm Một phía N_0 vs. Hai phía N_0 / 2 (Mất điểm nhiều nhất!)',
    ruleHtml:
      'Trong mọi công thức $C = B\\log_2(1 + \\frac{P}{N_0 B})$, $\\text{SNR}_{\\max} = \\frac{2E_s}{N_0}$ và $P_b = Q(\\sqrt{\\frac{2E_b}{N_0}})$, chữ $N_0$ là mật độ <b>một phía</b>! Nếu đề viết <i>"mật độ phổ công suất tạp âm hai phía $S_n(f) = 10^{-7}\\text{ W/Hz}$"</i> thì đó là $\\frac{N_0}{2} = 10^{-7} \\implies$ bắt buộc nhân đôi $N_0 = 2 \\times 10^{-7}\\text{ W/Hz}$!',
  },
  {
    num: 2,
    slideRef: 'Slide 1',
    title: 'Bẫy Băng thông Vô hạn B → ∞ và Vị trí Bộ lọc Chống chồng phổ',
    ruleHtml:
      'Khi $B \\to \\infty$ với công suất $P$ hữu hạn, dung lượng kênh <b>KHÔNG tiến ra vô cùng</b> mà bị chặn cứng bởi $C_\\infty = 1.443\\,P/N_0$ (với ngưỡng $E_b/N_0 \\ge -1.59\\text{ dB}$). Và bộ lọc chống chồng phổ (Anti-aliasing LPF) bắt buộc phải đặt <b>TRƯỚC</b> bộ lấy mẫu ở phía phát, đặt ở phía thu sau PCM là vô tác dụng!',
  },
  {
    num: 3,
    slideRef: 'Slide 2',
    title: 'Bẫy Băng cơ sở (Baseband) vs. Thông dải (Passband) chênh nhau hệ số 2',
    ruleHtml:
      'Với điều chế băng cơ sở ($M$-PAM): $B_{\\text{baseband}} = \\frac{1+\\alpha}{2}R_s$. Nhưng khi dịch lên sóng mang thông dải hai biên ($M$-PSK, $M$-QAM): phổ âm và phổ dương đều hiện hữu quanh $f_c$ nên $B_{\\text{RF}} = 2 B_{\\text{baseband}} = (1 + \\alpha)R_s$! Đọc sót một chữ "thông dải" là sai gấp đôi băng thông!',
  },
  {
    num: 4,
    slideRef: 'Slide 2',
    title: 'Bẫy Bộ lọc SRRC đơn lẻ & Bộ cân bằng Zero-Forcing (ZF)',
    ruleHtml:
      'Một bộ lọc căn Cosin nâng (SRRC) đứng một mình <b>CÓ gây ISI</b>; chỉ khi ghép nối tiếp SRRC phát $\\times$ SRRC thu mới tạo thành phổ Raised-Cosine không ISI! Còn bộ cân bằng ZF ($1/H_C(f)$) xóa được ISI nhưng gây <b>khuếch đại tạp âm dữ dội</b> tại các hố suy hao phổ của kênh.',
  },
  {
    num: 5,
    slideRef: 'Slide 2 & 3',
    title: 'Bẫy Hình dạng Xung trong Matched Filter & Số lượng Bộ tương quan',
    ruleHtml:
      '$\\text{SNR}_{\\max} = 2E_s/N_0$ ở lối ra bộ lọc phù hợp tại $t = T$ <b>chỉ phụ thuộc tổng năng lượng $E_s$</b>, hoàn toàn không phụ thuộc biên độ đỉnh hay hình dạng xung. Và máy thu không gian tín hiệu chỉ cần <b>$N \\le M$ bộ tương quan</b> (16-QAM có $M=16$ nhưng chỉ cần $N=2$ bộ tương quan $I, Q$!).',
  },
  {
    num: 6,
    slideRef: 'Slide 3',
    title: 'Bẫy Chuẩn hóa Gram–Schmidt & Dấu Ma trận Quay ±45°',
    ruleHtml:
      'Ở bước $k$ của Gram–Schmidt, phải chia chuẩn hóa cho độ dài véc-tơ <b>phần dư $\\|g_k\\|$</b> chứ không phải $\\|s_k\\|$; nếu $g_k = 0$ thì không sinh thêm trục mới ($N < M$). Khi quay chòm sao $45^\\circ$, luôn lấy điểm $(1,0)^T$ nhân thử để kiểm tra chiều CW (xuống góc IV) hay CCW (lên góc I)!',
  },
  {
    num: 7,
    slideRef: 'Slide 4',
    title: 'Bẫy Đổi đơn vị Vận tốc km/h và Cộng trực tiếp số dB trong Trải trễ RMS',
    ruleHtml:
      'Tính Doppler $f_d = \\frac{v f_c}{3\\cdot 10^8}$ bắt buộc chia vận tốc $\\text{km/h}$ cho $\\mathbf{3.6}$ ra $\\text{m/s}$! Khi tính trải trễ $\\bar{\\tau}, \\sigma_\\tau$ từ hồ sơ đa đường cho theo dB ($0\\text{ dB}, -10\\text{ dB}\\dots$), bắt buộc đổi sang công suất tuyến tính $p_i = 10^{P_i/10}$ rồi mới nhân trọng số!',
  },
  {
    num: 8,
    slideRef: 'Slide 5 & 6',
    title: 'Bẫy Vai trò Tiền tố lặp CP trong OFDM & Chiều UL/DL của SC-FDMA, NOMA',
    ruleHtml:
      'CP không chỉ chặn ISI khối trước mà quan trọng hơn là biến tích chập tuyến tính thành <b>tích chập vòng</b> để khử ICI và cân bằng 1-tap. Trong 4G LTE: <b>OFDMA</b> dùng cho Downlink, <b>SC-FDMA</b> (giảm PAPR) dùng cho Uplink. Trong NOMA: phải cấp <b>công suất LỚN HƠN cho user yếu</b> và user mạnh chạy SIC giải mã user yếu trước!',
  },
  {
    num: 9,
    slideRef: 'Slide 7',
    title: 'Bẫy Trải phổ DSSS trước AWGN & Chu kỳ Chuỗi m-sequence',
    ruleHtml:
      'Trải phổ DSSS <b>KHÔNG HỀ làm giảm BER</b> của BPSK trên kênh tạp âm trắng AWGN thuần túy (nó chỉ đè bẹp nhiễu băng hẹp / phá sóng đi $G_p$ lần và phân giải đa đường). Chu kỳ m-sequence của thanh ghi $m$ tầng là <b>$2^m - 1$</b> (không phải $2^m$ vì trạng thái toàn <code>0</code> bị khóa chết).',
  },
  {
    num: 10,
    slideRef: 'Slide 9',
    title: 'Bẫy Dung lượng Kênh BSC tại p = 1.0 vs. p = 0.5',
    ruleHtml:
      'Khi kênh BSC đảo sạch mọi bit ($p = 1.0$), dung lượng kênh bằng <b>$C_{\\text{BSC}}(1) = 1\\text{ bit}$</b> (chỉ cần đảo ngược lại là đúng hết!), tuyệt đối không phải bằng $0$! Dung lượng kênh BSC chỉ bằng $0$ tại điểm mù hoàn toàn $p = 0.5$.',
  },
  {
    num: 11,
    slideRef: 'Slide 10',
    title: 'Bẫy Công thức Sửa lỗi t khi d_min Chẵn & Vị trí Ma trận Đơn vị trong G, H',
    ruleHtml:
      'Nếu $d_{\\min} = 4$ thì phát hiện $s = d_{\\min} - 1 = 3$ lỗi, nhưng chỉ sửa chắc chắn được $t = \\lfloor(4 - 1)/2\\rfloor = \\mathbf{1\\text{ lỗi}}$ (muốn sửa 2 lỗi cần $d_{\\min} \\ge 5$!). Và sau khi suy ra $H$ từ $G$, luôn nhân kiểm tra $G \\cdot H^T \\equiv \\mathbf{0} \\pmod 2$ để tránh nhầm quy ước $[I_k \\mid P]$ với $[P \\mid I_k]$.',
  },
  {
    num: 12,
    slideRef: 'Slide 10',
    title: 'Bẫy "Sai 2 Bit" cực hiểm của Mã Hoàn hảo Hamming (7, 4)',
    ruleHtml:
      'Ở chế độ giải mã sửa lỗi Syndrome, nếu kênh làm sai <b>2 bit</b> trên từ mã Hamming $(7, 4)$, hội chứng $\\mathbf{s} = \\mathbf{h}_i \\oplus \\mathbf{h}_j \\ne \\mathbf{0}$ luôn trùng với một cột thứ ba $\\mathbf{h}_l$ của $H$ $\\implies$ máy thu <b>sửa nhầm</b> làm đảo thêm bit $l$, biến lỗi 2 bit thành từ mã sai 3 bit chứ không phát hiện được lỗi kép!',
  },
  {
    num: 13,
    slideRef: 'Slide 11',
    title: 'Bẫy Hội chứng Đa thức s(X) = 0 trong Mã Vòng / CRC & Ký hiệu Reed–Solomon',
    ruleHtml:
      '$s(X) = v(X) \\bmod g(X) = 0$ <b>chưa chắc 100% không có lỗi</b>: nếu đa thức lỗi $e(X) \\ne 0$ chia hết cho $g(X)$ (tức $e(X)$ trùng một từ mã hợp lệ) thì $s(X)$ vẫn bằng $0$ (lỗi bị lọt!). Với Reed–Solomon $\\text{RS}(n, k)$: $n, k, t = (n-k)/2$ đều tính theo <b>ký hiệu $m$-bit (symbols)</b>, không phải số bit đơn lẻ!',
  },
  {
    num: 14,
    slideRef: 'Slide 12',
    title: 'Bẫy Số Trạng thái Trellis (2^{K-1} chứ không phải 2^K!) & Bit Đuôi Mã Xoắn',
    ruleHtml:
      'Bộ mã xoắn $(n, 1, K)$ có véc-tơ sinh dài $K$ phần tử thì chỉ có <b>$M = K - 1$ ô nhớ trễ</b>, nên số trạng thái Trellis là <b>$2^M = 2^{K-1}$</b> (ví dụ $g=(1,1,1)$ có $K=3, M=2 \\implies 4$ trạng thái, không phải $8$!). Và tổng số bit xuất ra khi có chèn $M$ bit đuôi <code>0</code> là $n(L + M)$.',
  },
  {
    num: 15,
    slideRef: 'Slide 13',
    title: 'Bẫy Khoảng cách và Băng thông trong Điều chế Mã hóa Lưới (TCM)',
    ruleHtml:
      'TCM của Ungerboeck mở rộng số điểm chòm sao ($4$-PSK $\\to 8$-PSK) ở cùng tốc độ ký hiệu $R_s$ nên <b>KHÔNG TĂNG BĂNG THÔNG một Hz nào</b>; đồng thời bắt buộc phải thiết kế phân hoạch và giải mã Soft Viterbi theo <b>khoảng cách hình học Euclid</b> (tuyệt đối không dùng khoảng cách Hamming!).',
  },
];

export const Q_FUNCTION_TABLE = [
  { pb: '$10^{-1}$', x: '1.282', ebn0Lin: '0.822', ebn0Db: '-0.85 dB', bfskDb: '2.16 dB' },
  { pb: '$10^{-2}$', x: '2.326', ebn0Lin: '2.705', ebn0Db: '4.32 dB', bfskDb: '7.33 dB' },
  { pb: '$1.35 \\times 10^{-3}$', x: '3.000', ebn0Lin: '4.500', ebn0Db: '6.53 dB', bfskDb: '9.54 dB' },
  { pb: '$10^{-3}$', x: '3.090', ebn0Lin: '4.774', ebn0Db: '6.79 dB', bfskDb: '9.80 dB' },
  { pb: '$10^{-4}$', x: '3.719', ebn0Lin: '6.915', ebn0Db: '8.40 dB', bfskDb: '11.41 dB' },
  { pb: '$10^{-5}$', x: '4.265', ebn0Lin: '9.095', ebn0Db: '9.59 dB', bfskDb: '12.60 dB' },
  { pb: '$10^{-6}$', x: '4.753', ebn0Lin: '11.296', ebn0Db: '10.53 dB', bfskDb: '13.54 dB' },
  { pb: '$10^{-7}$', x: '5.199', ebn0Lin: '13.515', ebn0Db: '11.31 dB', bfskDb: '14.32 dB' },
];
