export const SLIDES_01_03 = [
  {
    id: '1',
    shortTitle: 'Hệ thống số, Lấy mẫu, PCM & Shannon',
    title: 'Giới thiệu Truyền thông số, Lấy mẫu Nyquist, PCM & Giới hạn Shannon',
    enTitle: '1. Introduction to Digital Communication',
    slidePages: '48 trang',
    proakisRef: 'Proakis & Salehi — Ch. 1, Ch. 7, Ch. 12',
    topics: [
      {
        id: '1-1',
        code: '1.1',
        title: 'Truyền thông Tương tự vs. Số & Kiến trúc 7 Khối Hệ thống',
        slideRef: 'Slide 1, tr. 3–14, 42',
        proakisRef: 'Ch. 1 (§1.1 – §1.3)',
        lead:
          'Truyền thông tương tự cố gắng sao chép y nguyên hình dạng vô hạn của sóng vật lý nên nhiễu cộng dồn qua từng chặng; ngược lại, truyền thông số chỉ phát một tập hữu hạn $M$ dạng sóng đã biết trước, cho phép máy thu "khôi phục sạch không lỗi" bằng bộ lấy mẫu và quyết định ngưỡng.',
        terms: [
          { term: 'Digital Waveform', vi: 'Dạng sóng số', def: 'Tập hữu hạn $M$ dạng sóng vật lý $\\{s_1(t), \\dots, s_M(t)\\}$ phát trên khoảng thời gian hữu hạn $T_s$.' },
          { term: 'Source Coding', vi: 'Mã hóa nguồn', def: 'Loại bỏ độ dư thừa thống kê của nguồn (PCM, Huffman, LZW) để giảm tốc độ bit $R_b$, tiết kiệm băng thông.' },
          { term: 'Channel Coding', vi: 'Mã hóa kênh (FEC)', def: 'Chủ động chèn thêm bit dư có cấu trúc toán học để máy thu tự phát hiện và sửa lỗi do kênh nhiễu.' },
          { term: 'Regenerative Repeater', vi: 'Trạm lặp tái tạo', def: 'Giải điều chế và khôi phục lại chuỗi bit $0/1$ sạch rồi phát mới, ngăn tạp âm tích lũy theo khoảng cách.' },
        ],
        quickFormulas: [
          { label: 'Số bit trên mỗi ký hiệu $M$ mức', tex: '$k = \\log_2 M \\iff M = 2^k\\text{ (ký hiệu)}$' },
          { label: 'Liên hệ tốc độ bit & tốc độ ký hiệu', tex: '$R_b = k \\cdot R_s = \\frac{\\log_2 M}{T_s}\\text{ (bit/s)}$' },
        ],
        examRecipe: [
          'Khi so sánh Tương tự vs. Số (câu hỏi tự luận kinh điển UET), luôn chia rõ <b>3 tiêu chí</b>: (1) Tập dạng sóng (vô hạn vs. hữu hạn $M$), (2) Cấu trúc máy thu (không có vs. có khối Lấy mẫu $t=kT$ & Quyết định ngưỡng), (3) Tích lũy nhiễu & băng thông.',
          'Vẽ sơ đồ 7 khối phải phân biệt ngược chiều hai khối mã hóa: <b>Mã hóa nguồn</b> cắt bỏ dư thừa $\\to$ tối ưu tốc độ; <b>Mã hóa kênh</b> thêm dư thừa kiểm soát $\\to$ tối ưu độ tin cậy.',
        ],
        lessonHtml: `
          <h2>1. Bản chất khác biệt giữa Truyền thông Tương tự và Truyền thông Số</h2>
          <p>Trong tự nhiên, tiếng nói, âm nhạc hay điện áp cảm biến là <b>tín hiệu tương tự (analog)</b> biến thiên liên tục với vô số biên độ khả dĩ. Ở hệ thống truyền tin tương tự (AM, FM cổ điển), bộ điều chế gắn trực tiếp bản tin liên tục $m(t)$ lên sóng mang. Bất kỳ tạp âm nhiệt $n(t)$ hay suy hao nào cộng vào trên đường truyền đều làm biến dạng vĩnh viễn dạng sóng, và bộ khuếch đại (amplifier) sẽ khuếch đại luôn cả nhiễu cùng tín hiệu.</p>
          <p>Ngược lại, <b>hệ thống truyền thông số (digital communication)</b> quy đổi mọi bản tin về chuỗi bit nhị phân, gom nhóm $k$ bit thành một ký hiệu (symbol) và ánh xạ vào một tập <b>hữu hạn</b> $M = 2^k$ dạng sóng chuẩn $\\{s_1(t), s_2(t), \\dots, s_M(t)\\}$ phát trong chu kỳ $T_s$. Nhờ máy thu biết trước chính xác "danh mục" $M$ dạng sóng chuẩn này, chỉ cần nhiễu chưa vượt quá nửa khoảng cách giữa hai dạng sóng, khối <b>Quyết định (Decision)</b> sẽ khôi phục lại đúng 100% ký hiệu gốc.</p>

          <table>
            <thead>
              <tr>
                <th>Tiêu chí đối chiếu</th>
                <th>Truyền tin Tương tự (Analog)</th>
                <th>Truyền tin Số (Digital)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Bản chất dạng sóng</b></td>
                <td>Vô số dạng sóng liên tục; thời lượng không chia khung rời rạc.</td>
                <td><b>Hữu hạn $M$ dạng sóng</b> xác định trên từng chu kỳ ký hiệu $T_s$.</td>
              </tr>
              <tr>
                <td><b>Khối đặc trưng hệ thống</b></td>
                <td>Đơn giản: <code>Nguồn → Điều chế → Kênh → Giải điều chế → Đích</code>.</td>
                <td>Có thêm <b>Ánh xạ ký hiệu (Symbol Mapping)</b> ở phát; <b>Lấy mẫu ($t=kT_s$) &amp; Quyết định (Decision)</b> ở thu.</td>
              </tr>
              <tr>
                <td><b>Khả năng chống nhiễu</b></td>
                <td>Kém; nhiễu cộng dồn tuyến tính qua các trạm khuếch đại.</td>
                <td>Vượt trội nhờ quyết định ngưỡng, trạm lặp tái tạo (regenerative repeater) và mã sửa lỗi FEC.</td>
              </tr>
              <tr>
                <td><b>Đánh đổi băng thông</b></td>
                <td>Chiếm băng thông hẹp hơn cho cùng nguồn tương tự thô.</td>
                <td>Đòi hỏi <b>băng thông rộng hơn</b> (nếu không nén) và yêu cầu <b>đồng bộ thời gian/pha</b> nghiêm ngặt.</td>
              </tr>
            </tbody>
          </table>

          <h2>2. Kiến trúc 7 Khối chuẩn của Hệ thống Truyền thông Số (Proakis Hình 1.6)</h2>
          <div class="svg-diagram-card">
            <svg viewBox="0 0 820 205" aria-label="Sơ đồ khối hệ thống truyền thông số">
              <defs>
                <marker id="arr1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="var(--accent)" />
                </marker>
              </defs>
              <!-- Top row: Transmitter -->
              <rect x="14" y="22" width="118" height="54" rx="10" fill="var(--surface)" stroke="var(--bd-strong)" stroke-width="1.5"/>
              <text x="73" y="46" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">Nguồn tin</text>
              <text x="73" y="63" text-anchor="middle" fill="var(--mut)" font-family="var(--font-ui)" font-size="10.5">(Analog / Rời rạc)</text>

              <line x1="132" y1="49" x2="168" y2="49" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr1)"/>

              <rect x="170" y="22" width="142" height="54" rx="10" fill="var(--ink-info-soft)" stroke="var(--ink-info)" stroke-width="1.5"/>
              <text x="241" y="45" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">1. Mã hóa nguồn</text>
              <text x="241" y="63" text-anchor="middle" fill="var(--mut)" font-family="var(--font-ui)" font-size="10.5">Loại dư thừa (PCM, nén)</text>

              <line x1="312" y1="49" x2="348" y2="49" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr1)"/>

              <rect x="350" y="22" width="146" height="54" rx="10" fill="var(--ink-ok-soft)" stroke="var(--ink-ok)" stroke-width="1.5"/>
              <text x="423" y="45" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">2. Mã hóa kênh</text>
              <text x="423" y="63" text-anchor="middle" fill="var(--mut)" font-family="var(--font-ui)" font-size="10.5">Thêm bit dư sửa lỗi (FEC)</text>

              <line x1="496" y1="49" x2="532" y2="49" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr1)"/>

              <rect x="534" y="22" width="142" height="54" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
              <text x="605" y="45" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">3. Bộ điều chế</text>
              <text x="605" y="63" text-anchor="middle" fill="var(--mut)" font-family="var(--font-ui)" font-size="10.5">Bit → Sóng s_m(t)</text>

              <!-- Channel on right turning down -->
              <path d="M676,49 L748,49 L748,152 L678,152" fill="none" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr1)"/>
              <rect x="694" y="80" width="112" height="44" rx="10" fill="var(--ink-err-soft)" stroke="var(--ink-err)" stroke-width="1.5"/>
              <text x="750" y="100" text-anchor="middle" fill="var(--ink-err)" font-family="var(--font-ui)" font-size="11.8" font-weight="700">4. Kênh truyền</text>
              <text x="750" y="116" text-anchor="middle" fill="var(--fg-body)" font-family="var(--font-ui)" font-size="10.2">Méo H(f) + AWGN</text>

              <!-- Bottom row: Receiver -->
              <rect x="534" y="125" width="142" height="54" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
              <text x="605" y="148" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">5. Giải điều chế</text>
              <text x="605" y="166" text-anchor="middle" fill="var(--mut)" font-family="var(--font-ui)" font-size="10.5">MF / Tương quan + Lấy mẫu</text>

              <line x1="534" y1="152" x2="498" y2="152" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr1)"/>

              <rect x="350" y="125" width="146" height="54" rx="10" fill="var(--ink-ok-soft)" stroke="var(--ink-ok)" stroke-width="1.5"/>
              <text x="423" y="148" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">6. Giải mã kênh</text>
              <text x="423" y="166" text-anchor="middle" fill="var(--mut)" font-family="var(--font-ui)" font-size="10.5">Syndrome / Viterbi</text>

              <line x1="350" y1="152" x2="314" y2="152" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr1)"/>

              <rect x="170" y="125" width="142" height="54" rx="10" fill="var(--ink-info-soft)" stroke="var(--ink-info)" stroke-width="1.5"/>
              <text x="241" y="148" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">7. Giải mã nguồn</text>
              <text x="241" y="166" text-anchor="middle" fill="var(--mut)" font-family="var(--font-ui)" font-size="10.5">Giải nén / Tái tạo</text>

              <line x1="170" y1="152" x2="134" y2="152" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr1)"/>

              <rect x="14" y="125" width="118" height="54" rx="10" fill="var(--surface)" stroke="var(--bd-strong)" stroke-width="1.5"/>
              <text x="73" y="148" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">Đích nhận</text>
              <text x="73" y="166" text-anchor="middle" fill="var(--mut)" font-family="var(--font-ui)" font-size="10.5">Bản tin khôi phục</text>
            </svg>
            <div class="svg-caption">Hình 1.1: Sơ đồ khối đối xứng của hệ thống truyền thông số hoàn chỉnh (Slide 1 tr. 14 &amp; Proakis Hình 1.6).</div>
          </div>

          <div class="proof-box">
            <div class="proof-head">Giải thích nghịch lý hai bộ mã hóa (Hay hỏi vấn đáp &amp; tự luận)</div>
            Tại sao <b>Mã hóa nguồn</b> vừa mới cắt bỏ độ dư thừa thì ngay sau đó <b>Mã hóa kênh</b> lại chèn thêm bit dư thừa? Vì độ dư thừa tự nhiên của tiếng nói/hình ảnh là <i>ngẫu nhiên, không có cấu trúc đại số</i> nên máy thu không thể dùng nó để giải phương trình tìm vị trí bit sai. Ta phải nén sạch dư thừa thô trước, rồi chèn lại một lượng dư thừa nhỏ nhưng <b>có cấu trúc đại số chặt chẽ</b> (ma trận $H$, đa thức $g(X)$, lưới Trellis) để sửa lỗi hiệu quả gấp bội!
          </div>

          <div class="trap-box">
            <div class="trap-head">Bẫy nhận định đề thi UET</div>
            <ul>
              <li><b>"Trong truyền thông số, số lượng dạng sóng phát khả dĩ là vô hạn"</b> $\\to$ <b>SAI</b> (luôn hữu hạn $M$ dạng sóng).</li>
              <li><b>"Tín hiệu tương tự như tiếng nói không thể truyền qua hệ thống số"</b> $\\to$ <b>SAI</b> (chỉ cần qua ADC: Lấy mẫu $\\to$ Lượng tử $\\to$ Mã hóa PCM).</li>
              <li><b>"Bộ chuyển đổi điện – không điện (microphone, loa, cảm biến) gọi là Repeater"</b> $\\to$ <b>SAI</b> (đó là <b>Transducer</b>; còn <b>Repeater</b> = Receiver + Amplifier/Regenerator + Transmitter).</li>
            </ul>
          </div>
        `,
      },
      {
        id: '1-2',
        code: '1.2',
        title: 'Định lý Lấy mẫu Nyquist–Shannon, Lọc Chống chồng phổ & Băng cơ sở vs. Thông dải',
        slideRef: 'Slide 1, tr. 15–24, 43',
        proakisRef: 'Ch. 7 (§7.1)',
        lead:
          'Lấy mẫu đều trong miền thời gian với chu kỳ $T_s$ tương đương với việc nhân bản phổ gốc $X(f)$ lặp lại tuần hoàn tại mọi bội số $k f_s$ trong miền tần số. Nếu hai bản sao phổ lân cận đè lên nhau ($f_s < 2f_{\\max}$), thông tin ở vùng chồng lấn bị hỏng vĩnh viễn và không bộ lọc phía thu nào cứu lại được.',
        terms: [
          { term: 'Nyquist Rate', vi: 'Tốc độ lấy mẫu Nyquist', def: 'Tần số lấy mẫu tối thiểu $f_N = 2f_{\\max} = 2W$ để không xảy ra chồng phổ.' },
          { term: 'Aliasing', vi: 'Hiện tượng chồng phổ', def: 'Thành phần tần số cao bị "gập" (fold) xuống giả dạng thành tần số thấp khi $f_s < 2f_{\\max}$.' },
          { term: 'Anti-Aliasing Filter', vi: 'Bộ lọc chống chồng phổ', def: 'Bộ lọc thông thấp tương tự (Analog LPF) đặt <b>trước bộ lấy mẫu</b> để cắt sạch mọi tần số vượt quá $f_s/2$.' },
          { term: 'Baseband vs. Passband', vi: 'Băng cơ sở vs. Thông dải', def: 'Băng cơ sở truyền quanh $0\\text{ Hz}$ (cáp đồng, quang); thông dải dịch phổ lên quanh sóng mang $f_c \\gg W$ (vô tuyến).' },
        ],
        quickFormulas: [
          { label: 'Điều kiện lấy mẫu Nyquist–Shannon', tex: '$f_s \\ge 2f_{\\max} \\iff T_s \\le \\frac{1}{2f_{\\max}}$' },
          { label: 'Phổ sau lấy mẫu xung lý tưởng', tex: '$X_s(f) = f_s \\sum_{k=-\\infty}^{\\infty} X(f - k f_s)$' },
          { label: 'Quan hệ băng thông Thông dải & Cơ sở', tex: '$B_{\\text{passband}} = 2 B_{\\text{baseband}}$ (với điều chế hai biên DSB/PSK/QAM)' },
        ],
        examRecipe: [
          'Đề cho tín hiệu thoại chuẩn PSTN giới hạn tới $f_{\\max} = 3.4\\text{ kHz}$ (hoặc $4\\text{ kHz}$) $\\implies$ tốc độ Nyquist lý thuyết $f_N = 6.8\\text{ kHz}$, chuẩn viễn thông lấy dư dải bảo vệ $f_s = 8\\text{ kHz}$ ($T_s = 125\\text{ }\\mu\\text{s}$).',
          'Nhớ vị trí 2 bộ lọc LPF: <b>Trước bộ lấy mẫu ở phát</b> là <i>Anti-aliasing filter</i>; <b>sau giải mã ở thu</b> là <i>Reconstruction (smoothing) filter</i>.',
        ],
        lessonHtml: `
          <h2>1. Định lý Lấy mẫu Nyquist–Shannon và Trực giác Miền Tần số</h2>
          <p>Xét tín hiệu tương tự liên tục $x(t)$ có phổ giới hạn băng nghiêm ngặt trong $[-W, W]$ (tức $X(f) = 0$ với mọi $|f| > W$, hay $f_{\\max} = W$). Khi lấy mẫu lý tưởng bằng lược Dirac $x_s(t) = x(t)\\sum_{n=-\\infty}^{\\infty}\\delta(t - nT_s)$ với tần số lấy mẫu $f_s = 1/T_s$, phép nhân miền thời gian biến thành phép tích chập miền tần số, tạo ra vô hạn bản sao dịch tần:</p>
          $$X_s(f) = \\frac{1}{T_s} \\sum_{k=-\\infty}^{\\infty} X(f - k f_s) = f_s \\sum_{k=-\\infty}^{\\infty} X(f - k f_s)$$

          <div class="thm-box">
            <div class="thm-head">Định lý Lấy mẫu Nyquist–Shannon</div>
            Bản sao trung tâm ($k=0$, trải trên $[-W, W]$) và bản sao kế cận ($k=1$, trải trên $[f_s - W, f_s + W]$) không đè lên nhau khi và chỉ khi mép phải $W \\le$ mép trái $f_s - W$, tức là:
            $$f_s \\ge 2W = 2f_{\\max} \\quad \\Longleftrightarrow \\quad T_s = \\frac{1}{f_s} \\le \\frac{1}{2f_{\\max}}$$
            Khi thỏa điều kiện này, tín hiệu gốc $x(t)$ được khôi phục <b>chính xác hoàn toàn</b> từ chuỗi mẫu $x(nT_s)$ qua bộ lọc thông thấp lý tưởng băng thông $W$ (nội suy $\\text{sinc}$):
            $$x(t) = \\sum_{n=-\\infty}^{\\infty} x(nT_s)\\,\\text{sinc}\\!\\left(\\frac{t - nT_s}{T_s}\\right)$$
          </div>

          <h2>2. Hiện tượng Chồng phổ (Aliasing) và Vị trí Bộ lọc Chống chồng phổ</h2>
          <p>Tín hiệu vật lý thực tế (tiếng nói kèm tạp âm môi trường, xung hữu hạn thời gian) không bao giờ giới hạn băng tuyệt đối. Nếu đưa thẳng vào bộ lấy mẫu, mọi thành phần tần số $f > f_s/2$ sẽ bị gập ngược vào dải $[0, f_s/2]$ tại tần số giả $f_{\\text{alias}} = |f - k f_s|$.</p>
          <ul>
            <li><b>Bắt buộc ở phía phát:</b> Phải đặt <b>Bộ lọc thông thấp chống chồng phổ (Anti-Aliasing Analog LPF)</b> có tần số cắt $f_{\\text{cut}} \\le f_s/2$ ngay <b>TRƯỚC</b> khâu lấy mẫu để cắt bỏ đuôi phổ cao tần trước khi rời rạc hóa.</li>
            <li><b>Trên thực tế:</b> Vì bộ lọc tương tự không có sườn dốc thẳng đứng (brick-wall), ta luôn chọn <b>lấy mẫu dư (oversampling)</b> $f_s > 2f_{\\max}$ để tạo khoảng tần số bảo vệ (guard band) cho sườn suy giảm của bộ lọc (ví dụ âm thanh CD có $f_{\\max} = 20\\text{ kHz}$ nhưng lấy mẫu ở $f_s = 44.1\\text{ kHz}$).</li>
          </ul>

          <h2>3. Đối ngẫu Thời gian – Tần số &amp; Truyền dẫn Băng cơ sở vs. Thông dải</h2>
          <p>Theo tính chất co giãn của biến đổi Fourier $\\mathcal{F}\\{g(at)\\} = \\frac{1}{|a|}G(f/a)$: xung càng hẹp trong miền thời gian (tốc độ bit càng cao) thì phổ của nó càng phình rộng trong miền tần số. Đặc biệt, <b>nguyên lý bất định Fourier</b> khẳng định: <i>không một tín hiệu khác không nào vừa tồn tại trong khoảng thời gian hữu hạn lại vừa có băng thông hữu hạn tuyệt đối</i> (ví dụ xung chữ nhật độ rộng $T$ có phổ $T\\,\\text{sinc}(fT)$ trải dài tới $\\pm\\infty$).</p>

          <table>
            <thead>
              <tr>
                <th>Phương thức</th>
                <th>Miền phổ chiếm dụng</th>
                <th>Môi trường &amp; Lý do vật lý (Slide 1 tr. 23–24, 43)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Truyền dẫn Băng cơ sở (Baseband)</b></td>
                <td>Tập trung quanh $0\\text{ Hz}$ đến $B$ (kênh thông thấp).</td>
                <td>Truyền trực tiếp dạng xung điện/quang qua <b>cáp xoắn, cáp đồng trục, sợi quang</b> cự ly ngắn–trung bình.</td>
              </tr>
              <tr>
                <td><b>Truyền dẫn Thông dải (Passband)</b></td>
                <td>Dịch lên quanh sóng mang $f_c \\gg B$, chiếm $[f_c - B, f_c + B]$ (rộng gấp đôi: $2B$).</td>
                <td>Bắt buộc cho <b>vô tuyến không gian</b> vì: (1) kích thước anten bức xạ hiệu quả cỡ $\\lambda/4 = c/(4f_c)$ (ở $3\\text{ kHz}$ anten dài tới $25\\text{ km}$!), (2) ghép kênh chia tần (FDM) để nhiều đài phát đồng thời không lẫn nhau.</td>
              </tr>
            </tbody>
          </table>
        `,
      },
      {
        id: '1-3',
        code: '1.3',
        title: 'Số hóa Nguồn PCM: Lượng tử hóa, Tốc độ bit & Chứng minh SQNR',
        slideRef: 'Slide 1, tr. 16–18',
        proakisRef: 'Ch. 7 (§7.2 – §7.3)',
        lead:
          'Mỗi bit lượng tử tăng thêm chia đôi bước lượng tử $\\Delta$, làm công suất nhiễu lượng tử $\\Delta^2/12$ giảm đi 4 lần — tương đương tăng tỉ số tín hiệu trên nhiễu lượng tử (SQNR) thêm đúng $10\\log_{10}4 = 6.02\\text{ dB/bit}$!',
        terms: [
          { term: 'Quantization', vi: 'Lượng tử hóa', def: 'Làm tròn biên độ liên tục của mẫu $x(nT_s)$ về một trong $q = L = 2^n$ mức rời rạc hữu hạn (gây sai số không thuận nghịch).' },
          { term: 'PCM (Pulse Code Modulation)', vi: 'Điều chế xung mã', def: 'Chuỗi 3 bước số hóa: Lấy mẫu ($f_s$) $\\to$ Lượng tử hóa ($q = 2^n$ mức) $\\to$ Mã hóa từ mã nhị phân $n$ bit/mẫu.' },
          { term: 'SQNR', vi: 'Tỉ số Tín hiệu trên Nhiễu lượng tử', def: 'Tỉ số giữa công suất tín hiệu gốc và phương sai sai số làm tròn $\\sigma_q^2 = \\Delta^2/12$.' },
        ],
        quickFormulas: [
          { label: 'Số bit mã hóa cho $q$ mức lượng tử', tex: '$n = \\lceil \\log_2 q \\rceil\\text{ (bit/mẫu)}$' },
          { label: 'Tốc độ dòng bit PCM đầu ra', tex: '$R_b = n \\cdot f_s = f_s \\log_2 q\\text{ (bit/s)}$' },
          { label: 'SQNR lượng tử hóa đều sóng sin toàn dải', tex: '$\\text{SQNR}_{\\text{dB}} = 6.02\\,n + 1.76\\text{ (dB)}$' },
        ],
        examRecipe: [
          'Bước 1: Đọc kỹ đề cho sẵn $f_s$ hay cho $f_{\\max}$ (nếu cho $f_{\\max}$ và "lấy mẫu Nyquist" thì $f_s = 2f_{\\max}$; nếu lấy mẫu vượt $p\\%$ thì $f_s = (1 + p/100)\\cdot 2f_{\\max}$).',
          'Bước 2: Tính $n = \\log_2 q$ (ví dụ $q = 64 \\implies n = 6$; $q = 128 \\implies n = 7$; $q = 256 \\implies n = 8$). Nếu đề cho điều kiện $\\text{SQNR} \\ge S_0\\text{ dB}$, giải $6.02n + 1.76 \\ge S_0$ rồi lấy số nguyên $n$ nhỏ nhất!',
          'Bước 3: Tính $R_b = n \\cdot f_s$, sau đó nối sang công thức băng thông Nyquist $M$-PAM: $B_{\\min} = \\frac{R_b}{2\\log_2 M}$.',
        ],
        lessonHtml: `
          <h2>1. Chuỗi 3 Bước Số hóa PCM (Pulse Code Modulation)</h2>
          <p>Để biến tín hiệu tương tự $x(t) \\in [-x_{\\max}, +x_{\\max}]$ thành luồng bit nhị phân truyền đi trên kênh số, bộ biến đổi ADC thực hiện tuần tự:</p>
          <ol>
            <li><b>Lấy mẫu (Sampling):</b> Rời rạc hóa trục thời gian ở tần số $f_s \\ge 2f_{\\max}$, tạo ra $f_s$ mẫu/giây.</li>
            <li><b>Lượng tử hóa đều (Uniform Quantization):</b> Chia dải biên độ $[-x_{\\max}, x_{\\max}]$ (độ rộng $2x_{\\max}$) thành $q$ (còn ký hiệu là $L$) khoảng đều nhau, mỗi khoảng có bước lượng tử $\\Delta = \\frac{2x_{\\max}}{q}$. Mỗi mẫu được làm tròn về tâm khoảng chứa nó.</li>
            <li><b>Mã hóa nhị phân (Encoding):</b> Gán cho mỗi mức lượng tử một từ mã nhị phân dài $n = \\log_2 q$ bit (thường dùng mã Gray hoặc nhị phân bù 2).</li>
          </ol>

          <div class="thm-box">
            <div class="thm-head">Công thức Tốc độ Bit PCM chuẩn phòng thi</div>
            $$q = 2^n \\iff n = \\log_2 q \\text{ (bit/mẫu)}, \\qquad R_b = n \\cdot f_s = f_s \\log_2 q \\text{ (bit/s)}$$
            <i>Chuẩn thoại viễn thông G.711:</i> $f_s = 8\\text{ kHz}$, $q = 256\\text{ mức}$ ($n = 8\\text{ bit}$) $\\implies R_b = 8 \\times 8 = 64\\text{ kb/s}$.
          </div>

          <h2>2. Chứng minh Công thức Kinh điển $\\text{SQNR}_{\\text{dB}} = 6.02n + 1.76\\text{ dB}$ (Proakis §7.2)</h2>
          <div class="proof-box">
            <div class="proof-head">Dẫn giải ngắn gọn từ Giáo trình Proakis–Salehi</div>
            <ul>
              <li>Khi số mức $q = 2^n$ đủ lớn, sai số làm tròn $e = x - x_q$ phân bố đều trên $[-\\Delta/2, +\\Delta/2]$. Phương sai (công suất) nhiễu lượng tử là:
              $$\\sigma_q^2 = \\int_{-\\Delta/2}^{\\Delta/2} e^2 \\frac{1}{\\Delta}\\,de = \\frac{\\Delta^2}{12} = \\frac{(2x_{\\max}/2^n)^2}{12} = \\frac{x_{\\max}^2}{3 \\cdot 2^{2n}}$$</li>
              <li>Xét tín hiệu hình sin toàn dải $x(t) = x_{\\max}\\cos(2\\pi f_0 t)$ có công suất trung bình $P_s = \\frac{x_{\\max}^2}{2}$.</li>
              <li>Tỉ số tín hiệu trên nhiễu lượng tử là:
              $$\\text{SQNR} = \\frac{P_s}{\\sigma_q^2} = \\frac{x_{\\max}^2 / 2}{x_{\\max}^2 / (3 \\cdot 2^{2n})} = \\frac{3}{2} \\cdot 2^{2n}$$</li>
              <li>Đổi sang decibel: $\\text{SQNR}_{\\text{dB}} = 10\\log_{10}(1.5) + 20n\\log_{10}(2) = \\mathbf{1.76 + 6.02\\,n\\text{ (dB)}}$.</li>
            </ul>
          </div>
          <p><i>Mở rộng thực tế:</i> Tiếng nói con người có biên độ nhỏ xuất hiện nhiều hơn biên độ lớn nên lượng tử đều bị thiệt SQNR ở âm nhỏ. Vì vậy chuẩn thoại thực tế dùng <b>lượng tử hóa không đều (Companding: luật $\\mu$-law ở Bắc Mỹ/Nhật và $A$-law ở Châu Âu/Việt Nam)</b> để nén biên độ lớn, giãn biên độ nhỏ trước khi lượng tử đều, giữ SQNR gần như hằng số trên dải động rộng.</p>

          <div class="example-box">
            <div class="example-head">Ví dụ mẫu chuẩn Đề thi UET (Đề 01 &amp; GK 2023–2024)</div>
            <b>Đề bài:</b> Tín hiệu tương tự giới hạn tần số tới $4\\text{ kHz}$ được lấy mẫu ở tốc độ Nyquist, lượng tử hóa $64$ mức và mã hóa PCM. Tính tốc độ bit $R_b$ và băng thông Nyquist tối thiểu nếu truyền qua kênh băng cơ sở bằng PAM có $M = 2, 8, 16$ mức.<br/>
            <b>Giải nhanh:</b>
            <ul>
              <li>Tần số lấy mẫu Nyquist: $f_s = 2f_{\\max} = 2 \\times 4 = 8\\text{ kHz}$.</li>
              <li>Số bit/mẫu: $n = \\log_2 64 = 6\\text{ bit/mẫu} \\implies R_b = 6 \\times 8 = \\mathbf{48\\text{ kb/s}}$.</li>
              <li>Băng thông Nyquist tối thiểu $B_{\\min} = \\frac{R_s}{2} = \\frac{R_b}{2\\log_2 M}$:
                <ul>
                  <li>Với $M = 2$ ($1$ bit/xung): $B_{\\min} = 48 / 2 = \\mathbf{24\\text{ kHz}}$.</li>
                  <li>Với $M = 8$ ($3$ bit/xung): $B_{\\min} = 48 / (2\\times 3) = \\mathbf{8\\text{ kHz}}$.</li>
                  <li>Với $M = 16$ ($4$ bit/xung): $B_{\\min} = 48 / (2\\times 4) = \\mathbf{6\\text{ kHz}}$.</li>
                </ul>
              </li>
            </ul>
          </div>
        `,
      },
      {
        id: '1-4',
        code: '1.4',
        title: 'Ba Định lý Giới hạn Cơ bản của Shannon & Ngưỡng tuyệt đối -1.59 dB',
        slideRef: 'Slide 1, tr. 26–34 & Slide 9, tr. 20–30',
        proakisRef: 'Ch. 12 (§12.1 – §12.4)',
        lead:
          'Năm 1948, Claude Shannon chứng minh một chân lý gây chấn động: nhiễu kênh truyền KHÔNG bắt buộc chúng ta phải chấp nhận lỗi bit! Miễn là tốc độ truyền $R_b$ nhỏ hơn dung lượng kênh $C = B\\log_2(1 + \\text{SNR})$, luôn tồn tại bộ mã kênh đưa xác suất lỗi $P_e \\to 0$.',
        terms: [
          { term: 'Entropy H(X)', vi: 'Entropy nguồn tin', def: 'Lượng thông tin trung bình trên mỗi ký hiệu của nguồn rời rạc không nhớ (DMS), đo bằng bit/ký hiệu.' },
          { term: 'Channel Capacity C', vi: 'Dung lượng kênh', def: 'Tốc độ truyền tin cậy tối đa (bit/s) qua kênh nhiễu với xác suất lỗi nhỏ tùy ý.' },
          { term: 'Spectral Efficiency η', vi: 'Hiệu suất phổ', def: '$\\eta = R_b / B$ (bit/s/Hz) — số bit truyền được trên mỗi Hz băng thông trong 1 giây.' },
          { term: 'Shannon Limit (-1.59 dB)', vi: 'Giới hạn Shannon tuyệt đối', def: 'Giá trị $E_b/N_0 = \\ln 2 \\approx 0.693 \\leftrightarrow -1.59\\text{ dB}$ nhỏ nhất để có thể truyền tin không lỗi khi $B \\to \\infty$.' },
        ],
        quickFormulas: [
          { label: 'Entropy nguồn DMS & Định lý Shannon I', tex: '$H(X) = -\\sum_{i=1}^M p_i \\log_2 p_i \\le \\bar{L}_{\\text{lossless}}$' },
          { label: 'Dung lượng kênh AWGN (Shannon–Hartley)', tex: '$C = B \\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right)\\text{ (bit/s)}$' },
          { label: 'Giới hạn khi $B \\to \\infty$ & Ngưỡng $E_b/N_0$', tex: '$C_\\infty = \\frac{P}{N_0 \\ln 2} \\approx 1.443\\frac{P}{N_0}, \\quad (E_b/N_0)_{\\min} = -1.59\\text{ dB}$' },
        ],
        examRecipe: [
          'Khi đề tự luận hỏi <b>"Các cách viết công thức Shannon về dung lượng kênh và ý nghĩa"</b> (Đề Luyện tập UETCHIP Câu 1D), hãy trình bày đủ 3 dạng: (1) Dạng công suất $C = B\\log_2(1 + S/N)$, (2) Dạng mật độ nhiễu $C = B\\log_2(1 + P/(N_0B))$ để xét $B \\to \\infty$, và (3) Dạng hiệu suất phổ theo $E_b/N_0$: $\\frac{C}{B} = \\log_2\\!\\left(1 + \\frac{C}{B}\\frac{E_b}{N_0}\\right)$.',
          'Kiểm tra bẫy: $N_0$ trong công thức $N = N_0 B$ là PSD tạp âm <b>một phía</b> ($N_0\\text{ W/Hz}$). Nếu đề cho PSD hai phía $S_n(f) = N_0/2 = 10^{-8}\\text{ W/Hz}$ thì phải nhân 2 để có $N_0 = 2\\times 10^{-8}\\text{ W/Hz}$!',
        ],
        lessonHtml: `
          <h2>1. Định lý Mã hóa Nguồn của Shannon (Định lý Shannon I)</h2>
          <p>Xét nguồn rời rạc không nhớ (DMS) phát ra các ký hiệu $x_i$ với xác suất $p_i$ ($\\sum_{i=1}^M p_i = 1$). Lượng tin riêng của sự kiện $x_i$ là $I(x_i) = -\\log_2 p_i$ (bit) — sự kiện càng hiếm xảy ra càng mang nhiều thông tin. Trung bình kỳ vọng của lượng tin trên toàn bảng chữ cái gọi là <b>Entropy nguồn</b>:</p>
          $$H(X) = -\\sum_{i=1}^{M} p_i \\log_2 p_i \\quad (\\text{bit/ký hiệu}), \\qquad 0 \\le H(X) \\le \\log_2 M$$
          <p>Entropy đạt cực đại $\\log_2 M$ khi mọi ký hiệu <b>đồng xác suất</b> ($p_i = 1/M$). <b>Định lý mã hóa nguồn Shannon</b> khẳng định: mọi bộ mã nén không tổn hao (lossless, như mã Huffman — gán từ mã <i>ngắn</i> cho ký hiệu xác suất <i>cao</i>) đều có độ dài từ mã trung bình bị chặn dưới bởi Entropy: $\\bar{L} \\ge H(X)$.</p>

          <h2>2. Định lý Dung lượng Kênh AWGN (Shannon–Hartley) và 3 Dạng Viết Trọng Tâm</h2>
          <div class="thm-box">
            <div class="thm-head">Ba cách biểu diễn Công thức Shannon (Trọng tâm Tự luận UETCHIP 1D)</div>
            <ol>
              <li><b>Dạng chuẩn theo Băng thông &amp; SNR:</b>
                $$C = B \\log_2\\!\\left(1 + \\text{SNR}\\right) = B \\log_2\\!\\left(1 + \\frac{P}{N}\\right) \\quad (\\text{bit/s})$$
                <i>Ý nghĩa:</i> Cho thấy sự đánh đổi giữa băng thông $B$ và tỉ số tín hiệu/tạp âm. Khi SNR rất lớn, tăng gấp đôi băng thông hiệu quả hơn nhiều so với tăng gấp đôi công suất (do $B$ nằm ngoài $\\log_2$, còn $P$ nằm trong $\\log_2$).</li>
              <li><b>Dạng hiển thị mật độ tạp âm trắng $N = N_0 B$:</b>
                $$C = B \\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right) \\quad (\\text{bit/s})$$
                <i>Ý nghĩa:</i> Mở băng thông $B$ làm tăng hệ số nhân bên ngoài nhưng đồng thời thu thêm tạp âm $N_0 B$ làm giảm SNR bên trong $\\log_2$!</li>
              <li><b>Dạng chuẩn hóa Hiệu suất phổ $\\eta = C/B$ theo $E_b/N_0$:</b> Thay $P = E_b \\cdot C$ vào công thức (2):
                $$\\eta_{\\max} = \\frac{C}{B} = \\log_2\\!\\left(1 + \\frac{C}{B}\\cdot\\frac{E_b}{N_0}\\right) \\iff \\frac{E_b}{N_0} = \\frac{2^{\\eta_{\\max}} - 1}{\\eta_{\\max}}$$
                <i>Ý nghĩa:</i> Xác lập biểu đồ mặt phẳng băng thông – công suất của mọi chuẩn điều chế &amp; mã hóa hiện đại (5G LDPC, Polar, Turbo).</li>
            </ol>
          </div>

          <h2>3. Chứng minh Giới hạn $B \\to \\infty$ và Con số Huyền thoại $-1.59\\text{ dB}$</h2>
          <div class="proof-box">
            <div class="proof-head">Chứng minh 3 dòng cần thuộc lòng</div>
            Đặt $x = \\frac{P}{N_0 B}$. Khi $B \\to \\infty$ (với công suất phát $P$ hữu hạn cố định) thì $x \\to 0$. Áp dụng giới hạn cơ bản $\\lim_{x \\to 0}\\frac{\\ln(1+x)}{x} = 1$:
            $$C_\\infty = \\lim_{B \\to \\infty} B \\frac{\\ln\\!\\left(1 + \\frac{P}{N_0 B}\\right)}{\\ln 2} = \\frac{P}{N_0 \\ln 2} \\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = \\frac{P}{N_0 \\ln 2} \\approx 1.4427\\,\\frac{P}{N_0}$$
            Để truyền tin không lỗi ở tốc độ $R_b \\le C_\\infty$, thay $P = E_b R_b \\le C_\\infty N_0 \\ln 2 \\implies R_b \\le \\frac{E_b R_b}{N_0 \\ln 2}$, rút gọn $R_b$ hai vế:
            $$\\frac{E_b}{N_0} \\ge \\ln 2 \\approx 0.6931 \\quad \\xrightarrow{10\\log_{10}} \\quad \\left(\\frac{E_b}{N_0}\\right)_{\\min} = -1.59\\text{ dB}$$
          </div>

          <div class="trap-box">
            <div class="trap-head">Hai bẫy kinh điển trong đề thi</div>
            <ul>
              <li><b>Bẫy 1:</b> <i>"Mở rộng băng thông kênh $B \\to \\infty$ thì dung lượng kênh $C \\to \\infty$"</i> $\\to$ <b>SAI!</b> Dung lượng bị bão hòa ở cận trên hữu hạn $1.443\\,P/N_0$.</li>
              <li><b>Bẫy 2:</b> <i>"Khi $R_b > C$, dùng bộ mã sửa lỗi đủ dài vẫn có thể đưa xác suất lỗi $P_e \\to 0$"</i> $\\to$ <b>SAI!</b> Định lý đảo của Shannon chứng minh khi $R_b > C$, xác suất lỗi luôn bị chặn dưới bởi một hằng số dương bất chấp mọi thuật toán mã hóa.</li>
            </ul>
          </div>
        `,
      },
    ],
  },
  {
    id: '2',
    shortTitle: 'Kênh AWGN giới hạn băng, Nyquist & MF',
    title: 'Truyền dẫn qua Kênh AWGN Giới hạn băng, Tiêu chuẩn Nyquist, Raised-Cosine & Matched Filter',
    enTitle: '2. Digital Transmission through Bandlimited AWGN channel',
    slidePages: '55 trang',
    proakisRef: 'Proakis & Salehi — Ch. 8 (§8.2, §8.3, §8.5) & Ch. 10',
    topics: [
      {
        id: '2-1',
        code: '2.1',
        title: 'Kênh Giới hạn băng, Nhiễu xuyên ký hiệu (ISI) & Tiêu chuẩn Nyquist thứ nhất',
        slideRef: 'Slide 2, tr. 4–22',
        proakisRef: 'Ch. 10 (§10.1 – §10.2)',
        lead:
          'Khi xung chữ nhật đi qua kênh giới hạn băng thông, nó bị kéo đuôi trải dài sang các chu kỳ ký hiệu kế tiếp gây nhiễu xuyên ký hiệu (ISI). Ý tưởng thiên tài của Nyquist là: không cần ép đuôi xung tắt hẳn về 0 mọi lúc, chỉ cần ép đuôi xung cắt trục hoành đúng bằng 0 tại các thời điểm lấy mẫu $t = nT_s$ ($n \\ne 0$)!',
        terms: [
          { term: 'ISI (Inter-Symbol Interference)', vi: 'Nhiễu xuyên ký hiệu', def: 'Đuôi của các xung ký hiệu trước và sau tràn sang làm sai lệch mẫu thu tại thời điểm $t = kT_s$.' },
          { term: 'Nyquist First Criterion', vi: 'Tiêu chuẩn Nyquist thứ nhất', def: 'Điều kiện cần và đủ để không ISI tại $t = kT_s$: $p(nT_s) = \\delta_{n0} \\iff \\sum_m P(f - mR_s) = T_s$.' },
          { term: 'Minimum Nyquist Bandwidth', vi: 'Băng thông Nyquist tối thiểu', def: 'Băng thông băng cơ sở hẹp nhất truyền tốc độ $R_s$ không ISI: $W_{\\min} = R_s / 2\\text{ (Hz)}$.' },
        ],
        quickFormulas: [
          { label: 'Hàm truyền xung tổng hợp toàn tuyến', tex: '$P(f) = H_T(f)\\cdot H_C(f)\\cdot H_R(f)$' },
          { label: 'Tiêu chuẩn Nyquist không ISI (miền $t$ & $f$)', tex: '$p(nT_s) = \\delta_{n0} \\iff \\sum_{m=-\\infty}^{\\infty} P(f - mR_s) = T_s$' },
          { label: 'Băng thông Nyquist tối thiểu băng cơ sở', tex: '$B_{\\min} = W = \\frac{R_s}{2} = \\frac{R_b}{2\\log_2 M}\\text{ (Hz)}$' },
        ],
        examRecipe: [
          'Ghi nhớ: Ghép nối tiếp Lọc phát $\\to$ Kênh $\\to$ Lọc thu trong miền thời gian là phép <b>tích chập</b> $p(t) = h_T(t)*h_C(t)*h_R(t)$, nên trong miền tần số là phép <b>NHÂN</b> $P(f) = H_T(f)H_C(f)H_R(f)$ (đề hay bẫy là phép cộng!).',
          'Trong tiêu chuẩn Nyquist $\\sum P(f - mR_s) = T_s$, vế phải là hằng số <b>khác 0</b> ($T_s = 1/R_s$ nếu chuẩn hóa $p(0)=1$), tuyệt đối không phải bằng 0!',
        ],
        lessonHtml: `
          <h2>1. Phương trình Mẫu thu và Bản chất Nhiễu xuyên ký hiệu (ISI)</h2>
          <p>Xét chuỗi ký hiệu điều chế biên độ $I_n$ phát cách nhau chu kỳ $T_s = 1/R_s$ qua bộ lọc phát $H_T(f)$, kênh truyền giới hạn băng $H_C(f)$ (cộng tạp âm Gauss trắng $w(t)$) và bộ lọc thu $H_R(f)$. Gọi xung tổng hợp cuối tuyến là $p(t) = \\mathcal{F}^{-1}\\{H_T(f)H_C(f)H_R(f)\\}$. Khi lấy mẫu đầu ra bộ lọc thu tại thời điểm $t = kT_s$:</p>
          $$y(kT_s) = I_k\\,p(0) + \\underbrace{\\sum_{n \\ne k} I_n\\,p\\big((k - n)T_s\\big)}_{\\text{Nhiễu xuyên ký hiệu (ISI)}} + \\underbrace{\\nu(kT_s)}_{\\text{Tạp âm Gauss}}$$
          <p>Khác với tạp âm nhiệt $\\nu(kT_s)$, ISI là nhiễu <i>phụ thuộc vào chính dữ liệu phát</i>: nếu kênh bị giới hạn băng gắt mà tăng công suất phát lên gấp 10 lần thì cả tín hiệu $I_k p(0)$ lẫn đuôi ISI đều tăng gấp 10 lần — <b>tăng công suất không thể diệt được ISI!</b></p>

          <h2>2. Tiêu chuẩn Nyquist thứ nhất để Triệt tiêu Hoàn toàn ISI</h2>
          <div class="thm-box">
            <div class="thm-head">Định lý Nyquist chống ISI (Miền Thời gian &amp; Miền Tần số)</div>
            Số hạng ISI triệt tiêu với mọi chuỗi dữ liệu $\\{I_n\\}$ khi và chỉ khi xung tổng hợp $p(t)$ (chuẩn hóa $p(0)=1$) thỏa mãn:
            $$p(nT_s) = \\begin{cases} 1, & n = 0 \\\\ 0, & n = \\pm 1, \\pm 2, \\dots \\end{cases} \\quad \\Longleftrightarrow \\quad \\sum_{m=-\\infty}^{\\infty} P(f - mR_s) = T_s = \\frac{1}{R_s}, \\quad \\forall f \\in \\mathbb{R}$$
          </div>
          <p><b>Hệ quả Băng thông Nyquist tối thiểu:</b> Nếu kênh có băng thông $B < R_s/2$, các bản sao dịch tần $P(f - mR_s)$ cách nhau khoảng $R_s > 2B$ sẽ để lại những "khoảng trống bằng 0" trên trục tần số, khiến tổng $\\sum P(f - mR_s)$ không thể bằng hằng số $T_s$. Vậy <b>băng thông một phía tối thiểu tuyệt đối</b> để truyền tốc độ $R_s$ symbol/s không ISI là:</p>
          $$B_{\\min} = W = \\frac{R_s}{2} = \\frac{1}{2T_s} \\text{ (Hz)} \\quad \\Longleftrightarrow \\quad R_{s,\\max} = 2B \\text{ (baud)}$$

          <h2>3. Tại sao Nghiệm Nyquist Lý tưởng ($\\text{sinc}$) KHÔNG Dùng được trên Thực tế?</h2>
          <div class="proof-box">
            <div class="proof-head">Câu trả lời ăn điểm tuyệt đối (Câu 1a Đề Cuối kỳ UET 2023–2024 thầy Trịnh Anh Vũ)</div>
            Nghiệm đạt băng thông tối thiểu $W = R_s/2$ duy nhất là phổ hình chữ nhật lý tưởng $P(f) = T_s\\,\\text{rect}(f/R_s)$, ứng với xung miền thời gian $p(t) = \\text{sinc}(t/T_s) = \\frac{\\sin(\\pi t/T_s)}{\\pi t/T_s}$. Xung này <b>không thể dùng trên thực tế</b> vì <b>2 lý do vật lý chí mạng</b>:
            <ol>
              <li><b>Không khả thi vật lý (Non-causal &amp; Non-realizable):</b> Phổ chữ nhật có sườn cắt thẳng đứng ở $|f| = R_s/2$ đòi hỏi đáp ứng xung trải dài từ $t = -\\infty$ đến $+\\infty$ (không nhân quả); mọi phép cắt cụt hữu hạn đều làm gợn sóng phổ (hiện tượng Gibbs) và phá vỡ tính không ISI.</li>
              <li><b>Đuôi xung suy giảm cực chậm theo $1/|t|$ gây nhạy chí mạng với sai số đồng bộ thời gian (Timing Jitter):</b> Nếu máy thu lấy mẫu lệch một lượng rất nhỏ $t = kT_s + \\Delta t$ ($\\Delta t \\ne 0$), các điểm lấy mẫu lệch khỏi điểm cắt không, và tổng chuỗi ISI $\\sum_{n \\ne k} I_n\\,\\text{sinc}(k - n + \\Delta t/T_s) \\sim \\sum \\frac{1}{|n|}$ là <b>chuỗi điều hòa phân kỳ ra vô cùng</b>!</li>
            </ol>
          </div>
        `,
      },
      {
        id: '2-2',
        code: '2.2',
        title: 'Phổ Cosin nâng (Raised-Cosine), Chia lọc SRRC, Mẫu mắt & Cân bằng kênh',
        slideRef: 'Slide 2, tr. 23–28, 50–54',
        proakisRef: 'Ch. 10 (§10.2.1 – §10.4)',
        lead:
          'Bằng cách làm trơn sườn phổ chữ nhật bằng một đường uốn hình cosin với hệ số cuộn $\\alpha \\in [0, 1]$, xung Raised-Cosine hy sinh thêm $\\alpha \\times 100\\%$ băng thông đổi lấy đuôi xung tắt cực nhanh theo $1/|t|^3$ — biến hệ thống từ bất khả thi thành chuẩn mực của mọi modem số.',
        terms: [
          { term: 'Roll-off Factor α', vi: 'Hệ số cuộn / hệ số dốc', def: 'Tỉ lệ băng thông dư thêm so với băng thông Nyquist tối thiểu $W = R_s/2$, luôn thuộc $[0, 1]$.' },
          { term: 'SRRC / RRC Filter', vi: 'Bộ lọc căn Cosin nâng', def: 'Chia đều phổ Raised-Cosine cho phát và thu: $H_T(f) = H_R(f) = \\sqrt{P_{\\text{RC}}(f)}$ để vừa không ISI vừa tối ưu SNR.' },
          { term: 'Eye Diagram', vi: 'Biểu đồ mắt (Mẫu mắt)', def: 'Chồng chập các đoạn sóng thu dài $2T_s$ trên dao động ký; độ mở dọc đo lề chống nhiễu, độ mở ngang đo độ bền lệch định thời.' },
          { term: 'Equalizer (ZF / MMSE)', vi: 'Bộ cân bằng kênh', def: 'Bộ lọc đặt ở máy thu để bù méo biên độ/pha của kênh $H_C(f)$, khôi phục điều kiện không ISI.' },
        ],
        quickFormulas: [
          { label: 'Băng thông chiếm dụng xung Raised-Cosine', tex: '$B = W(1 + \\alpha) = \\frac{1 + \\alpha}{2}R_s = \\frac{1 + \\alpha}{2\\log_2 M}R_b$' },
          { label: 'Tính ngược hệ số cuộn $\\alpha$ từ $B$ và $R_s$', tex: '$\\alpha = \\frac{2B}{R_s} - 1, \\quad 0 \\le \\alpha \\le 1$' },
          { label: 'Bộ cân bằng ZF vs. MMSE', tex: '$G_{\\text{ZF}}(f) = \\frac{1}{H_C(f)}, \\quad G_{\\text{MMSE}}(f) = \\frac{H_C^*(f)}{|H_C(f)|^2 + N_0/\\sigma_I^2}$' },
        ],
        examRecipe: [
          'Khi đề hỏi <b>"Hệ số $\\alpha$ được lựa chọn thế nào?"</b> (Đề Cuối kỳ UET 2023–2024): Nêu rõ sự đánh đổi 2 chiều — $\\alpha$ <b>lớn</b> ($\\to 1$): đuôi tắt rất nhanh, mắt mở ngang rộng, dễ chế tạo mạch lọc & chịu sai lệch định thời tốt nhưng <b>tốn băng thông</b> (tới $R_s$); $\\alpha$ <b>nhỏ</b> ($\\to 0$, VD $0.15 - 0.35$ trong 4G/5G/DVB): <b>tiết kiệm băng thông</b> nhưng lọc phải bậc cao và đòi hỏi mạch đồng bộ thời gian chính xác.',
          'Nếu kênh truyền có giới hạn băng thông cứng $B_c$ cho trước, hệ số cuộn lớn nhất được phép dùng là $\\alpha_{\\max} = \\min\\!\\left(1,\\; \\frac{2B_c}{R_s} - 1\\right)$!',
        ],
        lessonHtml: `
          <h2>1. Biểu thức Phổ &amp; Xung Cosin nâng (Raised-Cosine — RC)</h2>
          <p>Họ phổ Cosin nâng giữ tính đối xứng lẻ quanh tần số Nyquist $W = R_s/2 = 1/(2T_s)$ để tổng các phổ dịch vẫn bằng hằng số $T_s$, nhưng thay sườn đứng bằng đường chuyển tiếp cosin êm ái:</p>
          $$P_{\\text{RC}}(f) = \\begin{cases} T_s, & 0 \\le |f| \\le \\dfrac{1-\\alpha}{2T_s} \\\\[6pt] \\dfrac{T_s}{2}\\left\\{1 + \\cos\\!\\left[\\dfrac{\\pi T_s}{\\alpha}\\left(|f| - \\dfrac{1-\\alpha}{2T_s}\\right)\\right]\\right\\}, & \\dfrac{1-\\alpha}{2T_s} < |f| \\le \\dfrac{1+\\alpha}{2T_s} \\\\[6pt] 0, & |f| > \\dfrac{1+\\alpha}{2T_s} \\end{cases}$$
          <p>Biến đổi Fourier ngược cho dạng xung miền thời gian:</p>
          $$p_{\\text{RC}}(t) = \\text{sinc}\\!\\left(\\frac{t}{T_s}\\right) \\cdot \\frac{\\cos(\\pi \\alpha t / T_s)}{1 - (2\\alpha t / T_s)^2}$$

          <div class="svg-diagram-card">
            <svg viewBox="0 0 760 200" aria-label="Phổ Raised-Cosine theo hệ số cuộn alpha">
              <line x1="60" y1="160" x2="720" y2="160" stroke="var(--fg)" stroke-width="1.5"/>
              <line x1="120" y1="175" x2="120" y2="22" stroke="var(--fg)" stroke-width="1.5"/>
              <text x="108" y="34" text-anchor="end" fill="var(--fg)" font-family="var(--font-mono)" font-size="12">T_s</text>
              <line x1="115" y1="42" x2="125" y2="42" stroke="var(--fg)" stroke-width="1.5"/>
              <text x="724" y="164" fill="var(--fg)" font-family="var(--font-mono)" font-size="12">f</text>

              <!-- alpha = 0 (ideal brick-wall) -->
              <path d="M120,42 L380,42 L380,160" fill="none" stroke="var(--ink-err)" stroke-width="2" stroke-dasharray="6,4"/>
              <!-- alpha = 0.5 -->
              <path d="M120,42 L250,42 C315,42 315,101 380,101 C445,101 445,160 510,160" fill="none" stroke="var(--ink-info)" stroke-width="2.4"/>
              <!-- alpha = 1.0 -->
              <path d="M120,42 C250,42 250,101 380,101 C510,101 510,160 640,160" fill="none" stroke="var(--ink-ok)" stroke-width="2.4"/>

              <!-- Symmetry center dot at W = Rs/2 -->
              <circle cx="380" cy="101" r="4.5" fill="var(--accent)"/>
              <line x1="380" y1="101" x2="380" y2="164" stroke="var(--mut)" stroke-dasharray="3,3"/>
              <text x="380" y="180" text-anchor="middle" fill="var(--fg)" font-family="var(--font-mono)" font-size="11.5">W = R_s/2</text>
              <text x="510" y="180" text-anchor="middle" fill="var(--ink-info)" font-family="var(--font-mono)" font-size="11.5">0.75 R_s</text>
              <text x="640" y="180" text-anchor="middle" fill="var(--ink-ok)" font-family="var(--font-mono)" font-size="11.5">R_s (2W)</text>

              <!-- Legend -->
              <rect x="465" y="24" width="245" height="68" rx="9" fill="var(--surface)" stroke="var(--bd-strong)"/>
              <text x="480" y="43" fill="var(--ink-err)" font-family="var(--font-ui)" font-size="11.5" font-weight="700">--- α = 0 (Sinc: B = 0.5 R_s, đuôi 1/t)</text>
              <text x="480" y="61" fill="var(--ink-info)" font-family="var(--font-ui)" font-size="11.5" font-weight="700">─── α = 0.5 (RC: B = 0.75 R_s, đuôi 1/t³)</text>
              <text x="480" y="79" fill="var(--ink-ok)" font-family="var(--font-ui)" font-size="11.5" font-weight="700">─── α = 1.0 (Full RC: B = R_s)</text>
            </svg>
            <div class="svg-caption">Hình 2.1: Đối xứng tâm tại $(W, T_s/2)$ giúp mọi đường cong Raised-Cosine đều thỏa tiêu chuẩn Nyquist không ISI.</div>
          </div>

          <div class="thm-box">
            <div class="thm-head">Công thức Băng thông &amp; Chia lọc Căn Cosin nâng (SRRC)</div>
            <ul>
              <li><b>Băng thông một phía (băng cơ sở):</b> $B = \\dfrac{1 + \\alpha}{2}R_s = W(1 + \\alpha)$ (với thông dải điều chế hai biên QAM/PSK thì $B_{\\text{RF}} = 2B = (1+\\alpha)R_s$).</li>
              <li><b>Chia đều lọc Phát – Thu (SRRC):</b> Khi kênh lý tưởng $H_C(f)=1$, để vừa thỏa $H_T(f)H_R(f) = P_{\\text{RC}}(f)$ (không ISI) vừa thỏa $H_R(f) = H_T^*(f)$ (lọc phù hợp cực đại hóa SNR), ta chọn hai bộ lọc <b>Căn Cosin nâng (Square-Root Raised-Cosine)</b> giống hệt nhau:
              $$|H_T(f)| = |H_R(f)| = \\sqrt{P_{\\text{RC}}(f)}$$
              <i>Chú ý bẫy:</i> Bản thân một bộ lọc SRRC đơn lẻ <b>có</b> ISI; chỉ khi tích chập hai bộ SRRC nối tiếp nhau mới tạo thành xung RC không ISI!</li>
            </ul>
          </div>

          <h2>2. Biểu đồ Mắt (Eye Diagram) &amp; Bộ Cân bằng Kênh (ZF vs. MMSE)</h2>
          <ul>
            <li><b>Đọc biểu đồ mắt (Slide 2 tr. 50–51):</b>
              <ul>
                <li><i>Thời điểm lấy mẫu tối ưu:</i> Ngay tại vị trí <b>mắt mở dọc lớn nhất</b>.</li>
                <li><i>Độ mở dọc của mắt:</i> Đo biên độ dự trữ chống tạp âm cộng (Noise Margin). ISI làm khép mắt lại.</li>
                <li><i>Độ mở ngang của mắt:</i> Đo khoảng dung sai đối với sai số thời điểm lấy mẫu (Timing Jitter). $\\alpha$ càng lớn mắt mở ngang càng rộng.</li>
              </ul>
            </li>
            <li><b>Bộ cân bằng tuyến tính khi kênh gây méo $H_C(f) \\ne \\text{const}$ (Slide 2 tr. 53–54):</b>
              <ul>
                <li><b>Zero-Forcing (ZF):</b> Đặt $G_{\\text{ZF}}(f) = 1/H_C(f)$ để ép ISI bằng 0 tuyệt đối. <i>Nhược điểm lớn:</i> Tại các tần số kênh bị suy hao sâu ($|H_C(f)| \\approx 0$), $|G_{\\text{ZF}}(f)|$ vọt lên rất lớn làm <b>khuếch đại tạp âm dữ dội (Noise Enhancement)</b>!</li>
                <li><b>MMSE (Minimum Mean-Square Error):</b> Tối thiểu hóa tổng bình phương sai số $\\mathbb{E}[|y_k - I_k|^2]$ (cân bằng hài hòa giữa phần dư ISI nhỏ và công suất tạp âm), luôn đạt BER tốt hơn ZF trong kênh có nhiễu.</li>
              </ul>
            </li>
          </ul>
        `,
      },
      {
        id: '2-3',
        code: '2.3',
        title: 'Bộ lọc Phù hợp (Matched Filter) vs. Bộ thu Tương quan & Chứng minh Tối ưu SNR',
        slideRef: 'Slide 2, tr. 29–44',
        proakisRef: 'Ch. 8 (§8.2.2)',
        lead:
          'Để tối đa hóa tỉ số tín hiệu trên tạp âm trắng tại thời điểm lấy mẫu $t = T$, bộ lọc thu phải có đáp ứng xung là ảnh phản chiếu lật ngược thời gian của chính xung phát: $h(t) = s(T - t)$. Khi đó $\\text{SNR}_{\\max} = 2E_s/N_0$ chỉ phụ thuộc vào tổng năng lượng xung, hoàn toàn không phụ thuộc hình thù xung!',
        terms: [
          { term: 'Matched Filter (MF)', vi: 'Bộ lọc phù hợp', def: 'Bộ lọc tuyến tính $h(t) = k\\cdot s(T - t)$ cực đại hóa tỉ số SNR tức thời tại đúng thời điểm lấy mẫu $t = T$.' },
          { term: 'Correlator', vi: 'Bộ thu tương quan', def: 'Mạch nhân tín hiệu thu $r(t)$ với sóng mẫu nội bộ $s(t)$ rồi lấy tích phân trên $[0, T]$ (Integrate-and-Dump).' },
          { term: 'Autocorrelation Function', vi: 'Hàm tự tương quan', def: 'Thành phần tín hiệu ra khỏi MF tại thời điểm $t$ bất kỳ là tích chập $s(t) * s(T-t)$, đạt đỉnh cực đại $E_s$ tại $t = T$.' },
        ],
        quickFormulas: [
          { label: 'Đáp ứng xung & hàm truyền Matched Filter ($k=1$)', tex: '$h(t) = s(T - t) \\iff H(f) = S^*(f)e^{-j2\\pi f T}$' },
          { label: 'Đầu ra tín hiệu & phương sai nhiễu tại $t = T$', tex: '$y_s(T) = E_s = \\int_0^T s^2(t)\\,dt, \\quad \\sigma_n^2 = \\frac{N_0}{2}E_s$' },
          { label: 'Tỉ số SNR cực đại bất biến hình dạng xung', tex: '$\\text{SNR}_{\\max} = \\frac{y_s^2(T)}{\\sigma_n^2} = \\frac{2E_s}{N_0} = \\frac{E_s}{N_0/2}$' },
        ],
        examRecipe: [
          '<b>Dạng tự luận chứng minh (Câu 1b Đề Cuối kỳ UET 2023–2024):</b> Viết $y_{\\text{MF}}(t) = \\int_{-\\infty}^{\\infty} r(\\tau)h(t-\\tau)\\,d\\tau$. Thay $h(t-\\tau) = s(T - t + \\tau)$, rồi xét riêng tại $t = T \\implies y_{\\text{MF}}(T) = \\int_0^T r(\\tau)s(\\tau)\\,d\\tau = y_{\\text{corr}}(T)$!',
          '<b>Lưu ý cực quan trọng:</b> Hai mạch chỉ cho kết quả <b>bằng nhau tại đúng thời điểm lấy mẫu $t = T$</b> (với $0 < t < T$ hai dạng sóng trung gian hoàn toàn khác nhau!).',
          '<b>Tại sao thực tế hay dùng Bộ tương quan?</b> Vì với tín hiệu thông dải tần cao $f_c$ (GHz) hoặc tập nhiều dạng sóng, việc chế tạo bộ lọc thụ động có đáp ứng xung $s(T-t)$ phức tạp là rất khó, trong khi nhân với dao động nội $s(t)$ rồi tích phân–xả (Integrate & Dump) bằng phần cứng/DSP cực kỳ gọn và dễ lập trình!',
        ],
        lessonHtml: `
          <h2>1. Chứng minh Bộ lọc Phù hợp bằng Bất đẳng thức Cauchy–Schwarz (Proakis §8.2)</h2>
          <p>Xét tín hiệu thu $r(t) = s(t) + w(t)$ trên $[0, T]$, trong đó $s(t)$ có năng lượng $E_s = \\int_0^T s^2(t)\\,dt$ và $w(t)$ là tạp âm trắng Gauss có mật độ phổ công suất hai phía $S_w(f) = N_0/2\\text{ (W/Hz)}$. Cho $r(t)$ đi qua bộ lọc tuyến tính bất kỳ $h(t) \\leftrightarrow H(f)$ rồi lấy mẫu tại $t = T$:</p>
          <ul>
            <li>Thành phần tín hiệu tại $t = T$: $y_s(T) = \\int_{-\\infty}^{\\infty} H(f)S(f)e^{j2\\pi f T}\\,df$.</li>
            <li>Phương sai (công suất) tạp âm đầu ra: $\\sigma_n^2 = \\int_{-\\infty}^{\\infty} S_w(f)|H(f)|^2\\,df = \\frac{N_0}{2}\\int_{-\\infty}^{\\infty} |H(f)|^2\\,df$.</li>
          </ul>
          <div class="proof-box">
            <div class="proof-head">Áp dụng Bất đẳng thức Cauchy–Schwarz</div>
            $$\\text{SNR}(T) = \\frac{|y_s(T)|^2}{\\sigma_n^2} = \\frac{\\left|\\int_{-\\infty}^{\\infty} H(f)\\,\\big[S(f)e^{j2\\pi f T}\\big]\\,df\\right|^2}{\\frac{N_0}{2}\\int_{-\\infty}^{\\infty} |H(f)|^2\\,df} \\le \\frac{\\left(\\int |H(f)|^2 df\\right)\\left(\\int |S(f)|^2 df\\right)}{\\frac{N_0}{2}\\int |H(f)|^2 df} = \\frac{2E_s}{N_0}$$
            Dấu đẳng thức ("$=$") đạt được khi và chỉ khi $H(f) = k\\cdot \\big[S(f)e^{j2\\pi f T}\\big]^* = k\\,S^*(f)e^{-j2\\pi f T}$. Lấy biến đổi Fourier ngược (chọn chuẩn hóa $k=1$):
            $$h_{\\text{opt}}(t) = s(T - t), \\qquad \\text{SNR}_{\\max} = \\frac{2E_s}{N_0}$$
          </div>

          <h2>2. Sự tương đương với Bộ thu Tương quan &amp; So sánh với Bộ lọc Nyquist</h2>
          <p>Xét đầu ra của bộ lọc phù hợp $h(t) = s(T - t)$ tại thời điểm bất kỳ $t$:</p>
          $$y_{\\text{MF}}(t) = r(t) * h(t) = \\int_{-\\infty}^{\\infty} r(\\tau)\\,s(T - t + \\tau)\\,d\\tau$$
          <p>Tại đúng thời điểm lấy mẫu quyết định $t = T$, số hạng $(T - T + \\tau)$ rút gọn thành $\\tau$ (và vì $s(\\tau)$ chỉ khác 0 trên $[0, T]$):</p>
          $$y_{\\text{MF}}(T) = \\int_{0}^{T} r(\\tau)\\,s(\\tau)\\,d\\tau = y_{\\text{Correlator}}(T)$$
          <p>Như vậy tại $t = T$, <b>Bộ lọc phù hợp và Bộ tương quan là hoàn toàn tương đương toán học</b>. Trên thực tế, kỹ sư ưa chuộng <b>Bộ thu tương quan</b> hơn vì mạch nhân với dao động nội (LO) kèm bộ tích phân–xả (Integrate-and-Dump) rất dễ tích hợp trên vi mạch CMOS/DSP ở cao tần, không phải thiết kế mạng LC/SAW cồng kềnh cho từng hình dạng xung $s(T-t)$.</p>

          <table>
            <thead>
              <tr>
                <th>Tiêu chí (Câu 1B Đề Luyện tập UETCHIP)</th>
                <th>Bộ lọc Nyquist (RC / SRRC)</th>
                <th>Bộ lọc Phù hợp (Matched Filter)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Chức năng nhiệm vụ cốt lõi</b></td>
                <td>Định dạng phổ tín hiệu gọn trong băng thông hạn chế và <b>triệt tiêu nhiễu xuyên ký hiệu (ISI = 0)</b> tại $t = kT_s$.</td>
                <td><b>Cực đại hóa tỉ số $\\text{SNR}_{\\max} = 2E_s/N_0$</b> tại thời điểm lấy mẫu $t = T$ trên nền tạp âm trắng AWGN.</td>
              </tr>
              <tr>
                <td><b>Cách thực hiện</b></td>
                <td>Thiết kế $P(f)$ thỏa $\\sum P(f - mR_s) = T_s$ (thực tế chia đôi thành cặp lọc căn Cosin nâng SRRC).</td>
                <td>Đáp ứng xung $h_R(t) = s(T - t)$ (hoặc thực hiện bằng bộ nhân tương quan + tích phân trên $[0, T]$).</td>
              </tr>
              <tr>
                <td><b>Vị trí đặt trong hệ thống</b></td>
                <td>Chia đều ở <b>cả máy phát ($H_T$) và máy thu ($H_R$)</b> sao cho $H_T(f)H_C(f)H_R(f) = P_{\\text{RC}}(f)$.</td>
                <td>Đặt ở <b>đầu vào máy thu</b>, ngay trước khâu lấy mẫu $t = kT_s$ và bộ quyết định ngưỡng.</td>
              </tr>
            </tbody>
          </table>

          <div class="example-box">
            <div class="example-head">Quy tắc Vàng vẽ nhanh lối ra Matched Filter cho xung phân đoạn</div>
            Với xung $s(t)$ trên $[0, T]$ không có nhiễu:
            <ol>
              <li><b>Bước 1 (Vẽ $h(t) = s(T-t)$):</b> Lật đối xứng đồ thị $s(t)$ qua trục tung ($t \\to -t$) rồi tịnh tiến sang phải một đoạn $T$ (nên $h(t)$ cũng nằm gọn trong $[0, T]$, phần đuôi của $s$ biến thành phần đầu của $h$).</li>
              <li><b>Bước 2 (Vẽ lối ra $y(t) = s(t)*h(t)$):</b> Luôn tồn tại trên $[0, 2T]$, <b>đối xứng chẵn hoàn hảo qua trục đứng $t = T$</b>, gồm các đoạn thẳng nối tiếp (nếu $s(t)$ là bậc thang hằng số) và đạt <b>đỉnh cực đại đúng bằng năng lượng $y(T) = E_s = \\int_0^T s^2(t)dt$</b>!</li>
            </ol>
          </div>
        `,
      },
      {
        id: '2-4',
        code: '2.4',
        title: 'Điều chế M-PAM Băng cơ sở trong AWGN: Năng lượng & Xác suất lỗi',
        slideRef: 'Slide 2, tr. 41–49 & Slide 3, tr. 34–37',
        proakisRef: 'Ch. 8 (§8.3.1, §8.5.1)',
        lead:
          'Tăng số mức biên độ của $M$-PAM giúp truyền được $k = \\log_2 M$ bit trong một xung (tiết kiệm băng thông $k$ lần), nhưng cái giá phải trả là năng lượng trung bình tăng vọt theo hàm bậc hai $(M^2 - 1)/3$ để duy trì cùng khoảng cách chống nhiễu!',
        terms: [
          { term: 'Antipodal 2-PAM', vi: 'PAM nhị phân đối cực', def: 'Hai mức đối xứng $+A$ và $-A$ (tương đương $\\pm\\sqrt{E_b}$), có ngưỡng tối ưu tại $0$ khi đồng xác suất.' },
          { term: 'M-ary PAM', vi: 'Điều chế biên độ xung $M$ mức', def: '$M = 2^k$ mức biên độ cách đều $2d$: $A_m \\in \\{\\pm d, \\pm 3d, \\dots, \\pm(M-1)d\\}$.' },
        ],
        quickFormulas: [
          { label: 'Xác suất lỗi bit 2-PAM đối cực đồng xác suất', tex: '$P_b = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right), \\quad P_r = E_b \\cdot R_b$' },
          { label: '2-PAM khi ngưỡng quyết định bị dịch sang $\\varepsilon$', tex: '$P_e = \\frac{1}{2}Q\\!\\left(\\frac{A - \\varepsilon}{\\sigma}\\right) + \\frac{1}{2}Q\\!\\left(\\frac{A + \\varepsilon}{\\sigma}\\right)$' },
          { label: 'Năng lượng trung bình & lỗi ký hiệu $M$-PAM ($A_m = (2m-1-M)d$)', tex: '$E_{\\text{avg}} = \\frac{M^2 - 1}{3}d^2 E_g, \\quad P_s = \\frac{2(M-1)}{M}Q\\!\\left(\\sqrt{\\frac{6\\log_2 M}{M^2 - 1}\\frac{E_b}{N_0}}\\right)$' },
        ],
        examRecipe: [
          'Với bài 2-PAM cho công suất thu $P_r$, mật độ tạp âm $N_0/2$ và yêu cầu $P_b \\le P_{\\text{req}}$: tra $z = Q^{-1}(P_{\\text{req}})$, từ $\\sqrt{2E_b/N_0} \\ge z \\implies E_b = \\frac{z^2 N_0}{2}$, suy ra tốc độ cực đại $R_{b,\\max} = P_r / E_b$ và băng thông tối thiểu $B_{\\min} = R_{b,\\max}/2$.',
          'Với bài $M$-PAM ($M > 2$), tuyệt đối không quên hệ số $\\frac{2(M-1)}{M}$ trước hàm $Q(\\cdot)$ (do $M-2$ điểm bên trong bị lỗi về cả 2 phía, còn 2 điểm biên ngoài cùng chỉ bị lỗi về 1 phía!).',
        ],
        lessonHtml: `
          <h2>1. Xác suất Lỗi của 2-PAM Đối cực và Bài toán Ngưỡng Quyết định Dịch $\\varepsilon$</h2>
          <p>Xét hệ thống 2-PAM băng cơ sở phát hai mức $\\pm A$ với xác suất tiên nghiệm $P(+A)$ và $P(-A)$, mẫu thu sau lọc là $Y = \\pm A + N$ với tạp âm Gauss $N \\sim \\mathcal{N}(0, \\sigma^2)$. Nếu máy thu đặt ngưỡng quyết định tại $\\varepsilon$ (chọn $+A$ nếu $Y > \\varepsilon$, chọn $-A$ nếu $Y < \\varepsilon$):</p>
          <ul>
            <li>Khi phát $+A$: lỗi xảy ra nếu $+A + N < \\varepsilon \\iff N < -(A - \\varepsilon)$, xác suất là $P(e \\mid +A) = Q\\!\\left(\\frac{A - \\varepsilon}{\\sigma}\\right)$.</li>
            <li>Khi phát $-A$: lỗi xảy ra nếu $-A + N > \\varepsilon \\iff N > A + \\varepsilon$, xác suất là $P(e \\mid -A) = Q\\!\\left(\\frac{A + \\varepsilon}{\\sigma}\\right)$.</li>
          </ul>
          <div class="thm-box">
            <div class="thm-head">Công thức Tổng quát (Giải trọn Câu 4 Đề Giữa kỳ II 2023–2024 trên UETCHIP)</div>
            $$P_e(\\varepsilon) = P(+A)\\,Q\\!\\left(\\frac{A - \\varepsilon}{\\sigma}\\right) + P(-A)\\,Q\\!\\left(\\frac{A + \\varepsilon}{\\sigma}\\right)$$
            <ul>
              <li>Nếu nguồn đồng xác suất $P(+A) = P(-A) = 0.5$: đạo hàm $dP_e/d\\varepsilon = 0$ đạt cực tiểu tại đúng <b>$\\varepsilon_{\\text{opt}} = 0$</b>, cho $P_{e,\\min} = Q(A/\\sigma) = Q\\!\\left(\\sqrt{2E_b/N_0}\\right)$. Mọi sai lệch ngưỡng $\\varepsilon \\ne 0$ đều làm tăng xác suất lỗi!</li>
              <li>Nếu nguồn lệch xác suất $P(+A) \\ne P(-A)$: ngưỡng tối ưu MAP dịch về phía ký hiệu hiếm hơn một lượng $\\varepsilon_{\\text{MAP}} = \\frac{\\sigma^2}{2A}\\ln\\frac{P(-A)}{P(+A)}$.</li>
            </ul>
          </div>

          <h2>2. Mở rộng sang $M$-PAM Đều ($M = 2^k$)</h2>
          <p>Với $M$ mức đối xứng $\\{\\pm d, \\pm 3d, \\dots, \\pm(M-1)d\\}$ nhân với xung cơ sở trực chuẩn $\\phi(t)$ (nên khoảng cách Euclid giữa 2 điểm kế cận là $d_{\\min} = 2d$):</p>
          <ul>
            <li><b>Năng lượng ký hiệu trung bình:</b>
              $$E_s = \\frac{2}{M}\\sum_{i=1}^{M/2} (2i - 1)^2 d^2 = \\frac{M^2 - 1}{3}d^2 = (\\log_2 M)\\,E_b$$</li>
            <li><b>Xác suất lỗi ký hiệu (SER):</b> Có $(M - 2)$ điểm nằm bên trong (mỗi điểm có xác suất tràn sang 2 bên là $2Q(d/\\sqrt{N_0/2})$) và $2$ điểm ngoài cùng (mỗi điểm chỉ tràn 1 bên với xác suất $Q(d/\\sqrt{N_0/2})$). Cộng trung bình:
              $$P_s = \\frac{(M-2)\\cdot 2Q + 2\\cdot Q}{M} = \\frac{2(M - 1)}{M}\\,Q\\!\\left(\\frac{d}{\\sqrt{N_0/2}}\\right) = \\frac{2(M - 1)}{M}\\,Q\\!\\left(\\sqrt{\\frac{6\\log_2 M}{M^2 - 1}\\cdot\\frac{E_b}{N_0}}\\right)$$</li>
          </ul>
          <p><i>Nhận xét thiết kế:</i> Cứ tăng gấp đôi số mức $M$ (tăng thêm $1$ bit/symbol) ở $M$ lớn, thừa số $M^2 - 1$ tăng xấp xỉ $4$ lần, đòi hỏi phải tăng công suất phát thêm gần <b>$6\\text{ dB}$</b> để giữ nguyên BER!</p>
        `,
      },
    ],
  },
  {
    id: '3',
    shortTitle: 'Tách sóng tối ưu, Gram–Schmidt & Chòm sao',
    title: 'Tách sóng Tối ưu trong Kênh AWGN, Không gian Tín hiệu, Gram–Schmidt & Chòm sao 2D',
    enTitle: '3. Optimal detection in AWGN channel',
    slidePages: '51 trang',
    proakisRef: 'Proakis & Salehi — Ch. 8 (§8.1 – §8.5) & Ch. 9',
    topics: [
      {
        id: '3-1',
        code: '3.1',
        title: 'Không gian Tín hiệu Hilbert & Thuật toán Trực chuẩn hóa Gram–Schmidt',
        slideRef: 'Slide 3, tr. 4–26',
        proakisRef: 'Ch. 8 (§8.1)',
        lead:
          'Định lý biểu diễn tín hiệu biến bài toán giải tích phức tạp trên các hàm liên tục $s_m(t)$ thành bài toán hình học Euclid thuần túy của $M$ điểm véc-tơ trong không gian hữu hạn $N \\le M$ chiều — bảo toàn 100% năng lượng, góc và khoảng cách!',
        terms: [
          { term: 'Orthonormal Basis', vi: 'Hệ cơ sở trực chuẩn', def: 'Bộ $N$ hàm $\\{\\phi_1(t), \\dots, \\phi_N(t)\\}$ đôi một vuông góc ($\\langle\\phi_i, \\phi_j\\rangle = 0$ khi $i\\ne j$) và có năng lượng đơn vị ($\\|\\phi_i\\|^2 = 1$).' },
          { term: 'Gram–Schmidt Procedure', vi: 'Trực chuẩn hóa Gram–Schmidt', def: 'Thuật toán xây dựng tuần tự hệ cơ sở trực chuẩn $\\{\\phi_k\\}$ từ tập tín hiệu/véc-tơ bất kỳ $\\{s_m\\}$.' },
          { term: 'Euclidean Distance', vi: 'Khoảng cách Euclid', def: '$d_{ik} = \\|\\mathbf{s}_i - \\mathbf{s}_k\\| = \\sqrt{\\int_0^T [s_i(t) - s_k(t)]^2 dt}$ — thông số quyết định trực tiếp khả năng chống nhiễu AWGN.' },
        ],
        quickFormulas: [
          { label: 'Tích vô hướng & Tọa độ véc-tơ tín hiệu', tex: '$s_{mj} = \\langle s_m, \\phi_j \\rangle = \\int_0^T s_m(t)\\phi_j(t)\\,dt$' },
          { label: 'Bảo toàn năng lượng & khoảng cách (Parseval)', tex: '$E_m = \\|\\mathbf{s}_m\\|^2 = \\sum_{j=1}^N s_{mj}^2, \\quad d_{ik} = \\sqrt{\\sum_{j=1}^N (s_{ij} - s_{kj})^2}$' },
          { label: 'Công thức đệ quy Gram–Schmidt bước $k$', tex: '$g_k = s_k - \\sum_{j=1}^{k-1} \\langle s_k, \\phi_j \\rangle \\phi_j, \\quad \\phi_k = \\frac{g_k}{\\|g_k\\|}$' },
        ],
        examRecipe: [
          'Khi làm bài Gram–Schmidt cho các xung bậc thang hoặc véc-tơ 3 chiều: ở mỗi bước $k$, kiểm tra ngay xem phần dư $g_k$ có bằng $0$ không! Nếu $g_k = 0$ nghĩa là $s_k$ phụ thuộc tuyến tính vào các hàm cơ sở trước đó $\\implies$ <b>bỏ qua không sinh thêm $\\phi_k$</b>, số chiều không gian $N$ sẽ nhỏ hơn $M$!',
          'Luôn kiểm tra lại kết quả cuối bằng 2 phép thử: (1) $\\|\\phi_k\\|^2 = 1$ và (2) $\\langle \\phi_i, \\phi_j \\rangle = 0$ với $i \\ne j$. Nhờ tính đẳng cự, $d_{\\min} = \\min_{i\\ne k}\\|\\mathbf{s}_i - \\mathbf{s}_k\\|$ có thể tính trên tọa độ gốc hay tọa độ mới đều ra cùng một số!',
        ],
        lessonHtml: `
          <h2>1. Vai trò của Lý thuyết Không gian Tín hiệu (Câu 1C Đề Luyện tập UETCHIP)</h2>
          <p>Cho tập $M$ dạng sóng năng lượng hữu hạn $\\{s_1(t), s_2(t), \\dots, s_M(t)\\}$ xác định trên $[0, T]$. Mọi tập hữu hạn $M$ hàm luôn căng ra một không gian tuyến tính con có số chiều <b>$N \\le M$</b> với hệ cơ sở trực chuẩn $\\{\\phi_1(t), \\dots, \\phi_N(t)\\}$ thỏa mãn:</p>
          $$\\langle \\phi_i, \\phi_j \\rangle = \\int_0^T \\phi_i(t)\\phi_j(t)\\,dt = \\delta_{ij} = \\begin{cases} 1, & i = j \\\\ 0, & i \\ne j \\end{cases}$$
          <p>Khi đó mỗi sóng $s_m(t)$ có biểu diễn duy nhất $s_m(t) = \\sum_{j=1}^N s_{mj}\\phi_j(t)$, tương ứng 1-1 với điểm véc-tơ $\\mathbf{s}_m = [s_{m1}, s_{m2}, \\dots, s_{mN}]^T \\in \\mathbb{R}^N$. Vai trò đột phá của phép biểu diễn này gồm:</p>
          <ol>
            <li><b>Tối giản phần cứng máy thu:</b> Thay vì phải lắp $M$ bộ lọc phù hợp cho $M$ dạng sóng (ví dụ $256$-QAM có $M = 256$), máy thu <b>chỉ cần đúng $N$ bộ tương quan</b> (với QAM/PSK chỉ có $N = 2$ nhánh đồng pha $I$ và vuông pha $Q$!).</li>
            <li><b>Không mất thông tin (Định lý không liên quan — Theorem of Irrelevance):</b> Thành phần tạp âm vuông góc với không gian $N$ chiều hoàn toàn độc lập thống kê với tín hiệu, nên chiếu $r(t)$ xuống véc-tơ quan sát $\\mathbf{r} \\in \\mathbb{R}^N$ giữ lại 100% thông tin đủ cho quyết định tối ưu.</li>
            <li><b>Trực quan hóa toàn bộ hiệu năng trên Giản đồ Chòm sao (Constellation Diagram):</b> Nhìn vào chòm sao ta đọc được ngay: số mức $M$ ($k = \\log_2 M$ bit/symbol), số chiều $N$, năng lượng từng ký hiệu $E_m = \\|\\mathbf{s}_m\\|^2$ (bình phương bán kính tới gốc $O$), và khả năng chống nhiễu qua khoảng cách ngắn nhất $d_{\\min} = \\min_{i\\ne k}\\|\\mathbf{s}_i - \\mathbf{s}_k\\|$.</li>
          </ol>

          <h2>2. Quy trình 4 Bước Thuật toán Trực chuẩn hóa Gram–Schmidt</h2>
          <div class="thm-box">
            <div class="thm-head">Thuật toán Gram–Schmidt chuẩn từng bước</div>
            <ul>
              <li><b>Bước 1:</b> Đặt $g_1(t) = s_1(t)$. Chuẩn hóa $\\phi_1(t) = \\dfrac{g_1(t)}{\\sqrt{\\int_0^T g_1^2(t)dt}} = \\dfrac{g_1(t)}{\\|g_1\\|}$.</li>
              <li><b>Bước 2:</b> Chiếu $s_2(t)$ lên $\\phi_1(t)$ được $c_{21} = \\langle s_2, \\phi_1 \\rangle$. Lấy phần dư vuông góc $g_2(t) = s_2(t) - c_{21}\\phi_1(t)$. Nếu $g_2(t) \\not\\equiv 0$, chuẩn hóa $\\phi_2(t) = \\dfrac{g_2(t)}{\\|g_2\\|}$.</li>
              <li><b>Bước $k$ tổng quát:</b> Trừ đi toàn bộ hình chiếu lên các trục trực chuẩn đã tìm được:
                $$g_k(t) = s_k(t) - \\sum_{j=1}^{L} \\langle s_k, \\phi_j \\rangle \\phi_j(t)$$
                Nếu $\\|g_k\\| > 0$, bổ sung thêm trục mới $\\phi_{L+1}(t) = g_k(t) / \\|g_k\\|$.</li>
            </ul>
          </div>

          <div class="trap-box">
            <div class="trap-head">Hai bẫy rất dễ trượt ở Gram–Schmidt</div>
            <ul>
              <li><b>Bẫy chia nhầm cho $s_k$ thay vì $g_k$:</b> Ở bước $k \\ge 2$, bắt buộc chuẩn hóa trên véc-tơ <b>phần dư $g_k$</b> ($\\phi_k = g_k/\\|g_k\\|$), không phải chia cho $\\|s_k\\|$!</li>
              <li><b>Bẫy trực giao vs. trực chuẩn:</b> Hai tín hiệu <i>trực giao</i> có tích vô hướng bằng $0$; chỉ khi <i>trực chuẩn</i> mới có thêm năng lượng (chuẩn bình phương) bằng $1$.</li>
            </ul>
          </div>
        `,
      },
      {
        id: '3-2',
        code: '3.2',
        title: 'Tách sóng Tối ưu MAP vs. ML & Sơ đồ Bộ thu Tích vô hướng (Inner-Product)',
        slideRef: 'Slide 3, tr. 27–37',
        proakisRef: 'Ch. 8 (§8.2)',
        lead:
          'Cực tiểu hóa khoảng cách Euclid $\\|\\mathbf{r} - \\mathbf{s}_i\\|^2$ hoàn toàn tương đương với cực đại hóa đại lượng tuyến tính $\\mathbf{r}^T \\mathbf{s}_i - \\frac{1}{2}E_i$! Khai triển nhỏ này chính là chìa khóa giải mã sơ đồ bộ quyết định Câu 2 Đề thi Cuối kỳ UET.',
        terms: [
          { term: 'MAP Detector', vi: 'Bộ tách sóng Hậu nghiệm Cực đại', def: 'Chọn $\\hat{m} = \\arg\\max_i P(m_i \\mid \\mathbf{r})$ — luật tối ưu tuyệt đối cực tiểu hóa xác suất lỗi ký hiệu $P_e$ trong mọi trường hợp.' },
          { term: 'ML Detector', vi: 'Bộ tách sóng Hợp lý Cực đại', def: 'Chọn $\\hat{m} = \\arg\\max_i f(\\mathbf{r} \\mid m_i)$ — tương đương chọn điểm chòm sao gần $\\mathbf{r}$ nhất theo khoảng cách Euclid trong AWGN.' },
          { term: 'Voronoi Decision Region', vi: 'Miền quyết định Voronoi', def: 'Phân hoạch không gian $\\mathbb{R}^N$ thành $M$ đa diện lồi bằng các đường trung trực (khi ML) giữa các cặp điểm tín hiệu.' },
        ],
        quickFormulas: [
          { label: 'Hàm mục tiêu quyết định MAP trong kênh AWGN', tex: '$\\hat{m}_{\\text{MAP}} = \\arg\\max_{1 \\le i \\le M} \\left( \\mathbf{r}^T \\mathbf{s}_i - \\frac{1}{2}E_i + \\frac{N_0}{2}\\ln P_i \\right)$' },
          { label: 'Hàm mục tiêu quyết định ML (khi đồng xác suất $P_i = 1/M$)', tex: '$\\hat{m}_{\\text{ML}} = \\arg\\min_{i} \\|\\mathbf{r} - \\mathbf{s}_i\\|^2 = \\arg\\max_{i} \\left( \\mathbf{r}^T \\mathbf{s}_i - \\frac{1}{2}E_i \\right)$' },
          { label: 'Cận hợp (Union Bound) cho xác suất lỗi ký hiệu', tex: '$P_s \\le (M - 1)\\,Q\\!\\left(\\frac{d_{\\min}}{\\sqrt{2N_0}}\\right)$' },
        ],
        examRecipe: [
          '<b>Khi gặp sơ đồ bộ quyết định có khối nhân $\\mathbf{x}^T \\mathbf{s}_i$ trừ đi $\\frac{1}{2}E_i$ rồi đưa vào "Select largest" (Câu 2 Đề Cuối kỳ UET 2023–2024):</b> Nhận diện ngay đây là <b>Bộ quyết định ML (Maximum Likelihood)</b> (và trùng với MAP khi nguồn đồng xác suất $P_i = 1/M$). Nếu là MAP tổng quát với xác suất $P_i$ bất kỳ, nhánh cộng thứ $i$ phải được bù thêm hằng số thiên lệch $+\\frac{N_0}{2}\\ln P_i$!',
        ],
        lessonHtml: `
          <h2>1. Biến đổi Toán học từ MAP sang ML và Bộ thu Tích vô hướng</h2>
          <p>Sau khi chiếu tín hiệu thu $r(t) = s_i(t) + w(t)$ lên $N$ trục cơ sở trực chuẩn, ta thu được véc-tơ quan sát $\\mathbf{r} = \\mathbf{s}_i + \\mathbf{w}$, trong đó các thành phần tạp âm $w_j$ độc lập và cùng phân bố Gauss $\\mathcal{N}(0, N_0/2)$. Hàm mật độ xác suất có điều kiện (hàm hợp lý — likelihood) là:</p>
          $$f(\\mathbf{r} \\mid m_i) = \\frac{1}{(\\pi N_0)^{N/2}} \\exp\\!\\left( -\\frac{\\|\\mathbf{r} - \\mathbf{s}_i\\|^2}{N_0} \\right)$$
          <p>Để <b>cực tiểu hóa xác suất quyết định sai $P_e$</b>, quy tắc tối ưu Bayes chọn bản tin có <b>xác suất hậu nghiệm cực đại (MAP)</b>:</p>
          $$\\hat{m}_{\\text{MAP}} = \\arg\\max_{i} P(m_i \\mid \\mathbf{r}) = \\arg\\max_{i} \\big[ P_i \\cdot f(\\mathbf{r} \\mid m_i) \\big]$$
          <p>Lấy $\\ln(\\cdot)$, bỏ hằng số chung, nhân với $N_0/2$ và khai triển bình phương chuẩn $\\|\\mathbf{r} - \\mathbf{s}_i\\|^2 = \\|\\mathbf{r}\\|^2 - 2\\mathbf{r}^T\\mathbf{s}_i + \\|\\mathbf{s}_i\\|^2$ (bỏ $\\|\\mathbf{r}\\|^2$ vì không phụ thuộc chỉ số $i$, đặt năng lượng $E_i = \\|\\mathbf{s}_i\\|^2$):</p>

          <div class="thm-box">
            <div class="thm-head">Đối chiếu Luật MAP vs. Luật ML (Câu 1E Luyện tập &amp; Câu 2 Đề Cuối kỳ UET)</div>
            <ul>
              <li><b>Quy tắc MAP tổng quát (tối ưu với mọi phân bố xác suất tiên nghiệm $P_i$):</b>
                $$\\hat{m}_{\\text{MAP}} = \\arg\\min_{i}\\left( \\|\\mathbf{r} - \\mathbf{s}_i\\|^2 - N_0 \\ln P_i \\right) = \\arg\\max_{i}\\left( \\mathbf{r}^T \\mathbf{s}_i - \\frac{1}{2}E_i + \\frac{N_0}{2}\\ln P_i \\right)$$</li>
              <li><b>Quy tắc ML (Maximum Likelihood — khi không biết $P_i$ hoặc nguồn đồng xác suất $P_i = 1/M$):</b> Số hạng $\\frac{N_0}{2}\\ln(1/M)$ giống nhau ở mọi nhánh nên triệt tiêu, còn lại:
                $$\\hat{m}_{\\text{ML}} = \\arg\\min_{i} \\|\\mathbf{r} - \\mathbf{s}_i\\|^2 = \\arg\\max_{i}\\left( \\underbrace{\\mathbf{r}^T \\mathbf{s}_i}_{\\text{Inner-product}} - \\frac{1}{2}E_i \\right)$$
                <i>Trường hợp đặc biệt:</i> Nếu tất cả $M$ tín hiệu có <b>cùng năng lượng</b> ($E_1 = \\dots = E_M$, như $M$-PSK hay BFSK), có thể bỏ luôn bộ trừ $-\\frac{1}{2}E_i$ và chỉ chọn nhánh có tích vô hướng $\\mathbf{r}^T \\mathbf{s}_i$ lớn nhất!</li>
            </ul>
          </div>

          <div class="svg-diagram-card">
            <svg viewBox="0 0 740 190" aria-label="Sơ đồ bộ quyết định tích vô hướng ML/MAP">
              <defs>
                <marker id="arr2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="var(--accent)" />
                </marker>
              </defs>
              <text x="18" y="96" fill="var(--fg)" font-family="var(--font-mono)" font-size="13" font-weight="700">x (hay r)</text>
              <line x1="82" y1="92" x2="132" y2="92" stroke="var(--accent)" stroke-width="1.8"/>
              <line x1="132" y1="42" x2="132" y2="146" stroke="var(--accent)" stroke-width="1.8"/>

              <!-- Branch 1 -->
              <line x1="132" y1="42" x2="178" y2="42" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr2)"/>
              <rect x="166" y="12" width="234" height="62" rx="9" fill="none" stroke="var(--mut)" stroke-dasharray="5,4"/>
              <text x="283" y="25" text-anchor="middle" fill="var(--mut)" font-family="var(--font-ui)" font-size="10.5">Inner-product calculator (x^T s_1)</text>
              <circle cx="198" cy="44" r="14" fill="var(--surface)" stroke="var(--fg)" stroke-width="1.4"/>
              <text x="198" y="48" text-anchor="middle" fill="var(--fg)" font-size="13">×</text>
              <text x="198" y="72" text-anchor="middle" fill="var(--accent-strong)" font-family="var(--font-mono)" font-size="11">s_1</text>
              <line x1="212" y1="44" x2="246" y2="44" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr2)"/>
              <rect x="248" y="29" width="108" height="30" rx="6" fill="var(--surface)" stroke="var(--bd-strong)"/>
              <text x="302" y="48" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="11.5" font-weight="600">Accumulator</text>

              <line x1="356" y1="44" x2="432" y2="44" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr2)"/>
              <circle cx="450" cy="44" r="15" fill="var(--surface)" stroke="var(--fg)" stroke-width="1.4"/>
              <text x="450" y="49" text-anchor="middle" fill="var(--fg)" font-size="13">Σ</text>
              <text x="450" y="81" text-anchor="middle" fill="var(--ink-err)" font-family="var(--font-mono)" font-size="11">-½E_1 (+½N₀lnP₁)</text>
              <line x1="450" y1="68" x2="450" y2="59" stroke="var(--ink-err)" stroke-width="1.4"/>
              <line x1="465" y1="44" x2="538" y2="72" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr2)"/>

              <!-- Dots -->
              <text x="295" y="102" text-anchor="middle" fill="var(--mut)" font-size="18">⋮</text>

              <!-- Branch M -->
              <line x1="132" y1="146" x2="178" y2="146" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr2)"/>
              <circle cx="198" cy="146" r="14" fill="var(--surface)" stroke="var(--fg)" stroke-width="1.4"/>
              <text x="198" y="150" text-anchor="middle" fill="var(--fg)" font-size="13">×</text>
              <text x="198" y="175" text-anchor="middle" fill="var(--accent-strong)" font-family="var(--font-mono)" font-size="11">s_M</text>
              <line x1="212" y1="146" x2="246" y2="146" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr2)"/>
              <rect x="248" y="131" width="108" height="30" rx="6" fill="var(--surface)" stroke="var(--bd-strong)"/>
              <text x="302" y="150" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="11.5" font-weight="600">Accumulator</text>
              <line x1="356" y1="146" x2="432" y2="146" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr2)"/>
              <circle cx="450" cy="146" r="15" fill="var(--surface)" stroke="var(--fg)" stroke-width="1.4"/>
              <text x="450" y="151" text-anchor="middle" fill="var(--fg)" font-size="13">Σ</text>
              <text x="450" y="182" text-anchor="middle" fill="var(--ink-err)" font-family="var(--font-mono)" font-size="11">-½E_M (+½N₀lnP_M)</text>
              <line x1="465" y1="146" x2="538" y2="112" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr2)"/>

              <!-- Select Largest -->
              <rect x="540" y="64" width="114" height="58" rx="10" fill="var(--ink-ok-soft)" stroke="var(--ink-ok)" stroke-width="1.6"/>
              <text x="597" y="90" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">Select</text>
              <text x="597" y="106" text-anchor="middle" fill="var(--fg)" font-family="var(--font-ui)" font-size="12" font-weight="700">Largest</text>
              <line x1="654" y1="93" x2="692" y2="93" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr2)"/>
              <text x="714" y="98" text-anchor="middle" fill="var(--fg)" font-family="var(--font-mono)" font-size="13" font-weight="700">m̂</text>
            </svg>
            <div class="svg-caption">Hình 3.1: Cấu trúc bộ quyết định tích vô hướng trong không gian tín hiệu (Đề Cuối kỳ UET 2023–2024 Câu 2).</div>
          </div>
        `,
      },
      {
        id: '3-3',
        code: '3.3',
        title: 'So sánh BPSK Đối cực vs. BFSK Trực giao & Lợi thế Năng lượng 3 dB',
        slideRef: 'Slide 3, tr. 38–46',
        proakisRef: 'Ch. 8 (§8.3) & Ch. 9 (§9.2)',
        lead:
          'Đặt hai điểm tín hiệu đối xứng qua gốc tọa độ (BPSK: $d = 2\\sqrt{E_b}$) luôn tạo khoảng cách lớn gấp $\\sqrt{2}$ lần so với đặt trên hai trục vuông góc (BFSK: $d = \\sqrt{2E_b}$). Hệ số $\\sqrt{2}$ về khoảng cách chính là lợi thế tiết kiệm một nửa công suất ($3\\text{ dB}$) của BPSK!',
        terms: [
          { term: 'Antipodal (BPSK)', vi: 'Tín hiệu đối cực', def: '$s_2(t) = -s_1(t)$, không gian $N=1$ chiều: $s_1 = +\\sqrt{E_b}, s_2 = -\\sqrt{E_b} \\implies d = 2\\sqrt{E_b}$.' },
          { term: 'Orthogonal (BFSK)', vi: 'Tín hiệu trực giao', def: '$\\langle s_1, s_2 \\rangle = 0$, không gian $N=2$ chiều: $\\mathbf{s}_1 = [\\sqrt{E_b}, 0]^T, \\mathbf{s}_2 = [0, \\sqrt{E_b}]^T \\implies d = \\sqrt{2E_b}$.' },
          { term: 'Noncoherent Detection', vi: 'Tách sóng không kết hợp', def: 'Tách sóng đường bao khi máy thu không đồng bộ được pha sóng mang (không dùng được cho PSK thuần, nhưng dùng được cho FSK).' },
        ],
        quickFormulas: [
          { label: 'BPSK & QPSK kết hợp (cùng BER theo $E_b/N_0$!)', tex: '$d = 2\\sqrt{E_b} \\implies P_b = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$' },
          { label: 'BFSK trực giao kết hợp (kém BPSK $3\\text{ dB}$)', tex: '$d = \\sqrt{2E_b} \\implies P_b = Q\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$' },
          { label: 'BFSK trực giao không kết hợp (tách đường bao)', tex: '$P_b = \\frac{1}{2}\\exp\\!\\left(-\\frac{E_b}{2N_0}\\right)$' },
        ],
        examRecipe: [
          '<b>Khi đề hỏi "So sánh BER của BPSK, QPSK và 8-PSK" (Câu 1 Đề GK II 2023–2024 trên UETCHIP):</b> Phải nhấn mạnh điểm ăn tiền nhất: <b>BPSK và QPSK (ánh xạ Gray) có cùng xác suất lỗi bit $P_b = Q(\\sqrt{2E_b/N_0})$</b> vì QPSK thực chất là hai nhánh BPSK độc lập đặt vuông góc trên $\\cos$ và $\\sin$ (tăng gấp đôi hiệu suất phổ mà không tốn thêm $E_b/N_0$!). Còn 8-PSK có các điểm ép sát nhau trên vòng tròn ($d_{\\min} = 2\\sqrt{3E_b}\\sin(\\pi/8)$) nên <b>BER kém hơn BPSK/QPSK khoảng $3.6\\text{ dB}$</b> đổi lấy hiệu suất phổ gấp 3 lần BPSK.',
        ],
        lessonHtml: `
          <h2>1. Đối chiếu Hình học &amp; Hiệu năng BPSK, QPSK, 8-PSK và BFSK</h2>
          <p>Trong kênh AWGN, xác suất lỗi cặp giữa hai tín hiệu cách nhau khoảng cách Euclid $d$ luôn tuân theo quy luật $P_2 = Q\\!\\left(\\frac{d}{\\sqrt{2N_0}}\\right)$. Hãy đặt từng phương pháp điều chế lên bàn cân cùng năng lượng trên mỗi bit $E_b$:</p>

          <table>
            <thead>
              <tr>
                <th>Phương thức</th>
                <th>Số chiều $N$ &amp; Số điểm $M$</th>
                <th>Khoảng cách $d_{\\min}$ theo $E_b$</th>
                <th>Xác suất lỗi bit $P_b$ (ánh xạ Gray)</th>
                <th>Đánh giá Năng lượng &amp; Phổ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>BPSK</b> (Đối cực)</td>
                <td>$N = 1, M = 2$</td>
                <td>$2\\sqrt{E_b}$</td>
                <td>$Q\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right)$</td>
                <td>Chuẩn tham chiếu năng lượng tốt nhất cho $M=2$; hiệu suất phổ cơ bản.</td>
              </tr>
              <tr>
                <td><b>QPSK</b> (4-PSK Gray)</td>
                <td>$N = 2, M = 4$ ($E_s = 2E_b$)</td>
                <td>$\\sqrt{2E_s} = 2\\sqrt{E_b}$</td>
                <td>$Q\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right)$</td>
                <td><b>BER y hệt BPSK</b> nhưng băng thông giảm một nửa (hiệu suất phổ gấp đôi)!</td>
              </tr>
              <tr>
                <td><b>8-PSK</b> (Gray)</td>
                <td>$N = 2, M = 8$ ($E_s = 3E_b$)</td>
                <td>$2\\sqrt{3E_b}\\sin(\\pi/8) \\approx 1.326\\sqrt{E_b}$</td>
                <td>$\\approx \\dfrac{2}{3}Q\\!\\left(\\sqrt{6\\sin^2\\!\\frac{\\pi}{8}\\cdot\\frac{E_b}{N_0}}\\right)$</td>
                <td>Truyền 3 bit/symbol nhưng cần tăng $E_b/N_0$ thêm $\\approx 3.57\\text{ dB}$ so với QPSK.</td>
              </tr>
              <tr>
                <td><b>BFSK</b> (Trực giao kết hợp)</td>
                <td>$N = 2, M = 2$</td>
                <td>$\\sqrt{2E_b}$</td>
                <td>$Q\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$</td>
                <td><b>Kém BPSK đúng $3\\text{ dB}$</b> (tốn gấp đôi công suất cho cùng $P_b$) và tốn băng thông hơn.</td>
              </tr>
              <tr>
                <td><b>BFSK</b> (Không kết hợp)</td>
                <td>$N = 2, M = 2$ (tách bao)</td>
                <td>—</td>
                <td>$\\dfrac{1}{2}e^{-E_b/(2N_0)}$</td>
                <td>Kém hơn BFSK kết hợp $\\sim 1\\text{ dB}$ ở SNR cao nhưng <b>không cần mạch khóa pha PLL</b>.</td>
              </tr>
            </tbody>
          </table>

          <h2>2. BER là gì và Làm thế nào để Ước lượng BER trên Thực tế? (Đề GK II UET 2023–2024)</h2>
          <div class="proof-box">
            <div class="proof-head"> Khung trả lời tự luận chuẩn 3 ý</div>
            <ol>
              <li><b>Định nghĩa:</b> <b>BER (Bit Error Rate / Bit Error Probability)</b> là tỉ số kỳ vọng giữa số bit bị giải mã sai $N_{\\text{err}}$ trên tổng số bit đã truyền $N_{\\text{total}}$ khi $N_{\\text{total}}$ đủ lớn: $\\text{BER} = \\lim_{N_{\\text{total}}\\to\\infty} \\frac{N_{\\text{err}}}{N_{\\text{total}}}$.</li>
              <li><b>Ước lượng lý thuyết (Giải tích):</b> Từ mô hình kênh (AWGN, Rayleigh), chòm sao điều chế ($d_{\\min}$) và tỉ số $E_b/N_0$ đo được, tính qua hàm $Q(x)$ hoặc cận hợp (Union Bound).</li>
              <li><b>Ước lượng thực nghiệm / mô phỏng (Monte Carlo &amp; Pilot/PRBS):</b> Phát một chuỗi bit giả ngẫu nhiên chuẩn đã biết trước (PRBS hoặc chuỗi Pilot/Training), đếm số lỗi $N_{\\text{err}}$ tại máy thu và lấy $\\widehat{\\text{BER}} = N_{\\text{err}} / N_{\\text{total}}$. <i>Quy tắc độ tin cậy thống kê:</i> Để ước lượng chính xác mức $\\text{BER} = 10^{-k}$, cần truyền tối thiểu $N_{\\text{total}} \\ge 100 \\times 10^k = 10^{k+2}$ bit (tức đếm được ít nhất $\\sim 100$ sự kiện lỗi!).</li>
            </ol>
          </div>
        `,
      },
      {
        id: '3-4',
        code: '3.4',
        title: 'Thiết kế Chòm sao 2D (M-QAM), Ánh xạ Gray & Phép Biến đổi Cứng (Quay, Tịnh tiến)',
        slideRef: 'Slide 3, tr. 42–51',
        proakisRef: 'Ch. 8 (§8.5.3 – §8.5.4)',
        lead:
          'Quay chòm sao quanh gốc tọa độ không làm thay đổi cả khoảng cách $d_{\\min}$ lẫn năng lượng $E_s$; còn dịch chòm sao đi một véc-tơ $\\mathbf{c}$ vẫn giữ nguyên $d_{\\min}$ (vì vậy giữ nguyên BER!) nhưng làm lãng phí thêm năng lượng $\\|\\mathbf{c}\\|^2$ nếu chòm sao ban đầu đã đặt trọng tâm tại gốc $(0,0)$.',
        terms: [
          { term: 'Gray Mapping', vi: 'Ánh xạ mã Gray', def: 'Gán nhãn bit sao cho hai điểm chòm sao lân cận gần nhất (cách nhau $d_{\\min}$) chỉ khác nhau đúng 1 bit: $P_b \\approx P_s / \\log_2 M$.' },
          { term: 'Rigid Transformation', vi: 'Phép biến đổi cứng (Dời hình)', def: 'Phép quay ma trận trực giao $R$ và tịnh tiến $+\\mathbf{c}$: luôn bảo toàn mọi khoảng cách Euclid giữa các điểm.' },
          { term: 'Figure of Merit', vi: 'Hệ số phẩm chất chòm sao', def: 'Tỉ số chuẩn hóa $\\eta_P = d_{\\min}^2 / E_b$ (hoặc $d_{\\min}/\\sqrt{E_b}$): chòm sao nào có tỉ số này lớn hơn thì tiết kiệm công suất hơn.' },
        ],
        quickFormulas: [
          { label: 'Năng lượng trung bình & năng lượng bit chòm sao $M$ điểm', tex: '$E_s = \\frac{1}{M}\\sum_{i=1}^M (x_i^2 + y_i^2), \\quad E_b = \\frac{E_s}{\\log_2 M}$' },
          { label: 'Ma trận quay ngược chiều (CCW) vs. cùng chiều (CW) góc $\\theta$', tex: '$R_{\\text{CCW}}(\\theta) = \\begin{bmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{bmatrix}, \\; R_{\\text{CW}}(\\theta) = \\begin{bmatrix}\\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta\\end{bmatrix}$' },
          { label: 'Năng lượng sau phép tịnh tiến $\\mathbf{s}_i\' = R\\mathbf{s}_i + \\mathbf{c}$', tex: '$d_{\\min}\' = d_{\\min}, \\quad E_s\' = E_s + 2(R\\bar{\\mathbf{s}})^T\\mathbf{c} + \\|\\mathbf{c}\\|^2 \\stackrel{\\bar{\\mathbf{s}}=\\mathbf{0}}{=} E_s + \\|\\mathbf{c}\\|^2$' },
        ],
        examRecipe: [
          '<b>Khi so sánh hai chòm sao 8-QAM A và B (Đề 01 &amp; Đề 03):</b> (1) Đếm tọa độ 8 điểm theo đối xứng góc phần tư cho nhanh, tính $E_s = \\frac{1}{8}\\sum(x_i^2 + y_i^2)$ và $E_b = E_s/3$; (2) Tìm $d_{\\min}$ giữa hai điểm gần nhau nhất; (3) Kết luận chòm nào có $\\frac{d_{\\min}^2}{E_b}$ lớn hơn thì hiệu quả năng lượng cao hơn (và độ lợi bằng $10\\log_{10}\\!\\left(\\frac{d_{\\min,A}^2 / E_{b,A}}{d_{\\min,B}^2 / E_{b,B}}\\right)\\text{ dB}$).',
          '<b>Nguyên lý vàng thiết kế chòm sao tối ưu:</b> Trọng tâm chòm sao $\\bar{\\mathbf{s}} = \\frac{1}{M}\\sum P_i \\mathbf{s}_i$ bắt buộc phải đặt trùng gốc tọa độ $\\mathbf{0}$ để không lãng phí công suất phát phần một chiều DC!',
        ],
        lessonHtml: `
          <h2>1. Định lý Tối ưu Trọng tâm và Các Phép Biến đổi Hình học trên Chòm sao 2D</h2>
          <p>Xét chòm sao gốc $\\mathcal{A} = \\{\\mathbf{s}_1, \\dots, \\mathbf{s}_M\\} \\subset \\mathbb{R}^2$ đồng xác suất. Thực hiện phép quay ma trận trực giao $R$ ($R^T R = I$) quanh gốc tọa độ rồi tịnh tiến đi một véc-tơ $\\mathbf{c} = [c_x, c_y]^T$ để tạo chòm sao mới $\\mathcal{B}$ với $\\mathbf{s}_i' = R\\mathbf{s}_i + \\mathbf{c}$:</p>
          <ol>
            <li><b>Khoảng cách Euclid bất biến tuyệt đối:</b>
              $$\\|\\mathbf{s}_i' - \\mathbf{s}_k'\\| = \\|R(\\mathbf{s}_i - \\mathbf{s}_k)\\| = \\|\\mathbf{s}_i - \\mathbf{s}_k\\| \\implies d_{\\min,B} = d_{\\min,A} \\iff \\frac{d_{\\min,B}}{d_{\\min,A}} = 1$$
              Do miền Voronoi chỉ xoay và tịnh tiến theo các điểm cùng nhiễu Gauss đẳng hướng, <b>xác suất lỗi ký hiệu $P_s$ của hai chòm sao là hoàn toàn như nhau!</b></li>
            <li><b>Sự thay đổi năng lượng trung bình (Định lý Steiner / Huygens):</b>
              $$E_{s,B} = \\frac{1}{M}\\sum_{i=1}^M \\|R\\mathbf{s}_i + \\mathbf{c}\\|^2 = \\underbrace{\\frac{1}{M}\\sum_{i=1}^M \\|\\mathbf{s}_i\\|^2}_{E_{s,A}} + 2\\,(R\\bar{\\mathbf{s}}_A)^T \\mathbf{c} + \\|\\mathbf{c}\\|^2$$
              Nếu chòm sao gốc $\\mathcal{A}$ đối xứng có trọng tâm tại gốc $\\bar{\\mathbf{s}}_A = \\mathbf{0}$ (như QPSK $(\\pm 1, \\pm 1)$), số hạng chéo bằng $0$ nên:
              $$E_{s,B} = E_{s,A} + \\|\\mathbf{c}\\|^2 = E_{s,A} + c_x^2 + c_y^2 \\ge E_{s,A}$$
              Nghĩa là đặt trọng tâm tại $\\mathbf{0}$ luôn tiêu tốn <b>ít năng lượng nhất</b> cho cùng một xác suất lỗi!</li>
          </ol>

          <div class="trap-box">
            <div class="trap-head">Cẩn thận dấu của Ma trận quay $45^\\circ$ (Đề 02 vs. Đề 04)</div>
            Kiểm tra nhanh bằng điểm $(1, 0)^T$ trên trục hoành dương:
            <ul>
              <li>Quay <b>ngược chiều kim đồng hồ (CCW, $+45^\\circ$)</b> đưa $(1,0)^T$ lên góc phần tư I $(\\frac{1}{\\sqrt{2}}, +\\frac{1}{\\sqrt{2}})^T \\implies$ cột 1 của $R_{\\text{CCW}}$ là $\\frac{1}{\\sqrt{2}}[1, +1]^T$, vậy $R_{\\text{CCW}} = \\frac{1}{\\sqrt{2}}\\begin{bmatrix}1 & -1 \\\\ 1 & 1\\end{bmatrix}$.</li>
              <li>Quay <b>cùng chiều kim đồng hồ (CW, $-45^\\circ$)</b> đưa $(1,0)^T$ xuống góc phần tư IV $(\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}})^T \\implies$ cột 1 của $R_{\\text{CW}}$ là $\\frac{1}{\\sqrt{2}}[1, -1]^T$, vậy $R_{\\text{CW}} = \\frac{1}{\\sqrt{2}}\\begin{bmatrix}1 & 1 \\\\ -1 & 1\\end{bmatrix}$.</li>
            </ul>
          </div>

          <h2>2. So sánh $M$-QAM Vuông và $M$-PSK ở Mức Điều chế Cao ($M \\ge 8$)</h2>
          <p>Với $M = 16, 64, 256$, nếu xếp tất cả $M$ điểm lên một đường tròn duy nhất ($M$-PSK), các điểm chen chúc ở chu vi ngoài khiến $d_{\\min}$ thu nhỏ rất nhanh trong khi phần diện tích bên trong hình tròn bị bỏ trống lãng phí. Ngược lại, <b>$M$-QAM vuông</b> rải đều các điểm trên lưới tọa độ 2 chiều $(I, Q)$ giúp $d_{\\min}$ lớn hơn hẳn cùng mức năng lượng trung bình $E_s$ (ví dụ 16-QAM tiết kiệm $\\approx 4\\text{ dB}$ công suất so với 16-PSK!). Với $M = 8$, chòm sao 8-QAM dạng hai vòng tròn lồng nhau $(1 + \\sqrt{3})$ hoặc lưới chữ nhật đều vượt trội hơn 8-PSK trong kênh tuyến tính.</p>
        `,
      },
    ],
  },
];
