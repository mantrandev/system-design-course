CH({
  id: 'c08', mod: 3, num: '8', title: 'Thiết kế dịch vụ rút gọn URL',
  subtitle: 'Hai API, một bảng ba cột, và câu hỏi chính: sinh 7 ký tự thế nào cho không trùng.',
  minutes: 16, level: 'Trung bình',
  legend: [['req', 'request'], ['res', 'response'], ['write', 'tạo link'], ['ping', 'tra cứu'], ['empty', 'cache miss'], ['fail', 'trùng / lỗi']],
  goals: [
    ['Ước lượng QPS và dung lượng 10 năm', 2],
    ['301 hay 302 khi chuyển hướng', 4],
    ['Vì sao alias dài 7 ký tự', 5],
    ['Hash + xử lý trùng so với base 62', 7],
    ['Luồng rút gọn và luồng chuyển hướng', 9],
    ['Rate limiter, scale và analytics', 10]
  ],
  scene: {
    chips: [
      { id: 'w', label: 'Ghi' },
      { id: 'r', label: 'Đọc' },
      { id: 'rec', label: 'Bản ghi 10 năm' },
      { id: 'len', label: 'Độ dài alias' }
    ],
    nodes: {
      user: { kind: 'device', at: [-12, 12], size: [4.6, 3.8, 0.9], label: 'người dùng' },
      site: { kind: 'box', at: [-14, -2], size: [2.6, 2.6, 2], tone: 'slab', title: 'Site', label: 'trang gốc' },
      lb: { kind: 'box', at: [-3, 7], size: [2.4, 2.4, 1.6], tone: 'green', title: 'LB' },
      web1: { kind: 'box', at: [-2, -4], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'Web 1', lines: 2 },
      web2: { kind: 'box', at: [6, 4], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'Web 2', lines: 2 },
      db: { kind: 'cyl', at: [10, -8], r: 1.5, h: 2.4, tone: 'purple', title: 'DB', noteAt: 'bottom' },
      cache: { kind: 'box', at: [1, -15], size: [2.6, 2.6, 2], tone: 'yellow', title: 'Cache' },
      bloom: { kind: 'box', at: [-7, -13], size: [2.4, 2.4, 1.8], tone: 'yellow', title: 'Bloom' },
      idgen: { kind: 'box', at: [-7, -13], size: [2.6, 2.6, 2.4], tone: 'blue', title: 'ID gen', lines: 1 }
    },
    links: {
      uw: { from: 'user', to: 'web1' },
      us: { from: 'user', to: 'site', style: 'dashed' },
      ul: { from: 'user', to: 'lb' },
      l1: { from: 'lb', to: 'web1' },
      l2: { from: 'lb', to: 'web2' },
      w1d: { from: 'web1', to: 'db' },
      w2d: { from: 'web2', to: 'db' },
      w1c: { from: 'web1', to: 'cache' },
      w1b: { from: 'web1', to: 'bloom' },
      w1i: { from: 'web1', to: 'idgen' }
    },
    steps: [
      {
        short: 'Yêu cầu', title: 'Link dài vào, link ngắn ra', chapter: ['Yêu cầu', 'sand'],
        body: '<p>Dịch vụ nhận một link dài như <code>https://shop.vn/sp?id=8812&amp;ref=mail…</code> và trả về alias ngắn như <code>tinyurl.com/qpjF8n6</code>. Bấm alias thì được chuyển tới link gốc.</p><p>Chốt phạm vi: 100 triệu URL mới mỗi ngày; alias càng ngắn càng tốt, chỉ gồm 0-9, a-z, A-Z; không sửa, không xoá. Hai việc chính là <b>rút gọn</b> và <b>chuyển hướng</b>, kèm sẵn sàng cao và co giãn tốt.</p>',
        callout: { kind: 'insight', title: 'Ý chính', text: 'Bài toán nhỏ nhưng đủ mọi thứ: ước lượng, API, mô hình dữ liệu, hàm băm và cache.' },
        show: ['user', 'web1', 'site'], focus: ['web1'],
        flows: [{ on: 'uw' }, { on: 'uw', kind: 'res', back: true }, { on: 'us' }, { on: 'us', kind: 'res', back: true }],
        chips: { w: ['—'], r: ['—'], rec: ['—'], len: ['—'] }
      },
      {
        short: 'Ước lượng', title: 'Ước lượng tải và dung lượng', chapter: ['Yêu cầu', 'sand'],
        body: '<p>Ghi: 100 triệu / 86400 giây ≈ <b>1160 URL/s</b>. Giả sử đọc gấp 10 lần ghi: ≈ <b>11600 lượt/s</b>.</p><p>Chạy 10 năm: 100 triệu × 365 × 10 = <b>365 tỷ bản ghi</b>. URL trung bình 100 byte thì cần khoảng 365 tỷ × 100 B ≈ <b>36.5 TB</b>. Đọc nhiều gấp 10 lần ghi là gợi ý sớm rằng sẽ cần cache.</p>',
        callout: { kind: 'tip', title: 'Mẹo', text: 'Nói to từng giả định và phép tính để người phỏng vấn cùng chốt số với bạn.' },
        show: ['db'], focus: ['db'],
        notes: { db: ['~36.5 TB', 'info'] },
        flows: [{ on: 'uw', kind: 'write' }, { on: 'w1d', kind: 'write' }, { on: 'uw', kind: 'res', back: true }],
        chips: { w: ['1160 /s'], r: ['11600 /s', 'warn'], rec: ['365 tỷ'] }
      },
      {
        short: 'API', title: 'Hai endpoint là đủ', chapter: ['Thiết kế', 'blue'],
        body: '<p>Thiết kế kiểu REST. <b>Rút gọn</b>: <code>POST api/v1/data/shorten</code> với tham số <code>longUrl</code>, trả về short URL. <b>Chuyển hướng</b>: <code>GET api/v1/{shortUrl}</code>, trả long URL kèm mã chuyển hướng HTTP.</p><p>Bản ngây thơ nhất phía server là một hash table giữ cặp &lt;shortURL, longURL&gt;: nhận short, tra bảng, chuyển hướng.</p>',
        focus: ['web1'],
        notes: { db: null, web1: ['short → long', 'info'] },
        flows: [{ on: 'uw', kind: 'write' }, { on: 'uw', kind: 'res', back: true }, { wait: 300 }, { on: 'uw' }, { on: 'uw', kind: 'res', back: true }, { on: 'us' }]
      },
      {
        short: '301 / 302', title: '301 hay 302?', chapter: ['Thiết kế', 'blue'],
        body: '<p><b>301</b> (chuyển vĩnh viễn): trình duyệt nhớ kết quả, lần sau đi thẳng tới trang gốc, không ghé server của ta nữa. Giảm tải tối đa.</p><p><b>302</b> (chuyển tạm thời): lần bấm nào cũng ghé server của ta trước rồi mới đi tiếp. Tốn tải hơn nhưng đếm được lượt bấm và nguồn bấm. Cần analytics thì chọn 302.</p>',
        callout: { kind: 'tip', title: 'Đánh đổi', text: 'Không có đáp án đúng duy nhất: nói rõ ưu tiên là giảm tải hay đo lường.' },
        focus: ['user'],
        notes: { web1: null, user: ['301: trình duyệt nhớ', 'info'] },
        flows: [{ on: 'uw' }, { on: 'uw', kind: 'res', back: true }, { on: 'us' }, { on: 'us', kind: 'res', back: true }, { wait: 400 }, { on: 'us' }, { on: 'us', kind: 'res', back: true }]
      },
      {
        short: 'Bảng, 7 ký tự', title: 'Bảng dữ liệu và độ dài alias', chapter: ['Thiết kế', 'blue'],
        body: '<p>Hash table trong RAM không chứa nổi 365 tỷ dòng. Đưa vào database quan hệ, bảng tối giản ba cột: <code>id</code>, <code>shortURL</code>, <code>longURL</code>.</p><p>Mỗi vị trí trong alias có 62 lựa chọn, nên n ký tự cho 62^n tổ hợp. 62^6 ≈ 56.8 tỷ, chưa đủ; 62^7 ≈ 3500 tỷ, dư cho 365 tỷ. Chốt <b>7 ký tự</b>.</p>',
        focus: ['db'],
        notes: { user: null, db: ['id · short · long', 'info'] },
        flows: [{ on: 'uw', kind: 'write' }, { on: 'w1d', kind: 'write' }, { on: 'w1d', kind: 'res', back: true }, { on: 'uw', kind: 'res', back: true }],
        chips: { len: ['7 ký tự', 'good'] }
      },
      {
        short: 'Hash', title: 'Cách 1: băm rồi xử lý trùng', chapter: ['Đào sâu', 'violet'],
        body: '<p>Băm long URL bằng CRC32, MD5 hay SHA-1 rồi lấy 7 ký tự đầu. Hash nào cũng dài hơn 7 ký tự, và cắt ngắn thì dễ trùng. Trùng thì nối thêm một chuỗi cố định vào URL, băm lại, lặp tới khi hết trùng.</p><p>Mỗi lần thử lại phải hỏi DB đã có chưa, khá tốn. <span class="term">Bloom filter</span> (tập hợp xác suất, nhanh, ít bộ nhớ) trả lời trước: chắc chắn chưa có thì khỏi hỏi DB.</p>',
        show: ['bloom'], focus: ['bloom'],
        notes: { db: null, bloom: ['trùng → băm lại', 'warn'] },
        flows: [{ on: 'uw', kind: 'write' }, { on: 'w1b', kind: 'ping' }, { on: 'w1b', kind: 'fail', back: true }, { on: 'w1b', kind: 'ping' }, { on: 'w1b', kind: 'res', back: true }, { on: 'w1d', kind: 'write' }, { on: 'uw', kind: 'res', back: true }]
      },
      {
        short: 'Base 62', title: 'Cách 2: đổi ID sang base 62', chapter: ['Đào sâu', 'violet'],
        body: '<p>Mỗi URL mới nhận một ID số duy nhất, rồi đổi ID sang <span class="term">base 62</span> (0-9 là 0–9, a-z là 10–35, A-Z là 36–61). Ví dụ 100000 = 26 × 62² + 0 × 62 + 56, ra chữ số [26, 0, 56], tức <code>q0U</code>.</p><p>So với cách 1: không bao giờ trùng, khỏi thử lại. Đổi lại, độ dài tăng theo ID, cần bộ sinh ID (bài 7), và ID kế tiếp đoán được, có thể thành rủi ro bảo mật.</p>',
        hide: ['bloom'], show: ['idgen'], focus: ['idgen'],
        notes: { bloom: null, idgen: ['100000 → q0U', 'info'] },
        flows: [{ on: 'uw', kind: 'write' }, { on: 'w1i', kind: 'ping' }, { on: 'w1i', kind: 'res', back: true }, { on: 'w1d', kind: 'write' }, { on: 'uw', kind: 'res', back: true }]
      },
      {
        short: 'Rút gọn', title: 'Luồng rút gọn', chapter: ['Đào sâu', 'violet'],
        body: '<p>Chọn base 62. Luồng: (1) nhận long URL; (2) tra DB xem URL này đã rút gọn chưa, có thì trả short cũ; (3) chưa thì xin ID mới từ bộ sinh ID; (4) đổi ID sang base 62; (5) lưu dòng (id, short, long) rồi trả short.</p><p>Ví dụ: ID 1500000000000 thành <code>qpjF8n6</code>, vừa đúng 7 ký tự. Phía trước giờ có load balancer chia tải cho các web server.</p>',
        changes: [['+', 'Load balancer'], ['~', 'Tra trùng long URL trước khi tạo']],
        show: ['lb'], focus: ['web1'], linkStyle: { uw: 'hidden' },
        notes: { idgen: ['1500000000000', 'info'], db: ['chưa có → tạo', 'info'] },
        flows: [{ on: 'ul', kind: 'write' }, { on: 'l1', kind: 'write' }, { on: 'w1d', kind: 'ping' }, { on: 'w1d', kind: 'empty', back: true }, { on: 'w1i', kind: 'ping' }, { on: 'w1i', kind: 'res', back: true }, { on: 'w1d', kind: 'write' }, { on: 'l1', kind: 'res', back: true }, { on: 'ul', kind: 'res', back: true }]
      },
      {
        short: 'Chuyển hướng', title: 'Luồng chuyển hướng có cache', chapter: ['Đào sâu', 'violet'],
        body: '<p>Đọc gấp 10 lần ghi, nên cặp &lt;short, long&gt; nằm trong cache. Người dùng bấm <code>tinyurl.com/qpjF8n6</code>; load balancer chuyển tới một web server; có trong cache thì trả long URL ngay; không thì đọc DB, ghi vào cache rồi trả.</p><p>DB cũng không có thì short URL sai: trả 404.</p>',
        changes: [['+', 'Cache'], ['+', 'Web 2']],
        show: ['web2', 'cache'], focus: ['cache'],
        notes: { idgen: null, db: null, cache: ['hit ~1 ms', 'ok'] },
        flows: [{ on: 'ul' }, { on: 'l1' }, { on: 'w1c', kind: 'ping' }, { on: 'w1c', kind: 'empty', back: true }, { on: 'w1d' }, { on: 'w1d', kind: 'res', back: true }, { on: 'l1', kind: 'res', back: true }, { on: 'ul', kind: 'res', back: true }, { on: 'us' }, { wait: 300 }, { on: 'ul' }, { on: 'l1' }, { on: 'w1c', kind: 'ping' }, { on: 'w1c', kind: 'res', back: true }, { on: 'l1', kind: 'res', back: true }, { on: 'ul', kind: 'res', back: true }],
        chips: { r: ['11600 /s', 'good'] }
      },
      {
        short: 'Mở rộng', title: 'Nếu còn thời gian', chapter: ['Thảo luận', 'amber'],
        body: '<p><b>Rate limiter</b> (bài 4) chặn kẻ xấu gửi hàng loạt yêu cầu rút gọn, lọc theo IP hoặc luật khác. <b>Web tier</b> stateless nên thêm bớt máy dễ. <b>Database</b> mở rộng bằng replication và sharding.</p><p><b>Analytics</b>: ghi lại ai bấm, lúc nào, từ đâu để trả lời câu hỏi kinh doanh (cần 302). Cuối cùng nhắc lại sẵn sàng, nhất quán và độ tin cậy.</p>',
        focus: ['lb', 'db'],
        notes: { cache: null, lb: ['rate limiter theo IP', 'warn'], db: ['replica + shard', 'info'] },
        flows: [[{ on: 'ul', kind: 'write' }, { on: 'ul', kind: 'write', ms: 900 }], { on: 'ul', kind: 'fail', back: true }, [{ on: 'ul' }], [{ on: 'l1' }, { on: 'l2', ms: 900 }], [{ on: 'w1c', kind: 'ping' }, { on: 'w2d' }], [{ on: 'w1c', kind: 'res', back: true }, { on: 'w2d', kind: 'res', back: true }], [{ on: 'l1', kind: 'res', back: true }, { on: 'l2', kind: 'res', back: true }], { on: 'ul', kind: 'res', back: true }]
      },
      {
        short: 'Tổng kết', title: 'Rút gọn URL trong một trang', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>~1160 ghi/s, ~11600 đọc/s, 365 tỷ bản ghi trong 10 năm.</li><li>Hai API: POST rút gọn, GET chuyển hướng.</li><li>301 giảm tải, 302 đo được lượt bấm.</li><li>62^7 ≈ 3500 tỷ, nên alias 7 ký tự.</li><li>Hash + xử lý trùng: độ dài cố định, phải kiểm tra trùng (Bloom filter giúp).</li><li>Base 62 từ ID duy nhất: không trùng, cần bộ sinh ID.</li><li>Cache cho đường đọc; LB, rate limiter, replication, sharding khi lớn.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Web crawler: tải hàng tỷ trang mà vẫn lịch sự với từng website.' },
        focus: [], notes: { lb: null, db: null },
        flows: [{ on: 'ul' }, { on: 'l1' }, { on: 'w1c', kind: 'ping' }, { on: 'w1c', kind: 'res', back: true }, { on: 'l1', kind: 'res', back: true }, { on: 'ul', kind: 'res', back: true }, { on: 'us' }]
      }
    ]
  }
})
