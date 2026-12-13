export const SLIDES_04_08 = [
  {
    id: '4',
    shortTitle: 'Kênh Fading (P1): Đa đường, Doppler & 4 Chế độ',
    title: 'Truyền dẫn qua Kênh Fading (Phần 1): Mô hình Đa đường, Dịch Doppler & 4 Chế độ Fading',
    enTitle: '4. Digital Transmission through fading channel (Part 1)',
    slidePages: '35 trang',
    proakisRef: 'Proakis & Salehi — Ch. 14 (§14.1 – §14.2)',
    topics: [
      {
        id: '4-1',
        code: '4.1',
        title: 'Vật lý Lan truyền Vô tuyến: Large-Scale vs. Small-Scale Multipath',
        slideRef: 'Slide 4, tr. 3–14',
        proakisRef: 'Ch. 14 (§14.1)',
        lead:
          'Trong môi trường vô tuyến di động, tín hiệu không chỉ chịu suy giảm công suất trung bình theo khoảng cách và bóng râm tòa nhà (Large-Scale), mà còn bị giao thoa cộng/trừ pha dữ dội chỉ sau mỗi nửa bước sóng di chuyển ($\\lambda/2 \\approx$ vài cm) do hàng chục tia phản xạ, nhiễu xạ, tán xạ đập tới anten thu (Small-Scale Multipath).',
        terms: [
          { term: 'Path Loss', vi: 'Suy hao đường truyền', def: 'Sự suy giảm công suất trung bình theo lũy thừa khoảng cách $P_r \\propto d^{-n}$ ($n = 2$ không gian tự do, $n = 3..5$ đô thị).' },
          { term: 'Shadowing', vi: 'Che khuất (Fading bóng râm)', def: 'Biến thiên công suất trung bình cục bộ theo phân bố Log-Normal (Gauss trên thang dB) do tòa nhà, đồi núi chắn ngang.' },
          { term: 'Multipath Propagation', vi: 'Lan truyền đa đường', def: 'Nhiều bản sao tín hiệu đến máy thu với biên độ $a_i(t)$, trễ $\\tau_i(t)$ và pha $\\phi_i(t)$ khác nhau, gây giao thoa tăng cường hoặc triệt tiêu sâu (deep fade).' },
          { term: 'LTV Channel h(t, τ)', vi: 'Kênh tuyến tính biến thiên theo thời gian', def: 'Đáp ứng xung $h(t, \\tau) = \\sum_{i} c_i(t)\\,\\delta(\\tau - \\tau_i(t))$ phụ thuộc đồng thời cả trễ $\\tau$ lẫn thời điểm quan sát $t$.' },
        ],
        quickFormulas: [
          { label: 'Công thức Friis không gian tự do & Suy hao mũ $n$', tex: '$P_r(d) = P_t G_t G_r \\left(\\frac{\\lambda}{4\\pi d}\\right)^2, \\quad \\text{PL}(d)_{\\text{dB}} = \\text{PL}(d_0)_{\\text{dB}} + 10n\\log_{10}\\!\\left(\\frac{d}{d_0}\\right) + X_\\sigma$' },
          { label: 'Mô hình kênh đa đường băng cơ sở tương đương', tex: '$h_b(t, \\tau) = \\sum_{i=1}^{L} a_i(t) e^{-j2\\pi f_c \\tau_i(t)} \\delta\\big(\\tau - \\tau_i(t)\\big)$' },
        ],
        examRecipe: [
          'Nhìn hệ số pha $e^{-j2\\pi f_c \\tau_i(t)}$: vì tần số sóng mang $f_c$ cỡ GHz ($10^9\\text{ Hz}$), trễ đường đi $\\tau_i$ chỉ cần thay đổi $1 / (2f_c) \\sim 0.25\\text{ ns}$ (tương đương máy thu nhích đi $\\lambda/2 \\approx 7.5\\text{ cm}$ ở $2\\text{ GHz}$) là pha đã xoay đủ $\\pi$ rad (từ cộng đồng pha sang triệt tiêu ngược pha)! Đó là nguồn gốc vật lý của Small-Scale Fading.',
        ],
        lessonHtml: `
          <h2>1. Phân tách Hai Quy mô Suy hao trên Kênh Vô tuyến Di động</h2>
          <p>Khác với cáp quang hay cáp đồng trục có hàm truyền cố định theo thời gian, kênh vô tuyến di động chịu ba cơ chế vật lý (phản xạ trên mặt phẳng lớn hơn $\\lambda$, nhiễu xạ qua mép sắc tòa nhà, và tán xạ trên tán cây/biển báo nhỏ hơn $\\lambda$), được chia thành hai quy mô rõ rệt:</p>
          <ol>
            <li><b>Fading quy mô lớn (Large-Scale Fading — biến đổi chậm qua hàng chục đến hàng trăm mét):</b>
              <ul>
                <li><b>Tổn hao đường truyền (Path Loss):</b> Suy giảm công suất tất định theo khoảng cách $d^n$ ($n=2$ trong không gian tự do; $n=2.7\\text{–}3.5$ ở đô thị thoáng; $n=4\\text{–}6$ trong tòa nhà kín).</li>
                <li><b>Che khuất (Log-Normal Shadowing):</b> Biến thiên ngẫu nhiên $X_\\sigma \\sim \\mathcal{N}(0, \\sigma_{\\text{dB}}^2)$ quanh đường trung bình Path Loss khi thiết bị di chuyển qua bóng khuất của các khối nhà hoặc địa hình.</li>
              </ul>
            </li>
            <li><b>Fading quy mô nhỏ (Small-Scale Fading — biến đổi cực nhanh trên cự ly cỡ bước sóng $\\lambda$):</b>
              Do sự chồng chập véc-tơ phức của $L$ tia đa đường đến anten thu từ nhiều hướng:
              $$r_b(t) = \\sum_{i=1}^{L} a_i(t)\\,e^{-j2\\pi f_c \\tau_i(t)}\\,s_b\\big(t - \\tau_i(t)\\big) + w(t)$$
              Vì $f_c$ rất lớn, biến thiên nhỏ của $\\tau_i(t)$ làm góc pha $\\theta_i(t) = -2\\pi f_c \\tau_i(t)$ xoay ngẫu nhiên trên $[0, 2\\pi)$, tạo ra các hố suy hao sâu (deep fades) lên tới $-20\\text{ dB} \\div -30\\text{ dB}$!</li>
          </ol>

          <div class="thm-box">
            <div class="thm-head">Mô hình Tapped-Delay Line (TDL) cho kênh băng rộng $W$</div>
            Khi tín hiệu phát có băng thông giới hạn $W$, độ phân giải thời gian tối đa của máy thu là $\\Delta \\tau = 1/W$. Các tia đa đường rơi vào cùng một ô trễ $1/W$ không phân biệt được riêng rẽ mà gộp thành một "vòi" (tap) phức, biến kênh đa đường thành bộ lọc FIR có trọng số biến thiên theo thời gian với bước trễ giữa các tap bằng $1/W$.
          </div>
        `,
      },
      {
        id: '4-2',
        code: '4.2',
        title: 'Trải trễ σ_τ, Băng thông Kết hợp B_c, Dịch Doppler f_d & Ma trận 4 Chế độ Fading',
        slideRef: 'Slide 4, tr. 15–28',
        proakisRef: 'Ch. 14 (§14.1.1 – §14.1.2)',
        lead:
          'Mọi bài toán phân loại kênh Fading trong đề thi UET đều quy về đúng 2 phép so sánh độc lập: (1) So $T_s$ với trải trễ $\\sigma_\\tau$ (hay $B_s$ với $B_c$) để biết kênh Phẳng hay Chọn lọc tần số; và (2) So $T_s$ với thời gian kết hợp $T_c$ (hay $B_s$ với $f_d$) để biết kênh Chậm hay Nhanh!',
        terms: [
          { term: 'RMS Delay Spread σ_τ', vi: 'Độ trải trễ hiệu dụng', def: 'Độ lệch chuẩn của hồ sơ công suất–trễ đa đường (Power Delay Profile), đặc trưng cho độ kéo dài xung do đa đường.' },
          { term: 'Coherence Bandwidth B_c', vi: 'Băng thông kết hợp', def: '$B_c \\approx \\frac{1}{5\\sigma_\\tau}$ (tương quan $0.5$) hoặc $\\frac{1}{50\\sigma_\\tau}$ (tương quan $0.9$) — khoảng tần số mà kênh có đáp ứng biên độ/pha gần như phẳng.' },
          { term: 'Doppler Shift f_d', vi: 'Độ dịch tần Doppler cực đại', def: '$f_d = \\frac{v\\,f_c}{c} = \\frac{v}{\\lambda}$ (với góc tới $\\alpha$ thì $\\Delta f = f_d \\cos\\alpha$).' },
          { term: 'Coherence Time T_c', vi: 'Thời gian kết hợp', def: '$T_c \\approx \\frac{9}{16\\pi f_d} \\approx \\frac{0.18}{f_d}$ (hoặc quy tắc thực hành $T_c \\approx \\frac{0.423}{f_d}$) — khoảng thời gian đáp ứng kênh coi như chưa kịp đổi.' },
        ],
        quickFormulas: [
          { label: 'Độ dịch Doppler cực đại & Thời gian kết hợp', tex: '$f_d = \\frac{v \\cdot f_c}{c}, \\quad T_c \\approx \\frac{0.423}{f_d}\\text{ (hoặc } \\frac{1}{2f_d}\\text{)}$' },
          { label: 'Trải trễ RMS & Băng thông kết hợp', tex: '$\\bar{\\tau} = \\frac{\\sum P_i \\tau_i}{\\sum P_i}, \\quad \\sigma_\\tau = \\sqrt{\\overline{\\tau^2} - (\\bar{\\tau})^2}, \\quad B_c \\approx \\frac{1}{5\\sigma_\\tau}$' },
          { label: 'Tiêu chuẩn 4 chế độ Fading', tex: 'Flat: $T_s \\gg \\sigma_\\tau$ ($B_s \\ll B_c$) · Freq-Sel: $T_s \\lesssim \\sigma_\\tau$ ($B_s \\gtrsim B_c$) · Slow: $T_s \\ll T_c$ · Fast: $T_s \\gtrsim T_c$' },
        ],
        examRecipe: [
          '<b>Cẩn thận đổi đơn vị vận tốc:</b> Đề luôn cho vận tốc xe $v$ theo $\\text{km/h}$ $\\implies$ bắt buộc chia $3.6$ để đổi ra $\\text{m/s}$ trước khi thay vào $f_d = \\frac{v f_c}{3\\times 10^8}$! (Ví dụ $v = 108\\text{ km/h} = 30\\text{ m/s}$).',
          'Nhớ tính độc lập: Một kênh truyền tốc độ rất cao trên đường cao tốc có thể vừa là <b>Chọn lọc tần số + Fading chậm</b> (phổ biến nhất trong 4G/5G/Wi-Fi vì $T_s$ cỡ ns–$\\mu$s rất nhỏ so với $T_c$ cỡ ms, nhưng lại xấp xỉ $\\sigma_\\tau$ cỡ $\\mu$s!).',
        ],
        lessonHtml: `
          <h2>1. Cặp Đối ngẫu số 1: Trải trễ Đa đường $\\sigma_\\tau \\longleftrightarrow$ Băng thông Kết hợp $B_c$</h2>
          <p>Khi phát một xung hẹp qua kênh đa đường có các tia trễ $\\{\\tau_i\\}$ với công suất trung bình $\\{P_i\\}$, xung thu bị giãn rộng ra một khoảng cỡ độ trải trễ cực đại $\\tau_{\\max}$ (hoặc chính xác hơn là độ trải trễ hiệu dụng $\\sigma_\\tau$). Trong miền tần số, đáp ứng kênh $H(f, t)$ chỉ giữ tương quan trên một khoảng gọi là <b>Băng thông kết hợp $B_c \\propto 1/\\sigma_\\tau$</b>:</p>
          <ul>
            <li><b>Fading phẳng (Flat Fading)</b> khi $B_s \\ll B_c \\iff T_s \\gg \\sigma_\\tau$: Mọi tần số trong phổ tín hiệu chịu cùng một hệ số khuếch đại phức $h(t)$. Dạng xung được bảo toàn, <b>không gây ISI</b> (nhưng vẫn có nguy cơ toàn bộ băng tín hiệu rơi xuống hố deep fade cùng lúc!).</li>
            <li><b>Fading chọn lọc tần số (Frequency-Selective Fading)</b> khi $B_s \\gtrsim B_c \\iff T_s \\lesssim \\sigma_\\tau$: Các phần khác nhau của phổ tín hiệu bị suy hao/lệch pha khác hẳn nhau; trong miền thời gian đuôi đa đường tràn qua nhiều ký hiệu gây <b>ISI nghiêm trọng</b> (đòi hỏi Equalizer, RAKE hoặc OFDM).</li>
          </ul>

          <h2>2. Cặp Đối ngẫu số 2: Trải phổ Doppler $B_D = 2f_d \\longleftrightarrow$ Thời gian Kết hợp $T_c$</h2>
          <p>Khi máy di động chạy với vận tốc $v$ hợp góc $\\alpha$ với hướng sóng tới có tần số sóng mang $f_c$ ($c = 3\\times 10^8\\text{ m/s}$), tần số thu bị dịch một lượng $\\nu = \\frac{v f_c}{c}\\cos\\alpha = f_d \\cos\\alpha \\in [-f_d, +f_d]$. Phổ một vạch đơn sắc $f_c$ bị mở rộng thành phổ hình chữ U (phổ Jakes/Clarke) trên $[f_c - f_d, f_c + f_d]$ có độ rộng $B_D = 2f_d$. Nghịch đảo của $f_d$ xác định <b>Thời gian kết hợp $T_c$</b>:</p>
          <ul>
            <li><b>Fading chậm (Slow Fading)</b> khi $T_s \\ll T_c \\iff B_s \\gg B_D$: Kênh gần như đứng yên trong suốt một (hoặc cả một khung hàng chục) ký hiệu, cho phép dùng Pilot để ước lượng kênh chính xác.</li>
            <li><b>Fading nhanh (Fast Fading)</b> khi $T_s \\gtrsim T_c \\iff B_s \\lesssim B_D$: Biên độ và pha kênh biến động ngay bên trong thời lượng 1 ký hiệu, gây méo Doppler và phá vỡ mạch bám pha.</li>
          </ul>

          <table>
            <thead>
              <tr>
                <th>Ma trận 4 Chế độ Fading</th>
                <th>$T_s \\ll T_c$ ($B_s \\gg f_d$) — Biến đổi chậm</th>
                <th>$T_s \\gtrsim T_c$ ($B_s \\lesssim f_d$) — Biến đổi nhanh</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>$T_s \\gg \\sigma_\\tau$ ($B_s \\ll B_c$)</b><br/><i>Không gây ISI</i></td>
                <td><b>Flat + Slow Fading</b><br/>(Hệ thống băng hẹp tốc độ vừa/thấp)</td>
                <td><b>Flat + Fast Fading</b><br/>(Tốc độ bit cực thấp nhưng di chuyển siêu tốc)</td>
              </tr>
              <tr>
                <td><b>$T_s \\lesssim \\sigma_\\tau$ ($B_s \\gtrsim B_c$)</b><br/><i>Gây ISI nặng</i></td>
                <td><b>Frequency-Selective + Slow Fading</b><br/>(Điển hình nhất: 4G LTE, 5G, Wi-Fi băng rộng)</td>
                <td><b>Frequency-Selective + Fast Fading</b><br/>(Đường sắt cao tốc / V2X băng rộng mmWave)</td>
              </tr>
            </tbody>
          </table>
        `,
      },
      {
        id: '4-3',
        code: '4.3',
        title: 'Thống kê Rayleigh vs. Rician & Sự suy thoái Khốc liệt của BER trong Fading',
        slideRef: 'Slide 4, tr. 29–35',
        proakisRef: 'Ch. 14 (§14.2.1)',
        lead:
          'Trong kênh AWGN, muốn đạt $\\text{BER} = 10^{-5}$ cho BPSK chỉ cần $E_b/N_0 \\approx 9.6\\text{ dB}$; nhưng trên kênh Fading Rayleigh không phân tập, BER chỉ giảm lờ đờ theo hàm nghịch đảo $1/(4\\bar{\\gamma}_b)$ nên phải đốt tới $44\\text{ dB}$ công suất — chênh lệch khủng khiếp hơn $34\\text{ dB}$!',
        terms: [
          { term: 'Rayleigh Fading', vi: 'Fading phân bố Rayleigh', def: 'Đường bao $|h|$ khi chỉ có vô số tia tán xạ NLOS (không có tia nhìn thẳng LOS), pha phân bố đều trên $[0, 2\\pi)$.' },
          { term: 'Rician Fading (K-factor)', vi: 'Fading phân bố Rice & hệ số $K$', def: 'Khi tồn tại 1 tia nhìn thẳng mạnh (LOS) cộng các tia tán xạ. Hệ số $K = P_{\\text{LOS}} / P_{\\text{scatter}}$ ($K=0 \\to$ Rayleigh, $K\\to\\infty \\to$ AWGN).' },
        ],
        quickFormulas: [
          { label: 'Phân bố SNR tức thời $\\gamma_b = |h|^2 E_b/N_0$ trong Rayleigh', tex: '$p(\\gamma_b) = \\frac{1}{\\bar{\\gamma}_b}\\exp\\!\\left(-\\frac{\\gamma_b}{\\bar{\\gamma}_b}\\right), \\quad \\gamma_b \\ge 0$' },
          { label: 'BER trung bình của BPSK trên kênh Rayleigh phẳng', tex: '$\\bar{P}_b = \\frac{1}{2}\\left(1 - \\sqrt{\\frac{\\bar{\\gamma}_b}{1 + \\bar{\\gamma}_b}}\\right) \\xrightarrow{\\bar{\\gamma}_b \\gg 1} \\frac{1}{4\\bar{\\gamma}_b}$' },
        ],
        examRecipe: [
          'Thuộc lòng xấp xỉ vàng ở SNR cao cho BPSK Rayleigh: $\\bar{P}_b \\approx \\frac{1}{4\\bar{\\gamma}_b}$ (với $\\bar{\\gamma}_b$ là tỉ số tuyến tính, <b>không phải số dB</b>!). Ví dụ muốn $\\bar{P}_b = 10^{-3} \\implies \\bar{\\gamma}_b = \\frac{1}{4\\times 10^{-3}} = 250 \\implies 10\\log_{10}(250) \\approx 23.98\\text{ dB}$!',
        ],
        lessonHtml: `
          <h2>1. Phân bố Rayleigh (NLOS) và Phân bố Rician (LOS)</h2>
          <p>Khi số tia tán xạ $L$ đủ lớn mà không có tia nào trội hẳn (môi trường <b>NLOS — Non-Line-of-Sight</b> đô thị dày đặc), theo Định lý Giới hạn Trung tâm, phần thực $h_I$ và phần ảo $h_Q$ của hệ số kênh băng cơ sở $h = h_I + j h_Q$ là hai biến Gauss độc lập $\\mathcal{N}(0, \\sigma^2)$. Khi đó:</p>
          <ul>
            <li><b>Biên độ đường bao $r = |h| = \\sqrt{h_I^2 + h_Q^2}$</b> tuân theo <b>phân bố Rayleigh</b>: $f_R(r) = \\frac{r}{\\sigma^2}e^{-r^2/(2\\sigma^2)}$ ($r \\ge 0$).</li>
            <li><b>Bình phương biên độ $|h|^2$ (và do đó SNR tức thời $\\gamma_b = |h|^2 E_b/N_0$)</b> tuân theo <b>phân bố Mũ (Exponential)</b> với kỳ vọng $\\bar{\\gamma}_b = \\mathbb{E}[|h|^2]\\frac{E_b}{N_0}$.</li>
            <li><b>Nếu có thêm tia nhìn thẳng trực tiếp (LOS — Line-of-Sight):</b> $h_I$ có kỳ vọng khác 0 nên biên độ $|h|$ tuân theo <b>phân bố Rice (Rician)</b> được đặc trưng bởi hệ số Rice $K = \\frac{P_{\\text{LOS}}}{P_{\\text{NLOS}}}$. Khi $K = 0$, Rician suy biến về Rayleigh (tệ nhất); khi $K \\to \\infty$, kênh tiến về kênh AWGN không fading!</li>
          </ul>

          <h2>2. Tại sao BER trong Fading Rayleigh Giảm Chậm Khủng Khiếp?</h2>
          <p>Lấy kỳ vọng xác suất lỗi tức thời $Q(\\sqrt{2\\gamma_b})$ theo hàm mật độ mũ $p(\\gamma_b) = \\frac{1}{\\bar{\\gamma}_b}e^{-\\gamma_b/\\bar{\\gamma}_b}$, tích phân chính xác cho BPSK kết hợp là:</p>
          $$\\bar{P}_{b,\\text{Rayleigh}} = \\int_0^\\infty Q\\!\\left(\\sqrt{2\\gamma_b}\\right)\\frac{1}{\\bar{\\gamma}_b}e^{-\\gamma_b/\\bar{\\gamma}_b}\\,d\\gamma_b = \\frac{1}{2}\\left(1 - \\sqrt{\\frac{\\bar{\\gamma}_b}{1 + \\bar{\\gamma}_b}}\\right)$$
          <p>Khi $\\bar{\\gamma}_b \\gg 1$, khai triển Taylor $(1 + \\bar{\\gamma}_b^{-1})^{-1/2} \\approx 1 - \\frac{1}{2\\bar{\\gamma}_b}$ lập tức cho kết quả nổi tiếng:</p>
          <div class="thm-box">
            <div class="thm-head">Sự đối lập Hàm mũ (AWGN) vs. Nghịch đảo bậc 1 (Rayleigh)</div>
            $$P_{b,\\text{AWGN}} \\sim e^{-\\bar{\\gamma}_b} \\qquad \\text{so với} \\qquad \\bar{P}_{b,\\text{Rayleigh}} \\approx \\frac{1}{4\\bar{\\gamma}_b} = \\left(4\\bar{\\gamma}_b\\right)^{-1}$$
            Trên đồ thị log–log theo dB, đường BER của Rayleigh chỉ có độ dốc bậc $1$ ($10\\text{ dB}$ công suất mới giảm được $10$ lần lỗi!), bởi vì lỗi bit chủ yếu xảy ra vào những khoảnh khắc kênh sập xuống hố fading sâu ($\\gamma_b \\approx 0$), mà xác suất rơi vào hố sâu chỉ giảm theo $1/\\bar{\\gamma}_b$. Muốn bẻ gãy lời nguyền $1/\\bar{\\gamma}_b$ thành $1/\\bar{\\gamma}_b^L$, bắt buộc phải dùng <b>Kỹ thuật Phân tập bậc $L$ (Slide 5)</b>!
          </div>
        `,
      },
    ],
  },
  {
    id: '5',
    shortTitle: 'Kênh Fading (P2): Phân tập, RAKE & CP-OFDM',
    title: 'Truyền dẫn qua Kênh Fading (Phần 2): Phân tập MRC/RAKE, Alamouti & Hệ thống CP-OFDM',
    enTitle: '5. Digital Transmission through fading channel (Part 2)',
    slidePages: '46 trang',
    proakisRef: 'Proakis & Salehi — Ch. 11 (§11.2) & Ch. 14 (§14.4 – §14.6)',
    topics: [
      {
        id: '5-1',
        code: '5.1',
        title: 'Kỹ thuật Phân tập (SC, EGC, MRC), Máy thu RAKE & Mã Alamouti 2×1',
        slideRef: 'Slide 5, tr. 2–8',
        proakisRef: 'Ch. 14 (§14.4 – §14.6)',
        lead:
          'Nếu xác suất 1 nhánh vô tuyến rơi vào hố fading sâu là $p = 0.01$, thì xác suất $L = 4$ nhánh độc lập thống kê CÙNG rơi vào hố sâu một lúc chỉ còn $p^4 = 10^{-8}$! Đó là phép màu của Phân tập (Diversity), đưa độ dốc BER về $\\bar{\\gamma}_b^{-L}$.',
        terms: [
          { term: 'Diversity Order L', vi: 'Bậc phân tập', def: 'Số nhánh kênh độc lập thống kê mang cùng bản tin (theo không gian anten, tần số, thời gian/interleaving, phân cực hoặc đa đường).', },
          { term: 'MRC (Maximal-Ratio Combining)', vi: 'Kết hợp tỉ số cực đại', def: 'Nhân mỗi nhánh $i$ với liên hợp phức kênh $h_i^*$ để đồng pha và ưu tiên nhánh mạnh, đạt tổng $\\gamma_{\\text{MRC}} = \\sum_{i=1}^L \\gamma_i$ tối ưu nhất.' },
          { term: 'RAKE Receiver', vi: 'Máy thu RAKE', def: 'Máy thu CDMA băng rộng dùng nhiều "ngón tay" (fingers) tương quan bám theo từng tia trễ đa đường rồi cộng gộp bằng MRC.' },
          { term: 'Alamouti Space-Time Code', vi: 'Mã không-thời gian Alamouti', def: 'Phát trực giao $[s_1, s_2]$ và $[-s_2^*, s_1^*]$ trên 2 anten phát qua 2 khe thời gian, đạt bậc phân tập phát $L=2$ mà không cần CSI ở máy phát!' },
        ],
        quickFormulas: [
          { label: 'SNR tổng sau kết hợp MRC $L$ nhánh', tex: '$\\gamma_{\\text{MRC}} = \\sum_{i=1}^{L} \\gamma_i \\implies \\bar{\\gamma}_{\\text{MRC}} = L\\,\\bar{\\gamma}$' },
          { label: 'SNR trung bình của Chọn nhánh tốt nhất (Selection Combining)', tex: '$\\gamma_{\\text{SC}} = \\max_{1\\le i\\le L}\\gamma_i \\implies \\bar{\\gamma}_{\\text{SC}} = \\bar{\\gamma}\\sum_{i=1}^L \\frac{1}{i}$' },
          { label: 'BER tiệm cận BPSK Rayleigh với phân tập MRC bậc $L$', tex: '$\\bar{P}_b \\approx \\binom{2L - 1}{L} \\left(\\frac{1}{4\\bar{\\gamma}_b}\\right)^L$' },
        ],
        examRecipe: [
          'Nhớ 3 phương pháp kết hợp ở máy thu xếp theo hiệu năng tăng dần: <b>SC (Selection Combining — chọn 1 nhánh SNR cao nhất) < EGC (Equal-Gain Combining — chỉ chỉnh đồng pha rồi cộng đều) < MRC (Maximal-Ratio Combining — nhân $h_i^*$ tối ưu Cauchy–Schwarz, $\\gamma_{\\text{MRC}} = \\sum \\gamma_i$)</b>.',
          'Bẫy thi: <b>Phân tập không gian (nhiều anten SIMO/MIMO) KHÔNG làm tốn thêm băng thông</b> (khác với phân tập tần số hay lặp thời gian)!',
        ],
        lessonHtml: `
          <h2>1. Các Miền Tạo Phân tập &amp; Ba Bộ Kết hợp Kinh điển (SC, EGC, MRC)</h2>
          <p>Để tạo ra $L$ bản sao chịu fading độc lập, ta có thể khai thác: <b>Phân tập không gian</b> (các anten đặt cách nhau $\\ge \\lambda/2$ ở máy di động hoặc $10\\lambda$ ở trạm gốc — ưu việt nhất vì không tốn thêm băng thông hay thời gian), <b>Phân tập tần số</b> (các sóng mang cách nhau $> B_c$), <b>Phân tập thời gian</b> (xáo trộn bit <i>Interleaving</i> cách nhau $> T_c$), hoặc <b>Phân tập đa đường</b> (máy thu <b>RAKE</b> trong CDMA băng rộng $W \\gg B_c$ phân giải được các tia trễ cách nhau $\\ge 1/W$ và gộp lại).</p>
          <p>Tại máy thu có $L$ nhánh $r_i = h_i s + w_i$ ($i=1,\\dots,L$):</p>
          <ul>
            <li><b>Selection Combining (SC):</b> Chỉ bật nhánh có SNR tức thời lớn nhất $\\gamma_{\\text{SC}} = \\max_i \\gamma_i$. Đơn giản nhất (chỉ cần 1 chuỗi RF) nhưng bỏ phí năng lượng của $L-1$ nhánh còn lại: $\\bar{\\gamma}_{\\text{SC}} = \\bar{\\gamma}(1 + \\frac{1}{2} + \\dots + \\frac{1}{L})$.</li>
            <li><b>Equal-Gain Combining (EGC):</b> Bù pha $e^{-j\\angle h_i}$ cho đồng pha rồi cộng với trọng số bằng nhau $1$.</li>
            <li><b>Maximal-Ratio Combining (MRC — Tối ưu tuyệt đối):</b> Nhân nhánh $i$ với $w_i = h_i^*$ rồi cộng lại: $y = \\sum_{i=1}^L h_i^* r_i = \\left(\\sum_{i=1}^L |h_i|^2\\right)s + \\sum_{i=1}^L h_i^* w_i$. Theo bất đẳng thức Cauchy–Schwarz, SNR đầu ra đạt cực đại bằng đúng <b>tổng đại số SNR của tất cả các nhánh</b>:
              $$\\gamma_{\\text{MRC}} = \\sum_{i=1}^{L} \\gamma_i, \\qquad \\bar{P}_b \\propto \\frac{1}{\\bar{\\gamma}_b^L}$$</li>
          </ul>

          <h2>2. Mã Không-Thời gian Alamouti $2 \\times 1$ (Phân tập Phát không cần CSI)</h2>
          <p>Ở đường xuống (Downlink), trạm gốc dễ lắp 2 anten nhưng điện thoại di động nhỏ gọn khó lắp nhiều anten. Nếu 2 anten phát cùng phát 1 tín hiệu thì chúng tự giao thoa hủy nhau. Năm 1998, Siavash Alamouti thiết kế ma trận phát 2 ký hiệu $(s_1, s_2)$ qua 2 anten trong 2 chu kỳ liên tiếp (giả thiết kênh fading chậm giữ nguyên qua 2 ký hiệu):</p>
          $$\\mathbf{S}_{\\text{Alamouti}} = \\begin{bmatrix} \\text{Khe } t: & s_1 & s_2 \\\\ \\text{Khe } t+T_s: & -s_2^* & s_1^* \\end{bmatrix}$$
          <p>Nhờ hai cột ma trận trực giao hoàn toàn với mọi kênh phức $(h_1, h_2)$, máy thu 1 anten chỉ cần giải ghép tuyến tính đơn giản để tách riêng $\\hat{s}_1, \\hat{s}_2$ với SNR bằng $\\frac{|h_1|^2 + |h_2|^2}{2}\\frac{E_s}{N_0}$ — đạt đúng <b>bậc phân tập $L = 2$</b> (mất $3\\text{ dB}$ so với MRC thu $1\\times 2$ vì tổng công suất phát phải chia đôi cho 2 anten).</p>
        `,
      },
      {
        id: '5-2',
        code: '5.2',
        title: 'Nguyên lý Đa sóng mang Trực giao (OFDM), Điều chế IFFT/FFT & Tốc độ Dữ liệu',
        slideRef: 'Slide 5, tr. 9–28',
        proakisRef: 'Ch. 11 (§11.2.1 – §11.2.2)',
        lead:
          'Thay vì cố truyền một luồng ký hiệu cực ngắn $T_s \\ll \\sigma_\\tau$ trên một sóng mang rộng để rồi hứng chịu ISI khủng khiếp, OFDM chẻ luồng dữ liệu thành $N$ luồng song song tốc độ thấp có chu kỳ kéo dài gấp $N$ lần ($T_{\\text{sym}} = N T_s \\gg \\sigma_\\tau$), biến một kênh chọn lọc tần số thành $N$ kênh con Fading phẳng!',
        terms: [
          { term: 'Orthogonal Subcarriers', vi: 'Các sóng mang con trực giao', def: 'Đặt cách nhau $\\Delta f = 1/T_{\\text{sym}}$ để đỉnh phổ $\\text{sinc}$ của sóng mang con này rơi đúng vào điểm không (null) của mọi sóng mang con khác.' },
          { term: 'IFFT / FFT Transceiver', vi: 'Bộ phát IFFT / Bộ thu FFT', def: 'Thực hiện điều chế và giải điều chế đồng thời $N$ sóng mang con hoàn toàn bằng thuật toán số $\\mathcal{O}(N\\log_2 N)$, không cần $N$ bộ dao động thạch anh!' },
        ],
        quickFormulas: [
          { label: 'Điều kiện trực giao khoảng cách sóng mang con', tex: '$\\Delta f = \\frac{1}{T_{\\text{sym}}} = \\frac{B}{N}\\text{ (Hz)}$' },
          { label: 'Chu kỳ OFDM tổng cộng (gồm tiền tố lặp CP)', tex: '$T_{\\text{total}} = T_{\\text{sym}} + T_{\\text{CP}}$' },
          { label: 'Tốc độ bit dữ liệu hệ thống OFDM ($N_{\\text{data}}$ sóng mang dữ liệu)', tex: '$R_b = \\frac{N_{\\text{data}} \\cdot \\log_2 M \\cdot R_c}{T_{\\text{sym}} + T_{\\text{CP}}}$' },
        ],
        examRecipe: [
          'Trong bài tập tính toán OFDM: nếu đề không nhắc riêng sóng mang pilot/guard và mã kênh thì lấy $N_{\\text{data}} = N$ và $R_c = 1$; còn nếu đề cho rõ chuẩn thực tế (VD Wi-Fi 802.11a có $N=64$ FFT nhưng chỉ dùng $N_{\\text{data}} = 48$ sóng mang dữ liệu, $4$ pilot, $12$ null, mã xoắn $R_c = 3/4$), phải nhân đúng $N_{\\text{data}} \\cdot \\log_2 M \\cdot R_c$ chia cho $T_{\\text{total}}$!',
        ],
        lessonHtml: `
          <h2>1. Từ Ghép kênh Đa sóng mang Cổ điển sang Trực giao Phổ Chồng lấn (OFDM)</h2>
          <p>Trong ghép kênh chia tần cổ điển (FDM), các sóng mang con phải đặt cách xa nhau và chèn dải bảo vệ (guard bands) để lọc tách bằng bộ lọc tương tự, gây lãng phí gần 50% băng thông. <b>OFDM (Orthogonal Frequency-Division Multiplexing)</b> cho phép phổ $\\text{sinc}$ của $N$ sóng mang con <b>chồng lấn khít lên nhau</b> bằng cách chọn bước tần số đúng bằng nghịch đảo thời lượng hữu ích của ký hiệu OFDM:</p>
          $$f_k = f_0 + k\\,\\Delta f, \\quad \\Delta f = \\frac{1}{T_{\\text{sym}}} \\implies \\int_{0}^{T_{\\text{sym}}} e^{j2\\pi f_k t}\\,\\big(e^{j2\\pi f_m t}\\big)^* dt = T_{\\text{sym}}\\,\\delta_{km}$$
          <p>Nhờ điều kiện trực giao tích phân này, tại đúng tần số đỉnh $f_k$ của sóng mang con thứ $k$, phổ của tất cả $N-1$ sóng mang con còn lại đều cắt trục hoành bằng $0$ — tiết kiệm gần một nửa băng thông so với FDM truyền thống!</p>

          <h2>2. Thực thi Số siêu gọn bằng Cặp Biến đổi IFFT (Phát) và FFT (Thu)</h2>
          <p>Lấy mẫu tín hiệu băng cơ sở phát $x(t) = \\frac{1}{N}\\sum_{k=0}^{N-1} X[k] e^{j2\\pi k t / T_{\\text{sym}}}$ tại các thời điểm $t_n = n\\frac{T_{\\text{sym}}}{N}$ ($n = 0, 1, \\dots, N-1$), ta được:</p>
          $$x[n] = \\frac{1}{N}\\sum_{k=0}^{N-1} X[k]\\,e^{j2\\pi k n / N} = \\text{IFFT}_N\\big\\{X[k]\\big\\}$$
          <p>Điều kỳ diệu là toàn bộ dàn $N$ bộ điều chế sóng mang phức ($N = 64, 1024, 4096$ trong Wi-Fi, 4G LTE, 5G NR) được thay thế chỉ bằng <b>1 chip tính IFFT ở máy phát và 1 chip tính FFT ở máy thu</b>!</p>
        `,
      },
      {
        id: '5-3',
        code: '5.3',
        title: 'Tiền tố lặp (Cyclic Prefix), Chứng minh Tích chập Vòng, Cân bằng 1-tap & PAPR/CFO',
        slideRef: 'Slide 5, tr. 29–46',
        proakisRef: 'Ch. 11 (§11.2.3 – §11.2.5)',
        lead:
          'Nếu chỉ chèn khoảng lặng bằng 0 (Zero Guard Interval), ISI giữa hai khối OFDM biến mất nhưng đuôi đa đường làm gãy chu kỳ sin khiến các sóng mang con mất trực giao (gây ICI)! Sao chép đuôi khối lên làm Tiền tố lặp (Cyclic Prefix) giải quyết trọn vẹn cả hai bằng cách biến kênh tuyến tính thành tích chập vòng!',
        terms: [
          { term: 'Cyclic Prefix (CP)', vi: 'Tiền tố lặp / Tiền tố vòng', def: 'Sao chép $N_{\\text{CP}}$ mẫu cuối của khối IFFT đưa lên đầu khối (thời lượng $T_{\\text{CP}} \\ge \\tau_{\\max}$).' },
          { term: 'ICI (Inter-Carrier Interference)', vi: 'Nhiễu xuyên sóng mang con', def: 'Sự phá vỡ tính trực giao làm năng lượng sóng mang con này rò rỉ sang sóng mang con khác (do thiếu CP hoặc lệch tần số CFO/Doppler).' },
          { term: '1-Tap Equalizer', vi: 'Bộ cân bằng 1-tap miền tần số', def: 'Sau FFT, kênh đa đường rút gọn thành phép nhân điểm $Y[k] = H[k]X[k] + W[k] \\implies \\hat{X}[k] = Y[k]/H[k]$.' },
          { term: 'PAPR', vi: 'Tỉ số Công suất Đỉnh trên Trung bình', def: '$\\text{PAPR} = \\max |x(t)|^2 / \\mathbb{E}[|x(t)|^2]$ — rất cao trong OFDM (tới $N$) khi $N$ sóng mang con tình cờ cộng đồng pha.' },
        ],
        quickFormulas: [
          { label: 'Điều kiện độ dài Tiền tố lặp khử sạch ISI & ICI', tex: '$T_{\\text{CP}} \\ge \\tau_{\\max} \\iff N_{\\text{CP}} \\ge L_{\\text{ch}} - 1$' },
          { label: 'Tích chập vòng & Cân bằng 1-tap sau FFT', tex: '$y[n] = h[n] \\circledast x[n] + w[n] \\xrightarrow{\\text{FFT}} Y[k] = H[k]X[k] + W[k]$' },
          { label: 'Hiệu suất sử dụng thời gian/năng lượng do hao phí CP', tex: '$\\eta_{\\text{CP}} = \\frac{T_{\\text{sym}}}{T_{\\text{sym}} + T_{\\text{CP}}} = \\frac{N}{N + N_{\\text{CP}}}$' },
        ],
        examRecipe: [
          '<b>Khi câu tự luận yêu cầu giải thích vai trò của Cyclic Prefix trong OFDM:</b> Phải nêu đủ <b>2 tác dụng</b>: (1) Đóng vai trò khoảng bảo vệ $T_{\\text{CP}} \\ge \\tau_{\\max}$ hứng trọn đuôi đa đường của ký hiệu OFDM trước để <b>triệt tiêu ISI (IBI)</b>; và (2) Bổ sung phần đuôi lặp tuần hoàn giúp biến tích chập tuyến tính của kênh thành <b>tích chập vòng (circular convolution)</b>, giữ nguyên tính trực giao để <b>triệt tiêu ICI</b> và cho phép <b>cân bằng kênh 1-tap</b> $\\hat{X}[k] = Y[k]/H[k]$!',
          'Luôn nhớ <b>2 điểm yếu chí mạng của OFDM</b> (rất hay ra câu bẫy Đúng/Sai): (1) <b>PAPR rất cao</b> đòi hỏi khuếch đại công suất PA tuyến tính đắt tiền, tốn pin; (2) <b>Cực nhạy với sai lệch tần số sóng mang (CFO) và trải Doppler</b> gây phá vỡ trực giao $\\to$ sinh ICI.',
        ],
        lessonHtml: `
          <h2>1. Chứng minh Toán học: Từ Tích chập Tuyến tính sang Tích chập Vòng nhờ CP</h2>
          <p>Xét khối $N$ mẫu đầu ra IFFT là $\\mathbf{x} = [x[0], x[1], \\dots, x[N-1]]^T$ và kênh đa đường rời rạc có chiều dài đáp ứng xung $L$ mẫu ($h[0], h[1], \\dots, h[L-1]$, ứng với trễ cực đại $\\tau_{\\max} = (L-1)T_{\\text{sample}}$). Chọn độ dài tiền tố lặp $N_{\\text{CP}} \\ge L - 1$ (tức $T_{\\text{CP}} \\ge \\tau_{\\max}$) bằng cách đặt $x[-m] = x[N - m]$ cho $m = 1, \\dots, N_{\\text{CP}}$ rồi phát chuỗi dài $N + N_{\\text{CP}}$ mẫu lên kênh.</p>
          <div class="proof-box">
            <div class="proof-head">Chứng minh 3 bước chuẩn Giáo trình Proakis (§11.2.3)</div>
            <ol>
              <li><b>Khử ISI (Inter-Block Interference):</b> Toàn bộ vệt đuôi đa đường kéo dài $L-1$ mẫu từ khối OFDM trước chỉ rơi gọn bên trong $N_{\\text{CP}}$ mẫu đầu tiên. Khi máy thu <b>cắt bỏ $N_{\\text{CP}}$ mẫu CP</b>, $N$ mẫu còn lại $y[0..N-1]$ hoàn toàn sạch bóng khối trước!</li>
              <li><b>Xuất hiện Tích chập Vòng:</b> Với $n \\in \\{0, 1, \\dots, N-1\\}$, mẫu thu được là tích chập tuyến tính:
                $$y[n] = \\sum_{l=0}^{L-1} h[l]\\,x[n - l] + w[n]$$
                Khi $n - l < 0$, nhờ phần tiền tố vừa chèn ta có $x[n - l] = x[N + n - l] = x[(n - l) \\bmod N]$! Do đó trên cửa sổ $0 \\le n \\le N-1$, tích chập tuyến tính biến thành <b>tích chập vòng chu kỳ $N$</b>:
                $$y[n] = \\big(h \\circledast_N x\\big)[n] + w[n]$$</li>
              <li><b>Cân bằng kênh 1-tap sau khối FFT:</b> Theo định lý DFT của tích chập vòng, lấy $\\text{FFT}_N$ hai vế lập tức chéo hóa kênh đa đường thành $N$ phép nhân vô hướng độc lập:
                $$Y[k] = H[k] \\cdot X[k] + W[k], \\quad k = 0, 1, \\dots, N-1 \\implies \\hat{X}_{\\text{ZF}}[k] = \\frac{Y[k]}{H[k]}$$</li>
            </ol>
          </div>

          <h2>2. Đánh đổi Thiết kế và Hai Nhược điểm Lớn của OFDM</h2>
          <ul>
            <li><b>Đánh đổi độ dài $T_{\\text{sym}}$ và $T_{\\text{CP}}$:</b> Phải chọn $T_{\\text{CP}} \\ge \\tau_{\\max}$. Để hao phí công suất và tốc độ do CP bỏ đi không quá lớn, thường chọn $T_{\\text{sym}} \\approx (4 \\div 10)\\,T_{\\text{CP}}$ (hao phí CP khoảng $7\\%\\text{–}20\\%$). Nhưng cũng không được tăng $T_{\\text{sym}}$ lên quá dài vì khi đó $\\Delta f = 1/T_{\\text{sym}}$ quá hẹp sẽ bị trải Doppler $f_d$ phá hỏng!</li>
            <li><b>Nhược điểm 1 — PAPR cao:</b> Tổng của $N$ sóng sin độc lập có thể cộng đồng pha tạo biên độ đỉnh lớn gấp $N$ lần công suất trung bình ($\\text{PAPR}_{\\max} = 10\\log_{10}N\\text{ dB}$), làm méo phi tuyến bộ khuếch đại công suất RF (PA).</li>
            <li><b>Nhược điểm 2 — Nhạy cảm với Lệch tần số sóng mang (CFO) &amp; Pha nhiễu:</b> Sai lệch tần số $\\delta f$ giữa dao động phát và thu làm dịch toàn bộ chùm phổ $\\text{sinc}$ lệch khỏi điểm cắt không $\\implies$ bùng phát nhiễu xuyên sóng mang con (ICI).</li>
          </ul>
        `,
      },
    ],
  },
  {
    id: '6',
    shortTitle: 'Đa truy nhập: FDMA, TDMA, CDMA, OFDMA & NOMA',
    title: 'Các Kỹ thuật Đa truy nhập: FDMA, TDMA, CDMA, SDMA, OFDMA/SC-FDMA & NOMA',
    enTitle: '6. Multiple Access Techniques',
    slidePages: '42 trang',
    proakisRef: 'Proakis & Salehi — Ch. 15 (§15.4 – §15.5)',
    topics: [
      {
        id: '6-1',
        code: '6.1',
        title: 'FDMA (1G AMPS) & TDMA (2G GSM): Phân bổ Kênh, Khung & Tái sử dụng Tần số',
        slideRef: 'Slide 6, tr. 2–16',
        proakisRef: 'Ch. 15 (§15.4)',
        lead:
          'Đa truy nhập (Multiple Access) là bài toán chia sẻ cùng một tài nguyên phổ vô tuyến hữu hạn cho nhiều thuê bao độc lập. Thế hệ 1G cắt tài nguyên theo lát tần số (FDMA), còn 2G GSM cắt theo khe thời gian luân phiên trên từng kênh tần số (FDMA/TDMA lai ghép).',
        terms: [
          { term: 'FDD vs. TDD', vi: 'Song công chia tần vs. chia thời gian', def: 'FDD tách đường lên (Uplink) và đường xuống (Downlink) thành 2 băng tần riêng (cần Duplexer); TDD dùng chung 1 tần số nhưng luân phiên khe phát/thu.' },
          { term: 'FDMA', vi: 'Đa truy nhập phân chia theo tần số', def: 'Mỗi user được cấp độc quyền 1 dải tần hẹp $B_c$ suốt cuộc gọi; cần Guard Band để lọc tách.' },
          { term: 'TDMA', vi: 'Đa truy nhập phân chia theo thời gian', def: 'Nhiều user dùng chung băng tần rộng hơn nhưng phát dạng cụm (burst) trong các Time Slot khác nhau của khung; cần Guard Time.' },
        ],
        quickFormulas: [
          { label: 'Số kênh tần số khả dụng trong FDMA', tex: '$N_{\\text{ch}} = \\left\\lfloor \\frac{B_{\\text{total}} - 2B_{\\text{guard,edge}}}{B_c} \\right\\rfloor\\text{ (hoặc } \\lfloor (B_{\\text{total}} - B_{\\text{guard}})/B_c \\rfloor\\text{)}$' },
          { label: 'Tổng số người dùng đồng thời trong hệ lai FDMA/TDMA', tex: '$N_{\\text{users}} = N_{\\text{ch}} \\times K_{\\text{slots/frame}}$' },
        ],
        examRecipe: [
          'Nhớ 2 con số chuẩn thực tế có ngay trong Slide 6 UET: (1) <b>1G AMPS (FDMA):</b> băng tần $12.5\\text{ MHz}$, dải bảo vệ biên $10\\text{ kHz}$ mỗi đầu, mỗi kênh $B_c = 30\\text{ kHz} \\implies \\lfloor(12500 - 20)/30\\rfloor = \\mathbf{416\\text{ kênh}}$; (2) <b>2G GSM (TDMA/FDD):</b> $25\\text{ MHz}$ chia thành $125$ sóng mang $200\\text{ kHz}$, mỗi sóng mang có <b>$8$ khe thời gian</b> trong 1 khung $4.615\\text{ ms}$ ($576.9\\text{ }\\mu\\text{s}$/khe), hệ số tái sử dụng cụm ô $N_{\\text{cluster}} = 4$ hoặc $7$.',
        ],
        lessonHtml: `
          <h2>1. FDMA (Frequency-Division Multiple Access)</h2>
          <p>Trong FDMA, tổng băng thông hệ thống $B_t$ được chia thành các kênh con rộng $B_c$ ngăn cách bởi các <b>dải tần bảo vệ (Guard Bands)</b> để tránh nhiễu kênh lân cận. Mỗi người dùng chiếm giữ cố định 1 kênh $B_c$ liên tục suốt phiên liên lạc:</p>
          <ul>
            <li><b>Ưu điểm:</b> Phát liên tục nên tốc độ ký hiệu thấp ($T_s$ dài $\\implies$ ít ISI, hầu như không cần bộ cân bằng phức tạp); đồng bộ thời gian rất nhẹ nhàng.</li>
            <li><b>Nhược điểm:</b> Phải có bộ lọc song công RF (Duplexer) đắt tiền ở thiết bị đầu cuối nếu dùng FDD; khi trạm gốc khuếch đại chung nhiều sóng mang trên một PA sẽ sinh <b>nhiễu xuyên điều chế (Intermodulation)</b> đòi hỏi giảm công suất (back-off); lãng phí tài nguyên khi người dùng im lặng.</li>
          </ul>

          <h2>2. TDMA (Time-Division Multiple Access) và Cấu trúc Chuẩn 2G GSM</h2>
          <p>Trong TDMA, thời gian được chia thành các khung (frames), mỗi khung gồm $K$ khe thời gian (time slots). Mỗi thuê bao phát dữ liệu tốc độ cao theo từng cụm (burst) trong đúng khe của mình rồi tắt máy phát ở $K-1$ khe còn lại:</p>
          <ul>
            <li><b>Ưu điểm vượt trội so với FDMA:</b> Trạm gốc chỉ phát 1 sóng mang tại mỗi thời điểm nên không bị xuyên điều chế; máy di động không phát/thu cùng lúc nên loại bỏ được Duplexer nặng nề và dùng các khe rảnh để đo cường độ trạm lân cận phục vụ chuyển giao mềm mại (Mobile-Assisted Handover); cấp phát dung lượng linh hoạt bằng cách gán nhiều khe cho 1 user.</li>
            <li><b>Nhược điểm:</b> Đòi hỏi <b>đồng bộ thời gian nghiêm ngặt</b> và chèn <b>khoảng thời gian bảo vệ (Guard Time)</b> bù trễ truyền lan xa–gần (Timing Advance trong GSM); tốc độ burst tăng gấp $K$ lần làm xung ngắn lại $\\implies$ dễ bị ISI đa đường, bắt buộc phải có chuỗi huấn luyện (Training Sequence 26 bit giữa khe GSM) và bộ cân bằng kênh!</li>
          </ul>
        `,
      },
      {
        id: '6-2',
        code: '6.2',
        title: 'CDMA / WCDMA (3G), Bài toán Gần–Xa (Near–Far) & Đa truy nhập Không gian SDMA',
        slideRef: 'Slide 6, tr. 17–28',
        proakisRef: 'Ch. 15 (§15.3 – §15.4)',
        lead:
          'CDMA phá bỏ cả vách ngăn tần số lẫn khe thời gian: mọi thuê bao phát đè lên nhau trên toàn bộ băng tần tại mọi thời điểm, phân biệt bằng các mã trải phổ trực giao! Nhưng nếu một thuê bao đứng sát trạm gốc không hạ công suất phát, tiếng "hét" của nó sẽ nhấn chìm toàn bộ các thuê bao ở rìa ô (hiệu ứng Near–Far).',
        terms: [
          { term: 'CDMA', vi: 'Đa truy nhập phân chia theo mã', def: 'Mọi user dùng chung toàn bộ tần số và thời gian ($N_{\\text{reuse}} = 1$), tách nhau nhờ tương quan chéo bằng 0 (hoặc rất nhỏ) giữa các mã Walsh/OVSF/PN.' },
          { term: 'Near–Far Problem', vi: 'Hiệu ứng Gần – Xa', def: 'Ở đường lên (Uplink), các mã mất trực giao tuyệt đối do lệch trễ nên user gần trạm gốc gây nhiễu MAI cực lớn đè bẹp user ở xa.' },
          { term: 'Closed-Loop Power Control', vi: 'Điều khiển công suất vòng kín', def: 'Trạm gốc ra lệnh tăng/giảm công suất máy di động hàng trăm–nghìn lần/giây ($800\\text{ Hz}$ ở IS-95, $1500\\text{ Hz}$ ở WCDMA) để công suất thu của mọi user tại trạm gốc bằng nhau!' },
          { term: 'SDMA', vi: 'Đa truy nhập phân chia không gian', def: 'Dùng dàn anten thông minh tạo búp sóng định hướng (Beamforming / Massive MIMO) phục vụ nhiều user trên cùng tần số, thời gian và mã ở các góc không gian khác nhau.' },
        ],
        quickFormulas: [
          { label: 'SIR đường lên CDMA với $K$ user công suất thu bằng nhau', tex: '$\\text{SIR} \\approx \\frac{G_p}{K - 1} \\implies K_{\\max} \\approx 1 + \\frac{G_p}{(E_b/I_0)_{\\text{req}}}$' },
        ],
        examRecipe: [
          'Nhớ các thông số so sánh 3G trên Slide 6: <b>IS-95 (cdmaOne)</b> dùng băng thông $1.25\\text{ MHz}$, tốc độ chip $1.2288\\text{ Mcps}$, $64$ mã trực giao Walsh–Hadamard; <b>3G WCDMA (UMTS)</b> mở rộng băng thông lên $5\\text{ MHz}$, tốc độ chip $3.84\\text{ Mcps}$, dùng cây mã trực giao hệ số trải biến thiên <b>OVSF</b> để hỗ trợ đa tốc độ dữ liệu.',
        ],
        lessonHtml: `
          <h2>1. Đặc tính Dung lượng Mềm (Soft Capacity) và Tái sử dụng Tần số $N = 1$ của CDMA</h2>
          <p>Trong FDMA và TDMA, số kênh trong một ô là giới hạn cứng (hết khe là báo bận) và hai ô liền kề không được dùng trùng tần số để tránh nhiễu đồng kênh (phải quy hoạch cụm tái sử dụng tần số $N = 4$ hoặc $N = 7$). Ngược lại, trong <b>CDMA</b>:</p>
          <ul>
            <li><b>Hệ số tái sử dụng tần số phổ quát $N = 1$:</b> Tất cả các trạm gốc trên toàn mạng dùng chung một băng tần duy nhất, hỗ trợ <b>chuyển giao mềm (Soft Handover — Make-before-Break)</b> kết nối đồng thời nhiều trạm bằng máy thu RAKE.</li>
            <li><b>Dung lượng mềm (Soft Capacity):</b> Thêm người dùng mới chỉ làm nền nhiễu đa truy nhập (MAI — Multiple Access Interference) nhích nhẹ lên một chút thay vì cắt đứt cứng; khi người dùng ngừng nói (Voice Activity Factor $\\approx 40\\%$), máy phát giảm công suất giúp tăng gấp đôi dung lượng toàn ô!</li>
          </ul>

          <h2>2. Bài toán Gần–Xa (Near–Far Effect) — Tử huyệt Đường lên của CDMA</h2>
          <div class="trap-box">
            <div class="trap-head">Giải thích bản chất tự luận hay hỏi</div>
            Ở đường xuống (trạm gốc phát ra), mọi mã Walsh được phát đồng bộ thời gian nên trực giao hoàn hảo. Nhưng ở <b>đường lên (Uplink)</b>, các điện thoại nằm rải rác khắp ô nên tín hiệu tới trạm gốc <b>bất đồng bộ trễ</b>, làm tương quan chéo giữa hai mã khác 0 ($\\sim 1/\\sqrt{G_p}$). Nếu User A đứng cách trạm $50\\text{ m}$ và User B đứng cách trạm $5000\\text{ m}$ (xa gấp $100$ lần, với $n=4$ suy hao chênh nhau $100^4 = 10^8 = +80\\text{ dB}$!), dù độ lợi xử lý $G_p = +21\\text{ dB}$ cũng không cứu nổi User B khỏi nhiễu rò từ User A. <b>Giải pháp bắt buộc:</b> Điều khiển công suất nhanh vòng hở + vòng kín ($1500\\text{ lần/giây}$ trong WCDMA) để mọi tín hiệu chạm tới anten trạm gốc có <b>cùng một mức công suất thu</b>!
          </div>

          <h2>3. SDMA (Space-Division Multiple Access)</h2>
          <p>SDMA không phải phương thức thay thế mà là lớp nhân bội không gian đặt chồng lên TDMA/CDMA/OFDMA: dùng mảng anten pha điều khiển trọng số phức để chĩa búp sóng chính (main lobe) vào thuê bao mục tiêu và đặt điểm không (null) vào hướng thuê bao gây nhiễu — nền tảng cốt lõi của <b>Massive MIMO trong 5G và 6G</b>.</p>
        `,
      },
      {
        id: '6-3',
        code: '6.3',
        title: 'OFDMA vs. SC-FDMA trong 4G LTE & Đa truy nhập Phi trực giao NOMA (5G/6G)',
        slideRef: 'Slide 6, tr. 29–42',
        proakisRef: 'Ch. 15 (§15.5) & Tài liệu mở rộng 4G/5G UET',
        lead:
          'Tại sao 4G LTE dùng OFDMA cho đường xuống nhưng lại bắt buộc chuyển sang SC-FDMA cho đường lên? Và làm thế nào NOMA cho hai người dùng chồng lên đúng cùng một tần số, cùng một thời gian mà vẫn tách nhau sạch sẽ?',
        terms: [
          { term: 'OFDMA', vi: 'Đa truy nhập phân chia tần số trực giao', def: 'Chia lưới Thời gian–Tần số OFDM thành các khối tài nguyên (Resource Blocks) cấp phát động cho nhiều user theo chất lượng kênh tức thời.' },
          { term: 'SC-FDMA (DFT-s-OFDM)', vi: 'Đa truy nhập đơn sóng mang FDMA', def: 'Chèn thêm một khối tiền xử lý $M$-điểm DFT <b>trước</b> khối $N$-điểm IFFT ở máy phát để trải mỗi ký hiệu ra như sóng mang đơn $\\implies$ giảm mạnh PAPR cho điện thoại!' },
          { term: 'Power-Domain NOMA', vi: 'Đa truy nhập phi trực giao miền công suất', def: 'Ghép chồng công suất (Superposition Coding: cấp công suất LỚN cho user kênh yếu, công suất NHỎ cho user kênh mạnh) + Triệt nhiễu nối tiếp (SIC) tại máy thu.' },
        ],
        quickFormulas: [
          { label: 'Phân bổ công suất NOMA 2 user ($|h_{\\text{yếu}}|^2 < |h_{\\text{mạnh}}|^2$)', tex: '$x = \\sqrt{P_1}s_{\\text{yếu}} + \\sqrt{P_2}s_{\\text{mạnh}}, \\quad P_1 > P_2, \\quad P_1 + P_2 = P$' },
          { label: 'Tốc độ đạt được của User yếu & User mạnh sau SIC', tex: '$R_{\\text{yếu}} = B\\log_2\\!\\left(1 + \\frac{P_1 |h_1|^2}{P_2 |h_1|^2 + N_0 B}\\right), \\; R_{\\text{mạnh}} = B\\log_2\\!\\left(1 + \\frac{P_2 |h_2|^2}{N_0 B}\\right)$' },
        ],
        examRecipe: [
          '<b>Hai câu hỏi nhận định/tự luận 100% xuất hiện ở phần Đa truy nhập hiện đại:</b>',
          '1) <b>4G LTE:</b> Đường xuống (DL) dùng <b>OFDMA</b>; Đường lên (UL) dùng <b>SC-FDMA</b> (có khối DFT trước IFFT) để <b>giảm PAPR</b>, giúp bộ khuếch đại PA trên điện thoại chạy hiệu suất cao, đỡ nóng và tiết kiệm pin!',
          '2) <b>Power-Domain NOMA:</b> Phải cấp <b>công suất LỚN HƠN cho user kênh yếu (ở xa trạm)</b>! Tại máy thu: User yếu coi tín hiệu công suất nhỏ của user mạnh như tạp âm và giải mã trực tiếp bài của mình; còn <b>User mạnh chạy SIC (Successive Interference Cancellation)</b>: giải mã tín hiệu công suất lớn của <i>user yếu trước</i>, tái tạo và trừ nó khỏi sóng thu, rồi mới giải mã tín hiệu của chính mình không còn nhiễu chéo!',
        ],
        lessonHtml: `
          <h2>1. OFDMA (Đường xuống) vs. SC-FDMA (Đường lên) trong 4G LTE / 5G</h2>
          <p>Trong <b>OFDMA</b>, lưới tài nguyên hai chiều (Sóng mang con $\\times$ Ký hiệu thời gian) được chia thành các <i>Resource Blocks (RB)</i>. Trạm gốc tận dụng <b>Phân tập đa người dùng (Multi-user Diversity)</b>: tại cùng một cụm sóng mang con, nếu User A đang bị fading sâu thì vùng tần số đó có thể lại đang đạt đỉnh tốt cho User B — bộ lập lịch (Scheduler) cấp cụm đó cho User B, đẩy thông lượng toàn mạng lên cực đại.</p>
          <p>Tuy nhiên, nhược điểm PAPR cao của OFDMA là gánh nặng lớn cho pin và mạch PA giá rẻ trên điện thoại di động. Do đó ở <b>Đường lên (Uplink)</b>, LTE dùng <b>SC-FDMA (DFT-spread-OFDM)</b>: đưa $M$ ký hiệu QAM của user qua bộ biến đổi <b>$M$-DFT</b> trước khi ánh xạ vào $M$ sóng mang con liên tiếp của bộ <b>$N$-IFFT</b> ($M < N$). Phép kết hợp DFT $\\to$ IFFT khôi phục lại đặc tính bao sóng gần hằng số của hệ <b>đơn sóng mang (Single-Carrier)</b> giúp giảm PAPR đi $2\\text{–}3\\text{ dB}$, trong khi vẫn giữ nguyên tiền tố lặp CP và bộ cân bằng 1-tap siêu gọn tại trạm gốc!</p>

          <h2>2. Đa truy nhập Phi trực giao Miền Công suất (Power-Domain NOMA)</h2>
          <p>Mọi kỹ thuật từ FDMA, TDMA, CDMA trực giao tới OFDMA đều thuộc nhóm <b>OMA (Orthogonal Multiple Access)</b>: mỗi đơn vị tài nguyên trực giao chỉ phục vụ 1 user. Khi mật độ thiết bị IoT/5G/6G bùng nổ, <b>NOMA</b> cho phép ghép chung 1 user gần trạm (kênh mạnh $|h_2|^2$ lớn) và 1 user rìa ô (kênh yếu $|h_1|^2$ nhỏ) trên <b>cùng một sóng mang và cùng một khe thời gian</b> bằng hai cơ chế cặp đôi:</p>
          <ol>
            <li><b>Mã hóa chồng chập tại trạm phát (Superposition Coding):</b> Cấp công suất $P_1 > P_2$ ($P_1 + P_2 = P$), phát $x = \\sqrt{P_1}s_1 + \\sqrt{P_2}s_2$ (ưu tiên công suất lớn cho User 1 kênh yếu để đảm bảo công bằng và giúp tín hiệu $s_1$ nổi bật lên trên).</li>
            <li><b>Triệt nhiễu nối tiếp tại máy thu (SIC — Successive Interference Cancellation):</b>
              <ul>
                <li><i>Tại User 1 (yếu):</i> Công suất $P_1$ áp đảo $P_2$, nên User 1 giải mã thẳng $s_1$ và coi $\\sqrt{P_2}h_1 s_2$ như nhiễu nền nhỏ.</li>
                <li><i>Tại User 2 (mạnh):</i> Nhờ kênh $|h_2|^2$ rất tốt, User 2 <b>giải mã tín hiệu $s_1$ của User 1 trước</b> với độ chính xác rất cao, nhân lại với $\\sqrt{P_1}h_2$ rồi <b>trừ sạch</b> khỏi tín hiệu thu $y_2 - \\sqrt{P_1}h_2 \\hat{s}_1 = \\sqrt{P_2}h_2 s_2 + w_2$, sau đó giải mã $s_2$ trên kênh sạch không còn nhiễu đa người dùng!</li>
              </ul>
            </li>
          </ol>
        `,
      },
    ],
  },
  {
    id: '7',
    shortTitle: 'Kỹ thuật Trải phổ: Chuỗi PN, DSSS & FHSS',
    title: 'Kỹ thuật Trải phổ: Chuỗi Giả ngẫu nhiên PN/m-sequence, DSSS, Độ lợi G_p & FHSS',
    enTitle: '7. Spread Spectrum',
    slidePages: '34 trang',
    proakisRef: 'Proakis & Salehi — Ch. 15 (§15.1 – §15.3)',
    topics: [
      {
        id: '7-1',
        code: '7.1',
        title: 'Động lực Trải phổ, Chuỗi Giả ngẫu nhiên PN & Thanh ghi Dịch LFSR m-sequence',
        slideRef: 'Slide 7, tr. 2–14',
        proakisRef: 'Ch. 15 (§15.1, §15.2.3)',
        lead:
          'Trải phổ cố tình banh rộng băng thông phát $B_{ss}$ lớn gấp hàng trăm–nghìn lần băng thông bản tin $B$ bằng một mã giả ngẫu nhiên độc lập với dữ liệu — làm mật độ phổ công suất tín hiệu chìm hẳn xuống dưới đáy tạp âm nhiệt khiến đối phương không thể phát hiện và cũng không thể phá sóng!',
        terms: [
          { term: 'Spread Spectrum (SS)', vi: 'Truyền thông trải phổ', def: 'Hệ thống thỏa 2 điều kiện: (1) $B_{ss} \\gg B_{\\text{info}}$, và (2) việc mở rộng phổ do một chuỗi mã độc lập với bản tin quyết định.' },
          { term: 'LPI (Low Probability of Intercept)', vi: 'Xác suất bị thu trộm thấp', def: 'Do công suất $P$ dàn trải trên băng tần rất rộng $B_{ss}$, mật độ phổ $P/B_{ss}$ thấp hơn cả nền tạp âm nhiệt $N_0/2$ (ẩn danh vô tuyến).' },
          { term: 'm-sequence (Maximal-Length PN)', vi: 'Chuỗi giả ngẫu nhiên chiều dài cực đại', def: 'Sinh bởi thanh ghi dịch phản hồi tuyến tính (LFSR) $m$ tầng có đa thức phản hồi nguyên thủy, đạt chu kỳ cực đại $L = 2^m - 1$ chip.' },
        ],
        quickFormulas: [
          { label: 'Chu kỳ cực đại của chuỗi m-sequence từ LFSR $m$ ô nhớ', tex: '$L = 2^m - 1\\text{ (chip)}$' },
          { label: 'Tính cân bằng bit & Tự tương quan 2 mức của m-sequence ($\\pm 1$)', tex: 'Số bit $1 = 2^{m-1}$, số bit $0 = 2^{m-1}-1$; $\\; R_c(0) = L, \\; R_c(k\\ne 0 \\bmod L) = -1$' },
        ],
        examRecipe: [
          '<b>Bẫy số 1 của Slide 7:</b> Thanh ghi LFSR $m$ tầng có $2^m$ trạng thái nhị phân nhưng <b>trạng thái toàn $0$ ($00\\dots 0$) bị cấm</b> (vì nếu rơi vào toàn $0$, các cổng XOR phản hồi chỉ sinh ra $0$ mãi mãi làm chết mạch!). Vì vậy chu kỳ cực đại của m-sequence là <b>$L = 2^m - 1$</b>, tuyệt đối không phải $2^m$!',
        ],
        lessonHtml: `
          <h2>1. Bốn Mục đích Chiến lược của Kỹ thuật Trải phổ (Slide 7 tr. 3–9)</h2>
          <p>Ra đời từ ý tưởng nhảy tần chống kẹt sóng ngư lôi năm 1942 của nữ diễn viên – nhà phát minh Hedy Lamarr và nhạc sĩ George Antheil, kỹ thuật trải phổ trở thành trụ cột của cả thông tin quân sự, định vị vệ tinh GPS, Bluetooth, Wi-Fi 802.11b lẫn mạng di động 3G CDMA nhờ 4 đặc tính:</p>
          <ol>
            <li><b>Chống phá sóng chủ đích &amp; nhiễu băng hẹp (Anti-Jamming / Interference Rejection):</b> Đè bẹp nhiễu hẹp đi $G_p$ lần sau giải trải phổ.</li>
            <li><b>Ẩn tín hiệu dưới nền tạp âm nhiệt (LPI — Low Probability of Intercept):</b> Mật độ phổ quá thấp khiến máy quét phổ của đối phương chỉ thấy tạp âm trắng.</li>
            <li><b>Kháng Fading đa đường &amp; Đo cự ly chính xác cao (GPS Ranging):</b> Băng rộng $B_{ss}$ cho độ phân giải thời gian $T_c = 1/R_c$ cực mịn (cỡ nano-giây), tách rõ các tia đa đường cho máy thu RAKE và đo trễ vệ tinh GPS chính xác tới từng mét.</li>
            <li><b>Đa truy nhập phân chia theo mã (CDMA):</b> Cấp cho mỗi thuê bao một chuỗi mã giả ngẫu nhiên riêng.</li>
          </ol>

          <h2>2. Chuỗi m-sequence và Ba Tính chất Giả ngẫu nhiên Golomb</h2>
          <p>Một thanh ghi dịch phản hồi tuyến tính (LFSR) gồm $m$ phần tử nhớ (Flip-Flop) nối phản hồi qua các cổng cộng modulo-2 (XOR) theo một <i>đa thức nguyên thủy</i> bậc $m$ sẽ quét qua toàn bộ $2^m - 1$ trạng thái khác $\\mathbf{0}$ trước khi lặp lại, tạo thành chuỗi <b>m-sequence chu kỳ $L = 2^m - 1$</b> với 3 tính chất vàng:</p>
          <ul>
            <li><b>Tính cân bằng (Balance):</b> Trong 1 chu kỳ có đúng $2^{m-1}$ bit $1$ (mức $+1$) và $2^{m-1} - 1$ bit $0$ (mức $-1$), chỉ lệch nhau đúng 1 chip.</li>
            <li><b>Tính loạt (Run property):</b> Một nửa số loạt cùng dấu có độ dài 1, $1/4$ có độ dài 2, $1/8$ có độ dài 3... giống hệt phép tung đồng xu thật.</li>
            <li><b>Tự tương quan nhọn như xung Dirac (Two-level Autocorrelation):</b> $R_c(\\tau) = L$ tại $\\tau = 0 \\pmod L$ và bằng đúng $-1$ tại mọi độ lệch nguyên khác! Tuy nhiên vì số lượng m-sequence ít và tương quan chéo giữa hai m-sequence bất kỳ đôi khi khá cao, các hệ thống nhiều user thực tế kết hợp hai m-sequence để tạo <b>mã Gold</b>, <b>mã Kasami</b> (GPS, WCDMA) hoặc dùng <b>mã trực giao Walsh–Hadamard</b> (IS-95).</li>
          </ul>
        `,
      },
      {
        id: '7-2',
        code: '7.2',
        title: 'Trải phổ Chuỗi trực tiếp (DSSS), Độ lợi Xử lý G_p & Chống Phá sóng vs. AWGN',
        slideRef: 'Slide 7, tr. 18–34',
        proakisRef: 'Ch. 15 (§15.2)',
        lead:
          'Nhân mã PN lần 1 ở máy phát làm phổ dữ liệu giãn rộng ra $G_p$ lần; nhân lại đúng mã PN đó lần 2 ở máy thu ($c^2(t) = 1$) làm phổ dữ liệu co gọn về băng thông gốc $R_b$, nhưng lại banh rộng mọi nhiễu phá sóng trên kênh ra $G_p$ lần — để bộ lọc thông thấp cắt phăng $(G_p - 1)/G_p$ công suất kẻ phá sóng!',
        terms: [
          { term: 'Chip & Chip Rate R_c', vi: 'Chip & Tốc độ chip', def: 'Một xung đơn vị của mã trải phổ PN có độ rộng $T_c \\ll T_b$; số chip trên mỗi bit dữ liệu là $N = T_b / T_c = R_c / R_b$.' },
          { term: 'Processing Gain G_p', vi: 'Hệ số / Độ lợi xử lý', def: '$G_p = \\frac{R_c}{R_b} = \\frac{T_b}{T_c} = \\frac{B_{ss}}{B}$ — tỉ số mở rộng phổ và cũng là hệ số suy giảm công suất nhiễu băng hẹp.' },
          { term: 'Jamming Margin M_j', vi: 'Biên độ dự trữ chống phá sóng', def: 'Mức công suất nhiễu phá sóng lớn hơn tín hiệu tối đa ($J/S$ theo dB) mà hệ thống vẫn đạt được $(E_b/I_0)_{\\text{req}}$ yêu cầu.' },
        ],
        quickFormulas: [
          { label: 'Hệ số xử lý (Processing Gain) tuyến tính & dB', tex: '$G_p = \\frac{R_c}{R_b} = \\frac{T_b}{T_c} = \\frac{B_{ss}}{B}, \\quad G_{p,\\text{dB}} = 10\\log_{10}\\!\\left(\\frac{R_c}{R_b}\\right)$' },
          { label: 'Liên hệ tỉ số phá sóng $J/S$ và $E_b/J_0$ sau giải trải phổ', tex: '$\\frac{E_b}{J_0} = \\frac{G_p}{J/S} \\iff \\left(\\frac{J}{S}\\right)_{\\max,\\text{dB}} = M_{j,\\text{dB}} = G_{p,\\text{dB}} - \\left(\\frac{E_b}{J_0}\\right)_{\\text{req,dB}} - L_{\\text{sys,dB}}$' },
        ],
        examRecipe: [
          '<b>Bẫy kinh điển bậc nhất môn Truyền thông số:</b> <i>"Trải phổ DSSS giúp cải thiện (giảm) BER của BPSK trên kênh tạp âm trắng Gauss AWGN thuần túy"</i> $\\to$ <b>SAI TUYỆT ĐỐI!</b> Vì tạp âm trắng AWGN vốn đã trải phẳng từ $-\\infty$ đến $+\\infty$ với mật độ $N_0/2$; khi nhân với $c(t) = \\pm 1$, mật độ phổ của tạp âm trắng vẫn giữ nguyên là $N_0/2$, nên $P_b = Q(\\sqrt{2E_b/N_0})$ <b>không đổi một chút nào</b> trước AWGN! DSSS chỉ phát huy sức mạnh $G_p$ trước <b>nhiễu băng hẹp / phá sóng công suất hữu hạn $J$</b> và <b>đa đường chọn lọc tần số</b>!',
        ],
        lessonHtml: `
          <h2>1. Cơ chế Toán học Trải phổ &amp; Giải trải phổ trong BPSK-DSSS</h2>
          <p>Gọi luồng dữ liệu lưỡng cực là $b(t) \\in \\{\\pm 1\\}$ (chu kỳ bit $T_b = 1/R_b$) và chuỗi mã giả ngẫu nhiên là $c(t) \\in \\{\\pm 1\\}$ (chu kỳ chip $T_c = 1/R_c$, với $N = T_b/T_c \\gg 1$ và $c^2(t) \\equiv 1$). Tín hiệu phát DSSS là $s(t) = \\sqrt{2S}\\,b(t)c(t)\\cos(2\\pi f_c t)$ có bề rộng búp chính thông dải $B_{ss} = 2R_c = G_p \\cdot (2R_b)$.</p>
          <p>Giả sử trên kênh truyền xuất hiện kẻ phá sóng (jammer) phát nhiễu băng hẹp $j(t)$ có tổng công suất hữu hạn $J$ tập trung quanh $f_c$: tín hiệu thu là $r(t) = s(t) + j(t) + w(t)$. Tại máy thu, sau khi đồng bộ chính xác pha mã PN và nhân giải trải phổ với $c(t)$:</p>
          $$r(t) \\cdot c(t) = \\sqrt{2S}\\,b(t)\\underbrace{c^2(t)}_{=\\,1}\\cos(2\\pi f_c t) + \\underbrace{j(t)\\cdot c(t)}_{\\text{Bị trải rộng ra } 2R_c!} + w(t)c(t)$$
          <ul>
            <li><b>Tín hiệu mong muốn:</b> Nhờ $c^2(t) = 1$, phổ được gom trở lại đúng băng thông hẹp ban đầu $B = 2R_b$ và đi trọn vẹn qua bộ lọc thông dải/thông thấp của bộ thu tương quan, giữ nguyên công suất $S$ ($E_b = S / R_b$).</li>
            <li><b>Nhiễu phá sóng $j(t)$:</b> Vì chỉ bị nhân với $c(t)$ một lần tại máy thu, công suất $J$ của nó bị tán phẳng trên toàn băng thông rộng $R_c$, tạo mật độ phổ nhiễu tương đương $J_0 \\approx J / R_c$. Phần công suất nhiễu lọt qua bộ lọc băng hẹp $R_b$ chỉ còn $J_{\\text{out}} \\approx J_0 R_b = \\dfrac{J}{R_c / R_b} = \\dfrac{J}{G_p}$!</li>
          </ul>

          <div class="thm-box">
            <div class="thm-head">Công thức Độ lợi Xử lý &amp; Biên độ Chống phá sóng (Jamming Margin)</div>
            $$G_p = \\frac{R_c}{R_b} = \\frac{T_b}{T_c}, \\qquad \\frac{E_b}{J_0} = \\frac{S / R_b}{J / R_c} = \\frac{S}{J}\\cdot\\frac{R_c}{R_b} = \\frac{G_p}{J/S}$$
            Đổi sang decibel (nếu có thêm suy hao thực thi phần cứng $L_{\\text{sys}}$):
            $$M_{j(\\text{dB})} = \\left(\\frac{J}{S}\\right)_{\\max(\\text{dB})} = G_{p(\\text{dB})} - \\left(\\frac{E_b}{J_0}\\right)_{\\text{req}(\\text{dB})} - L_{\\text{sys}(\\text{dB})}$$
            <i>Ý nghĩa vật lý ấn tượng:</i> Nếu $G_p = 30\\text{ dB}$ ($1000$ chip/bit) và yêu cầu $(E_b/J_0)_{\\text{req}} = 10\\text{ dB}$, hệ thống vẫn liên lạc bình thường ngay cả khi công suất máy phá sóng tại anten thu <b>mạnh gấp $100$ lần ($+20\\text{ dB}$)</b> công suất tín hiệu thật!
          </div>
        `,
      },
      {
        id: '7-3',
        code: '7.3',
        title: 'Trải phổ Nhảy tần (FHSS): Nhảy tần Chậm (Slow) vs. Nhảy tần Nhanh (Fast)',
        slideRef: 'Slide 7, tr. 15–17',
        proakisRef: 'Ch. 15 (§15.3)',
        lead:
          'Khi không thể đồng bộ pha sóng mang giữa các bước nhảy hàng chục MHz (Bluetooth, bộ đàm chiến thuật quân sự), Trải phổ Nhảy tần (FHSS) kết hợp với điều chế FSK không kết hợp nhảy liên tục giữa $2^k$ khe tần số theo lệnh của mã PN để né kẻ phá sóng và tránh các hố fading chọn lọc tần số.',
        terms: [
          { term: 'FHSS (Frequency-Hopping SS)', vi: 'Trải phổ nhảy tần', def: 'Bộ tổng hợp tần số (Frequency Synthesizer) đổi tần số sóng mang theo từng khối $k$ bit của mã PN trên tổng băng rộng $W_{ss}$.' },
          { term: 'Slow FHSS', vi: 'Nhảy tần chậm', def: 'Chu kỳ một bước nhảy $T_h > T_s$ ($R_h < R_s$): phát <b>nhiều ký hiệu dữ liệu</b> trên một tần số rồi mới nhảy sang tần số khác.' },
          { term: 'Fast FHSS', vi: 'Nhảy tần nhanh', def: 'Chu kỳ một bước nhảy $T_h < T_s$ ($R_h > R_s$): <b>một ký hiệu dữ liệu</b> được chẻ ra phát trên nhiều tần số nhảy khác nhau (tạo phân tập tần số trực tiếp!).' },
        ],
        quickFormulas: [
          { label: 'Tiêu chí phân biệt Slow FHSS vs. Fast FHSS', tex: 'Slow FHSS: $T_h \\ge T_s \\; (R_h \\le R_s)$ · Fast FHSS: $T_h < T_s \\; (R_h > R_s)$' },
          { label: 'Độ lợi xử lý của FHSS trên tổng số $M_h = 2^k$ khe tần số', tex: '$G_p = \\frac{W_{ss}}{\\Delta f_{\\text{ch}}} = M_h = 2^k$' },
        ],
        examRecipe: [
          'Đề cho tốc độ bit $R_b$, điều chế $M$-FSK ($k_s = \\log_2 M$ bit/ký hiệu $\\implies R_s = R_b / k_s$) và tốc độ nhảy tần $R_h$ hops/s: Hãy tính ngay tỉ số $R_s / R_h = T_h / T_s$! Nếu $> 1 \\implies$ <b>Slow FHSS</b> (số ký hiệu/bước nhảy $= R_s / R_h$); nếu $< 1 \\implies$ <b>Fast FHSS</b> (bậc phân tập tần số/ký hiệu $= R_h / R_s$).',
        ],
        lessonHtml: `
          <h2>1. Cấu trúc Hệ thống FHSS &amp; Lý do đi đôi với $M$-FSK Không kết hợp</h2>
          <p>Trong FHSS, bản tin được điều chế băng hẹp trước (thường là BFSK hoặc $M$-FSK), sau đó trộn với bộ tổng hợp tần số số (Frequency Synthesizer) được điều khiển bởi $k$ bit mỗi nhịp của bộ sinh mã PN để nhảy giữa $2^k$ tần số sóng mang khả dĩ. Vì bộ tổng hợp tần số rất khó duy trì sự liên tục pha sóng mang mỗi khi nhảy vọt hàng chục MHz trong vài micro-giây, máy thu FHSS hầu như luôn sử dụng <b>tách sóng $M$-FSK không kết hợp (Noncoherent Envelope Detection)</b>.</p>

          <h2>2. So sánh Slow FHSS và Fast FHSS</h2>
          <table>
            <thead>
              <tr>
                <th>Đặc điểm</th>
                <th>Nhảy tần Chậm (Slow FHSS: $T_h > T_s$)</th>
                <th>Nhảy tần Nhanh (Fast FHSS: $T_h < T_s$)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Quan hệ tốc độ</b></td>
                <td>$R_h < R_s$: Truyền 2 hay nhiều ký hiệu trong 1 bước nhảy (VD: Bluetooth nhảy $1600\\text{ hops/s}$ trên $79$ kênh $1\\text{ MHz}$, truyền cả gói dữ liệu trên 1 hop).</td>
                <td>$R_h = L \\cdot R_s$ ($L \\ge 2$): Cùng 1 ký hiệu được phát lặp lại trên $L$ tần số sóng mang khác nhau.</td>
              </tr>
              <tr>
                <td><b>Khả năng chống phá sóng một phần băng (Partial-Band Jamming)</b></td>
                <td>Nếu 1 bước nhảy rơi đúng vào tần số bị jam, cả cụm ký hiệu ở hop đó bị hỏng $\\implies$ <b>bắt buộc phải ghép thêm mã sửa lỗi chùm (Reed–Solomon / Interleaving)</b>!</td>
                <td>Tự mang <b>phân tập tần số bậc $L$</b> cho từng ký hiệu! Kẻ phá sóng phải làm hỏng đa số trong $L$ tần số nhảy của cùng 1 ký hiệu mới gây ra lỗi.</td>
              </tr>
              <tr>
                <td><b>Độ phức tạp phần cứng</b></td>
                <td>Thấp, bộ tổng hợp tần số dễ chế tạo, hao phí thời gian chuyển mạch nhỏ.</td>
                <td>Cao, đòi hỏi bộ tổng hợp tần số chuyển mạch siêu tốc và đồng bộ thời gian chặt.</td>
              </tr>
            </tbody>
          </table>
        `,
      },
    ],
  },
  {
    id: '8',
    shortTitle: 'Tổng kết Truyền dẫn Vật lý & Cầu nối Mã hóa',
    title: 'Tổng kết Truyền dẫn Lớp Vật lý (Slide 1–7) & Cầu nối sang Lý thuyết Mã hóa Kênh',
    enTitle: '8. Mid-Course Physical Layer Synthesis & Bridge to Channel Coding',
    slidePages: 'Tuần 08 — Tổng hợp giữa học phần',
    proakisRef: 'Tổng hợp Proakis Ch. 1, 7–11, 14–15 → Ch. 12–13',
    topics: [
      {
        id: '8-1',
        code: '8.1',
        title: 'Bức tranh Thống nhất Lớp Vật lý & Khoảng trống 11 dB tới Giới hạn Shannon',
        slideRef: 'Cầu nối Slide 1–7 → Slide 9–13 (Tuần 08 bộ bài giảng UET)',
        proakisRef: 'Ch. 8, Ch. 12 (§12.4)',
        lead:
          'Trong bộ bài giảng chính thức của Khoa ĐTVT UET, buổi thứ 8 là điểm chốt kiểm tra giữa học phần khép lại toàn bộ mảng Điều chế & Truyền dẫn sóng vật lý (Slide 1–7) trước khi bước vào thế giới Đại số của Mã hóa Kênh (Slide 9–13). Câu hỏi cầu nối quan trọng nhất là: tại sao BPSK tối ưu Matched Filter vẫn còn cách giới hạn Shannon tới hơn $11\\text{ dB}$?',
        terms: [
          { term: 'Coding Gain G_c', vi: 'Độ lợi mã hóa', def: 'Mức tiết kiệm $E_b/N_0$ (tính bằng dB) ở cùng một mức BER mục tiêu (VD $10^{-5}$) khi sử dụng mã hóa kênh so với hệ thống không mã hóa.' },
          { term: 'Power–Bandwidth Plane', vi: 'Mặt phẳng Công suất – Băng thông', def: 'Đồ thị biểu diễn hiệu suất phổ $\\eta = R_b/B$ (bit/s/Hz) theo $E_b/N_0$ (dB) so với đường ranh giới dung lượng Shannon.' },
        ],
        quickFormulas: [
          { label: 'BPSK không mã hóa ở $P_b = 10^{-5}$ vs. Giới hạn Shannon', tex: '$(E_b/N_0)_{\\text{BPSK},10^{-5}} \\approx 9.59\\text{ dB} \\;\\text{ vs. }\\; (E_b/N_0)_{\\text{Shannon},\\eta\\to 0} = -1.59\\text{ dB} \\implies \\Delta \\approx 11.2\\text{ dB}$' },
          { label: 'Định nghĩa Độ lợi mã hóa (Coding Gain) tại mức BER cố định', tex: '$G_c(\\text{dB}) = \\left(\\frac{E_b}{N_0}\\right)_{\\text{uncoded,dB}} - \\left(\\frac{E_b}{N_0}\\right)_{\\text{coded,dB}}$' },
        ],
        examRecipe: [
          'Ghi chú cây mục lục: Bộ file PDF Slide gốc của môn đánh số từ <code>1..7</code> rồi nhảy sang <code>9..13</code> (vì Tuần 8 là tuần Thi/Ôn tập Giữa kỳ). Nắm rõ mối liên kết giữa 7 Slide đầu (Xử lý dạng sóng liên tục) và 5 Slide sau (Xử lý từ mã đại số) giúp bạn giải cực mượt các bài tổng hợp Cuối kỳ ghép cả Điều chế + Mã hóa!',
        ],
        lessonHtml: `
          <h2>1. Sợi dây Xuyên suốt từ Slide 1 đến Slide 7</h2>
          <p>Toàn bộ 7 Slide đầu tiên giải quyết trọn vẹn bài toán <b>biến đổi bản tin thành dạng sóng truyền qua môi trường vật lý</b>:</p>
          <ul>
            <li><b>Slide 1:</b> Biến tín hiệu tương tự thành dòng bit tốc độ $R_b = f_s \\log_2 q$ (Lấy mẫu Nyquist &amp; PCM) và dựng "bức tường trần vật lý" $C = B\\log_2(1 + P/(N_0B))$.</li>
            <li><b>Slide 2:</b> Định dạng xung đi qua kênh giới hạn băng $B$ mà không gây ISI (Tiêu chuẩn Nyquist, lọc SRRC $\\alpha$) và thu tối ưu SNR trên nền AWGN (Matched Filter $h(t) = s(T-t)$).</li>
            <li><b>Slide 3:</b> Biểu diễn tập $M$ sóng thành chòm sao trong không gian $N$ chiều (Gram–Schmidt) và quyết định tối ưu khoảng cách Euclid (MAP/ML).</li>
            <li><b>Slide 4 &amp; 5:</b> Chế ngự kênh vô tuyến đa đường di động (4 chế độ Fading) bằng Phân tập MRC/RAKE/Alamouti và Đa sóng mang trực giao CP-OFDM.</li>
            <li><b>Slide 6 &amp; 7:</b> Chia sẻ kênh vô tuyến cho hàng nghìn thuê bao (FDMA $\\to$ TDMA $\\to$ CDMA $\\to$ OFDMA/SC-FDMA $\\to$ NOMA) và bảo vệ tín hiệu bằng Trải phổ DSSS/FHSS.</li>
          </ul>

          <h2>2. Tại sao Chỉ Điều chế Tối ưu (Slide 2–3) Vẫn Thua Xa Giới hạn Shannon?</h2>
          <div class="proof-box">
            <div class="proof-head">Động lực ra đời của Lý thuyết Mã hóa Kênh (Slide 9 – Slide 13)</div>
            Xét hệ thống BPSK/QPSK dùng bộ lọc phù hợp và bộ quyết định ML tối ưu tuyệt đối cho <i>từng bit riêng lẻ</i> trên kênh AWGN: để đạt $\\text{BER} = 10^{-5}$, ta cần $Q(\\sqrt{2E_b/N_0}) = 10^{-5} \\implies \\sqrt{2E_b/N_0} = 4.265 \\implies E_b/N_0 = 9.095 \\leftrightarrow \\mathbf{9.59\\text{ dB}}$.<br/>
            Trong khi đó, ở hiệu suất phổ $\\eta = R_b/B = 1\\text{ bit/s/Hz}$ (hoặc $\\eta \\to 0$), định lý Shannon chỉ đòi hỏi $E_b/N_0 = 0\\text{ dB}$ (hoặc $\\mathbf{-1.59\\text{ dB}}$)! Khoảng hụt khổng lồ <b>$9.6\\text{ dB} \\div 11.2\\text{ dB}$</b> xảy ra vì quyết định từng ký hiệu đơn lẻ ("ký hiệu nào tự lo thân ký hiệu nấy") không tận dụng hiện tượng bình quân hóa tạp âm trong không gian nhiều chiều. Bằng cách ràng buộc hàng chục–nghìn bit với nhau qua <b>Mã khối (Slide 10)</b>, <b>Mã vòng/RS (Slide 11)</b>, <b>Mã xoắn Viterbi (Slide 12)</b> và <b>Điều chế Mã lưới TCM (Slide 13)</b>, ta thu hẹp dần khoảng cách này!
          </div>
        `,
      },
      {
        id: '8-2',
        code: '8.2',
        title: 'Bản đồ Chẩn đoán Nhanh 8 Dạng Bài Tập Truyền dẫn Số (Slide 1–7)',
        slideRef: 'Tổng hợp phương pháp giải Slide 1–7',
        proakisRef: 'Tổng hợp bài tập Ch. 7, 8, 10, 11, 14, 15',
        lead:
          'Trước khi sang phần Mã hóa, hãy nắm chắc phác đồ nhận diện dữ kiện và công thức phản xạ trong 10 giây cho 8 dạng bài tập tự luận của nửa đầu học phần.',
        terms: [
          { term: 'Unit Consistency', vi: 'Đồng nhất đơn vị', def: 'Quy đổi mọi dữ kiện về hệ SI chuẩn (Hz, bit/s, W, W/Hz, s, m/s, tỉ số tuyến tính) trước khi thế vào công thức.' },
        ],
        quickFormulas: [
          { label: 'Quy tắc sống còn đổi $N_0/2$ sang $N_0$', tex: 'Đề cho PSD tạp âm hai phía $S_n(f) = N_0/2 = a \\implies N_0 = 2a\\text{ (W/Hz)}$' },
          { label: 'Liên hệ Công suất thu $P_r$, Năng lượng bit $E_b$ & Tốc độ bit $R_b$', tex: '$P_r = E_b \\cdot R_b = E_s \\cdot R_s$' },
        ],
        examRecipe: [
          'Trước khi đặt bút tính bất kỳ bài truyền dẫn nào, khoanh tròn ngay 3 chữ trong đề: (1) <b>Băng cơ sở (Baseband)</b> hay <b>Thông dải (Passband)</b> (chênh nhau hệ số 2 về băng thông!); (2) Cho <b>$N_0$</b> hay cho <b>$N_0/2$</b>; (3) Cho <b>tốc độ bit $R_b$</b> hay <b>tốc độ ký hiệu $R_s$</b>.',
        ],
        lessonHtml: `
          <h2>Bảng Phản xạ 8 Dạng Toán Tự luận Truyền dẫn Vật lý (Slide 1 – Slide 7)</h2>
          <table>
            <thead>
              <tr>
                <th>Dạng bài trong đề</th>
                <th>Dấu hiệu nhận biết</th>
                <th>Chuỗi công thức giải thẳng ra đáp số</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>1. Chuỗi PCM &amp; Băng thông $M$-PAM</b></td>
                <td>Cho $f_{\\max}$ (hoặc $f_s$), số mức $q$, truyền PAM $M$ mức</td>
                <td>$f_s = 2f_{\\max} \\to n = \\log_2 q \\to R_b = n f_s \\to B_{\\min} = \\dfrac{R_b}{2\\log_2 M}$.</td>
              </tr>
              <tr>
                <td><b>2. Lọc Raised-Cosine &amp; Hệ số cuộn $\\alpha$</b></td>
                <td>Cho $R_b$, điều chế $M$ mức, băng thông kênh $B$</td>
                <td>$R_s = \\dfrac{R_b}{\\log_2 M} \\to W = \\dfrac{R_s}{2}$ (cơ sở) $\\to B = W(1+\\alpha) \\iff \\alpha = \\dfrac{B}{W} - 1 \\in [0,1]$.</td>
              </tr>
              <tr>
                <td><b>3. Bộ lọc Phù hợp xung bậc thang $s(t)$</b></td>
                <td>Cho đồ thị $s(t)$ trên $[0, T]$, tìm $h(t)$, vẽ $y(t)$, $\\text{SNR}_{\\max}$</td>
                <td>$h(t) = s(T-t)$; $y(t) = \\int s(\\tau)h(t-\\tau)d\\tau$ đối xứng qua $t=T$; đỉnh $y(T) = E_s = \\int_0^T s^2(t)dt$; $\\text{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$.</td>
              </tr>
              <tr>
                <td><b>4. Thiết kế Công suất / Tốc độ từ BER</b></td>
                <td>Cho $P_b \\le Q(z)$, $N_0/2$, công suất $P_r$ (hoặc $R_b$)</td>
                <td>BPSK/2-PAM: $\\dfrac{2E_b}{N_0} = z^2 \\implies E_b = \\dfrac{z^2 N_0}{2} \\to R_{b,\\max} = \\dfrac{P_r}{E_b}$ (hoặc $P_{r,\\min} = E_b R_b$).</td>
              </tr>
              <tr>
                <td><b>5. Gram–Schmidt &amp; Khoảng cách $d_{\\min}$</b></td>
                <td>Cho 3–4 dạng sóng hoặc véc-tơ $\\mathbf{s}_1, \\mathbf{s}_2, \\mathbf{s}_3$</td>
                <td>$\\phi_1 = s_1/\\|s_1\\|$; $g_k = s_k - \\sum_{j<k}\\langle s_k, \\phi_j\\rangle\\phi_j$, $\\phi_k = g_k/\\|g_k\\|$; $d_{\\min} = \\min_{i\\ne m}\\|\\mathbf{s}_i - \\mathbf{s}_m\\|$.</td>
              </tr>
              <tr>
                <td><b>6. Chòm sao 2D &amp; Quay / Tịnh tiến</b></td>
                <td>Cho tọa độ điểm hoặc quay $\\theta$ + dịch $\\mathbf{c}$</td>
                <td>$E_s = \\frac{1}{M}\\sum(x_i^2+y_i^2)$, $E_b = E_s/\\log_2 M$; quay + dịch giữ nguyên $d_{\\min}' = d_{\\min}$, nếu $\\bar{\\mathbf{s}}=\\mathbf{0}$ thì $E_s' = E_s + \\|\\mathbf{c}\\|^2$.</td>
              </tr>
              <tr>
                <td><b>7. Phân loại Fading &amp; Tham số OFDM</b></td>
                <td>Cho vận tốc $v$, $f_c$, $\\sigma_\\tau$ (hoặc $\\tau_{\\max}$), $N$ sóng mang</td>
                <td>$f_d = \\frac{(v/3.6)f_c}{3\\cdot 10^8}$, $T_c \\approx \\frac{0.423}{f_d}$, $B_c \\approx \\frac{1}{5\\sigma_\\tau}$; OFDM: $\\Delta f = B/N$, $T_{\\text{sym}} = 1/\\Delta f$, $T_{\\text{CP}} \\ge \\tau_{\\max}$, $R_b = \\frac{N\\log_2 M}{T_{\\text{sym}}+T_{\\text{CP}}}$.</td>
              </tr>
              <tr>
                <td><b>8. Đa truy nhập &amp; Trải phổ DSSS</b></td>
                <td>Cho $R_b$, tốc độ chip $R_c$ (hoặc thanh ghi $m$ tầng), $J/S$</td>
                <td>$L_{\\text{PN}} = 2^m - 1$; $G_p = R_c/R_b$, $G_{p,\\text{dB}} = 10\\log_{10}G_p$; $M_j = G_{p,\\text{dB}} - (E_b/J_0)_{\\text{req,dB}} - L_{\\text{sys}}$.</td>
              </tr>
            </tbody>
          </table>
        `,
      },
    ],
  },
];
