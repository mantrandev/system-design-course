CH({
  id: 'c04', mod: 2, num: '4', title: 'Thiết kế rate limiter',
  subtitle: 'Đếm request, chặn phần thừa, và giữ bộ đếm đúng khi có nhiều máy cùng đếm.',
  minutes: 20, level: 'Trung bình',
  legend: [['req', 'request'], ['res', 'response'], ['fail', 'bị chặn · 429'], ['ping', 'đọc bộ đếm'], ['push', 'nạp token'], ['slow', 'xử lý đều'], ['msg', 'luật / job']],
  goals: [
    ['Rate limiter giải quyết vấn đề gì', 1],
    ['Đặt limiter ở đâu: client, server, gateway', 3],
    ['Token bucket và leaking bucket', 5],
    ['Fixed window, sliding log, sliding counter', 8],
    ['Redis, luật, header 429', 10],
    ['Race condition và đồng bộ khi phân tán', 11]
  ],
  scene: {
    chips: [
      { id: 'algo', label: 'Thuật toán' },
      { id: 'mem', label: 'Bộ nhớ' },
      { id: 'acc', label: 'Chính xác' }
    ],
    nodes: {
      bot: { kind: 'box', at: [-17, 7], size: [2.6, 2.6, 1.8], tone: 'rose', title: 'Bot' },
      client: { kind: 'device', at: [-9, 15], size: [4.4, 3.6, 0.9], label: 'client' },
      rl: { kind: 'box', at: [-3, 5], size: [2.6, 2.6, 2.4], tone: 'green', title: 'RL', sub: 'limiter' },
      rl2: { kind: 'box', at: [8, 6], size: [2.6, 2.6, 2.4], tone: 'green', title: 'RL 2', sub: 'limiter' },
      fifo: { kind: 'box', at: [1, -3], size: [3.2, 2, 1.4], tone: 'orange', title: 'FIFO' },
      api: { kind: 'box', at: [5, -11], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'API', lines: 2 },
      bucket: { kind: 'box', at: [-8, -6], size: [2.6, 2.6, 2], tone: 'yellow', title: 'Bucket', noteAt: 'right' },
      counter: { kind: 'box', at: [-8, -6], size: [2.6, 2.6, 2], tone: 'yellow', title: 'Đếm', noteAt: 'right' },
      log: { kind: 'box', at: [-8, -6], size: [2.6, 2.6, 2], tone: 'yellow', title: 'Log', noteAt: 'right' },
      redis: { kind: 'box', at: [-8, -6], size: [2.6, 2.6, 2], tone: 'yellow', title: 'Redis', noteAt: 'right' },
      refill: { kind: 'box', at: [-18, -4], size: [2.4, 2.4, 1.6], tone: 'orange', title: 'Nạp' },
      rcache: { kind: 'box', at: [4, 12], size: [2.4, 2.4, 1.8], tone: 'yellow', title: 'Cache', sub: 'luật' },
      worker: { kind: 'box', at: [15, 9], size: [2.4, 2.4, 2], tone: 'blue', title: 'Worker', lines: 1 },
      rules: { kind: 'cyl', at: [24, 4], r: 1.3, h: 2, tone: 'purple', title: 'Rules' },
      dq: { kind: 'box', at: [12, -4], size: [3.2, 2, 1.4], tone: 'orange', title: 'Queue', noteAt: 'bottom' }
    },
    links: {
      b: { from: 'bot', to: 'api' },
      ca: { from: 'client', to: 'api' },
      cr: { from: 'client', to: 'rl' },
      ra: { from: 'rl', to: 'api' },
      rf: { from: 'rl', to: 'fifo' },
      fa: { from: 'fifo', to: 'api' },
      rb: { from: 'rl', to: 'bucket' },
      rk: { from: 'rl', to: 'counter' },
      rg: { from: 'rl', to: 'log' },
      rr: { from: 'rl', to: 'redis' },
      fb: { from: 'refill', to: 'bucket', style: 'flow' },
      rc: { from: 'rcache', to: 'rl' },
      wc: { from: 'worker', to: 'rcache' },
      rw: { from: 'rules', to: 'worker' },
      rq: { from: 'rl', to: 'dq', style: 'dashed' },
      c2: { from: 'client', to: 'rl2' },
      r2a: { from: 'rl2', to: 'api' },
      r2r: { from: 'rl2', to: 'redis' }
    },
    steps: [
      {
        short: 'Vì sao', title: 'Rate limiter: chặn bớt request thừa', chapter: ['Bắt đầu', 'sand'],
        body: '<p><span class="term">Rate limiter</span> (bộ giới hạn tốc độ) đếm số request một client gửi trong một khoảng thời gian; vượt ngưỡng thì chặn phần thừa. Ví dụ: tối đa 5 lần đăng nhập sai mỗi phút, 3 mã OTP mỗi giờ cho một số điện thoại.</p><p>Lợi ích: chống <span class="term">DoS</span> (làm cạn tài nguyên bằng request dồn dập, cố ý hay vô tình); giảm chi phí, nhất là khi gọi API bên thứ ba tính tiền theo lượt; tránh quá tải vì bot.</p>',
        show: ['bot', 'client', 'api'], focus: ['api'],
        notes: { api: ['quá tải', 'bad'] },
        flows: [[{ on: 'b' }, { on: 'ca' }], [{ on: 'b' }, { on: 'b', ms: 700 }], [{ on: 'b' }, { on: 'b', ms: 900 }], { on: 'ca', kind: 'slow', back: true, ms: 2200 }],
        chips: { algo: ['—'], mem: ['—'], acc: ['—'] }
      },
      {
        short: 'Yêu cầu', title: 'Chốt phạm vi và yêu cầu', chapter: ['Bước 1', 'violet'],
        body: '<p>Hỏi để chốt: limiter phía server cho API; luật linh hoạt (theo IP, user ID hay thuộc tính khác); lượng request rất lớn; chạy phân tán; tách service riêng hay nằm trong code thì tuỳ bạn; người bị chặn phải được báo.</p><p>Yêu cầu: chặn <b>chính xác</b>; <b>độ trễ thấp</b>; <b>ít bộ nhớ</b>; dùng chung cho nhiều server; báo lỗi rõ ràng; <b>chịu lỗi</b>: limiter hỏng (ví dụ cache sập) thì hệ thống vẫn chạy.</p>',
        hide: ['bot'], focus: ['client'],
        notes: { api: null, client: ['bị chặn phải biết', 'info'] },
        flows: [{ on: 'ca' }, { on: 'ca', kind: 'res', back: true }]
      },
      {
        short: 'Đặt ở đâu', title: 'Đặt rate limiter ở đâu', chapter: ['Bước 2', 'violet'],
        body: '<p>Đặt ở client thì không tin được: request dễ bị giả mạo và ta không kiểm soát code client. Nên đặt phía server, thường là một lớp <span class="term">middleware</span> (lớp trung gian) trước API.</p><p>Luật 2 request/giây, client gửi 3 trong một giây: 2 cái đầu đi tiếp, cái thứ ba nhận <code>429 Too Many Requests</code>. Với microservice, lớp này thường nằm trong <span class="term">API gateway</span>, nơi đã lo xác thực, SSL, whitelist IP.</p>',
        callout: { kind: 'tip', title: 'Tự viết hay dùng gateway', text: 'Tự viết khi cần thuật toán riêng. Đã có gateway thì gắn vào đó. Thiếu người thì dùng gateway thương mại.' },
        show: ['rl'], focus: ['rl'], linkStyle: { ca: 'hidden' },
        notes: { client: null, rl: ['2 req/s', 'info'] },
        flows: [{ on: 'cr' }, { on: 'ra' }, { on: 'cr' }, { on: 'ra' }, { on: 'cr' }, { on: 'cr', kind: 'fail', back: true }]
      },
      {
        short: 'Token', title: 'Token bucket', chapter: ['Thuật toán', 'blue'],
        body: '<p>Một xô chứa tối đa N <span class="term">token</span>; bộ nạp thêm token với tốc độ cố định, xô đầy thì token thừa bị bỏ. Mỗi request lấy một token; xô rỗng thì request bị chặn. Amazon và Stripe dùng cách này.</p><p>Hai tham số: <b>kích thước xô</b> và <b>tốc độ nạp</b>. Mỗi luật một xô: mỗi user cho mỗi endpoint, mỗi IP, hoặc một xô chung toàn hệ thống.</p>',
        callout: { kind: 'insight', title: 'Ưu, nhược', text: 'Dễ cài, ít bộ nhớ, cho burst ngắn khi xô còn token. Khó chỉnh hai tham số cho đúng.' },
        show: ['bucket', 'refill'], focus: ['bucket'],
        notes: { rl: null, bucket: ['xô 4 · nạp 2/s', 'warn'] },
        flows: [{ on: 'fb', kind: 'push' }, { on: 'cr' }, { on: 'rb', kind: 'ping' }, { on: 'ra' }, { on: 'cr' }, { on: 'rb', kind: 'ping' }, { on: 'cr', kind: 'fail', back: true }],
        chips: { algo: ['token bucket'], mem: ['thấp', 'good'], acc: ['tốt', 'good'] }
      },
      {
        short: 'Leaking', title: 'Leaking bucket', chapter: ['Thuật toán', 'blue'],
        body: '<p>Request vào một hàng đợi <span class="term">FIFO</span> (vào trước ra trước) có kích thước cố định; hàng đầy thì request mới bị chặn. Phía sau, request được lấy ra với tốc độ đều, ví dụ 2 request/giây. Shopify dùng cách này.</p><p>Hợp khi phía sau cần luồng vào ổn định. Nhược: một đợt burst lấp hàng bằng request cũ, request mới bị chặn; hai tham số (kích thước hàng, tốc độ ra) cũng khó chỉnh.</p>',
        hide: ['bucket', 'refill'], show: ['fifo'], focus: ['fifo'],
        linkStyle: { ra: 'hidden' },
        notes: { fifo: ['đầy 3/3 · ra 2/s', 'warn'] },
        flows: [{ on: 'cr' }, { on: 'rf', kind: 'msg' }, { on: 'cr' }, { on: 'rf', kind: 'msg' }, { on: 'cr' }, { on: 'cr', kind: 'fail', back: true }, { on: 'fa', kind: 'slow', ms: 1600 }],
        chips: { algo: ['leaking bucket'] }
      },
      {
        short: 'Fixed', title: 'Fixed window counter', chapter: ['Thuật toán', 'blue'],
        body: '<p>Chia trục thời gian thành các cửa sổ cố định, ví dụ mỗi phút một cửa sổ với một bộ đếm. Mỗi request cộng 1; chạm ngưỡng thì chặn tới cửa sổ sau. Dễ hiểu, ít bộ nhớ, hợp với quota reset theo mốc giờ.</p><p>Lỗ hổng ở <b>biên cửa sổ</b>: luật 100 request/phút, client bắn 100 request lúc 0:59 và 100 lúc 1:00. Cả hai cửa sổ đều hợp lệ, nhưng 200 request lọt qua trong 2 giây.</p>',
        hide: ['fifo'], show: ['counter'], focus: ['counter'],
        linkStyle: { ra: null },
        notes: { fifo: null, counter: ['0:59 → 100 · 1:00 → 100', 'warn'] },
        flows: [{ on: 'cr' }, { on: 'rk', kind: 'ping' }, { on: 'ra' }, { on: 'cr' }, { on: 'rk', kind: 'ping' }, { on: 'ra' }],
        chips: { algo: ['fixed window'], acc: ['lọt ở biên', 'warn'] }
      },
      {
        short: 'Sliding log', title: 'Sliding window log', chapter: ['Thuật toán', 'blue'],
        body: '<p>Lưu <b>timestamp</b> của từng request, thường trong Redis sorted set. Request mới tới: xoá timestamp cũ hơn đầu cửa sổ trượt (60 giây tính ngược từ lúc này), thêm timestamp mới, rồi đếm. Không vượt ngưỡng thì cho qua.</p><p>Chính xác tuyệt đối: không cửa sổ 60 giây nào vượt luật. Đổi lại tốn bộ nhớ, vì cả timestamp của request bị chặn vẫn nằm trong log.</p>',
        hide: ['counter'], show: ['log'], focus: ['log'],
        notes: { counter: null, log: ['xoá cũ · thêm mới · đếm', 'info'] },
        flows: [{ on: 'cr' }, { on: 'rg', kind: 'ping' }, { on: 'rg', kind: 'res', back: true }, { on: 'ra' }, { on: 'cr' }, { on: 'rg', kind: 'ping' }, { on: 'cr', kind: 'fail', back: true }],
        chips: { algo: ['sliding log'], mem: ['cao', 'bad'], acc: ['tuyệt đối', 'good'] }
      },
      {
        short: 'Sliding counter', title: 'Sliding window counter', chapter: ['Thuật toán', 'blue'],
        body: '<p>Lai hai cách trên: chỉ giữ bộ đếm của phút trước và phút này, rồi ước lượng số request trong cửa sổ trượt bằng <code>đếm_nay + đếm_trước × phần_chồng_lấn</code>.</p><p>Luật 10/phút, phút trước 8 request, phút này 3, request mới tới ở mốc 25% của phút: 3 + 8 × 0.75 = 9 &lt; 10, cho qua. Request kế tiếp sẽ bị chặn.</p>',
        callout: { kind: 'insight', title: 'Xấp xỉ nhưng đủ tốt', text: 'Ít bộ nhớ, làm mượt burst. Nó coi request phút trước rải đều; Cloudflare đo chỉ 0.003% quyết định sai trên 400 triệu request.' },
        hide: ['log'], show: ['counter'], focus: ['counter'],
        notes: { log: null, counter: ['trước 8 · nay 3', 'info'] },
        flows: [{ on: 'cr' }, { on: 'rk', kind: 'ping' }, { on: 'ra' }, { on: 'cr' }, { on: 'rk', kind: 'ping' }, { on: 'cr', kind: 'fail', back: true }],
        chips: { algo: ['sliding counter'], mem: ['thấp', 'good'], acc: ['~99.997%', 'good'] }
      },
      {
        short: 'Redis', title: 'Bộ đếm nằm trong Redis', chapter: ['Bước 2', 'violet'],
        body: '<p>Thuật toán nào cũng quy về một bộ đếm theo user, IP hoặc luật. Để trong database thì chậm vì đụng đĩa. Chọn cache trong RAM như <span class="term">Redis</span>: nhanh và hỗ trợ hết hạn theo thời gian.</p><p>Hai lệnh đủ dùng: <code>INCR</code> tăng bộ đếm thêm 1, <code>EXPIRE</code> đặt hạn để bộ đếm tự xoá. Middleware đọc bộ đếm: vượt ngưỡng thì trả 429; chưa vượt thì chuyển tới API và tăng bộ đếm.</p>',
        hide: ['counter'], show: ['redis'], focus: ['redis'],
        notes: { counter: null, redis: ['INCR · EXPIRE', 'info'] },
        flows: [{ on: 'cr' }, { on: 'rr', kind: 'ping' }, { on: 'rr', kind: 'res', back: true }, { on: 'ra' }, { on: 'ra', kind: 'res', back: true }, { on: 'cr', kind: 'res', back: true }]
      },
      {
        short: 'Luật, 429', title: 'Luật, header và request bị chặn', chapter: ['Bước 3', 'violet'],
        body: '<p>Luật viết trong file cấu hình trên đĩa, ví dụ <code>login: 5 lần/phút</code>. Worker định kỳ kéo luật về cache để middleware đọc nhanh.</p><p>Bị chặn thì trả <code>429</code> kèm header: <code>X-Ratelimit-Limit</code> (mỗi cửa sổ được bao nhiêu), <code>X-Ratelimit-Remaining</code> (còn bao nhiêu), <code>X-Ratelimit-Retry-After</code> (chờ bao lâu). Request bị chặn có thể bỏ đi, hoặc đẩy vào queue để xử lý sau, ví dụ đơn hàng.</p>',
        show: ['rcache', 'worker', 'rules', 'dq'], focus: ['rules', 'dq'],
        notes: { redis: null, rules: ['login: 5/phút', 'info'], dq: ['xử lý sau', 'info'] },
        flows: [{ on: 'rw', kind: 'msg' }, { on: 'wc', kind: 'msg' }, { on: 'cr' }, { on: 'rc', kind: 'ping' }, { on: 'rr', kind: 'ping' }, [{ on: 'cr', kind: 'fail', back: true }, { on: 'rq', kind: 'msg' }]]
      },
      {
        short: 'Phân tán', title: 'Nhiều limiter: race condition và đồng bộ', chapter: ['Bước 3', 'violet'],
        body: '<p><span class="term">Race condition</span> (tranh chấp): bộ đếm là 3, hai request cùng đọc 3 rồi cùng ghi 4, trong khi đúng phải là 5. Lock thì chậm; cách thường dùng là Lua script chạy nguyên khối trong Redis, hoặc sorted set.</p><p><b>Đồng bộ</b>: client lúc vào limiter 1, lúc vào limiter 2. Mỗi limiter tự đếm thì không ai thấy đủ. Sticky session khó scale; tốt hơn là mọi limiter dùng chung một Redis.</p>',
        hide: ['rcache', 'worker', 'rules', 'dq'], show: ['rl2'], focus: ['redis', 'rl', 'rl2'],
        notes: { rules: null, dq: null, redis: ['Lua: đọc + tăng 1 lần', 'ok'] },
        flows: [[{ on: 'cr' }, { on: 'c2' }], [{ on: 'rr', kind: 'ping' }, { on: 'r2r', kind: 'ping' }], [{ on: 'rr', kind: 'res', back: true }, { on: 'r2r', kind: 'res', back: true }], [{ on: 'ra' }, { on: 'r2a' }]]
      },
      {
        short: 'Tối ưu', title: 'Hiệu năng và giám sát', chapter: ['Bước 3', 'violet'],
        body: '<p>Đặt limiter ở nhiều data center hoặc ở <span class="term">edge</span> (máy chủ biên gần người dùng) để giảm độ trễ. Bộ đếm giữa các nơi đồng bộ theo <span class="term">eventual consistency</span> (sau một lúc sẽ khớp, chấp nhận lệch ngắn).</p><p>Sau khi chạy, đo xem thuật toán và luật có hiệu quả không. Luật quá chặt chặn nhầm request hợp lệ thì nới ra. Flash sale bị chặn oan nhiều thì đổi sang thuật toán chịu burst như token bucket.</p>',
        focus: ['api'],
        notes: { redis: ['đồng bộ dần giữa DC', 'info'], rl2: ['đo: chặn nhầm?', 'warn'] },
        flows: [[{ on: 'cr' }, { on: 'c2' }], [{ on: 'rr', kind: 'ping' }, { on: 'r2r', kind: 'ping' }], [{ on: 'ra' }, { on: 'c2', kind: 'fail', back: true }]]
      },
      {
        short: 'Tổng kết', title: 'Rate limiter trong một trang', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>Đặt ở server hoặc API gateway; không tin client.</li><li>Token bucket chịu burst; leaking bucket ra đều; fixed window lọt ở biên; sliding log chính xác nhưng tốn RAM; sliding counter xấp xỉ, rẻ.</li><li>Bộ đếm trong Redis (INCR, EXPIRE, Lua chống race); chặn thì trả 429 kèm X-Ratelimit-*.</li><li>Còn giờ: hard limit (không vượt) và soft limit (vượt ngắn); chặn ở tầng IP (L3, iptables) thay vì HTTP (L7).</li><li>Client tốt: cache, biết giới hạn, bắt lỗi, retry có backoff.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Consistent hashing: chia dữ liệu cho nhiều server mà thêm bớt máy không phải dời hết.' },
        focus: [], notes: { redis: null, rl2: null },
        flows: [{ on: 'cr' }, { on: 'rr', kind: 'ping' }, { on: 'ra' }, { on: 'ra', kind: 'res', back: true }, { on: 'cr', kind: 'res', back: true }, { on: 'c2' }, { on: 'r2r', kind: 'ping' }, { on: 'c2', kind: 'fail', back: true }]
      }
    ]
  }
})
