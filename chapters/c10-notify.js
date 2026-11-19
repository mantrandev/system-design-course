CH({
  id: 'c10', mod: 3, num: '10', title: 'Thiết kế hệ thống thông báo',
  subtitle: 'Push, SMS, email cho hàng chục triệu lượt mỗi ngày: chậm một chút được, mất thì không.',
  minutes: 16, level: 'Trung bình',
  legend: [['req', 'request'], ['res', 'response'], ['msg', 'sự kiện thông báo'], ['push', 'gửi tới máy'], ['write', 'ghi dữ liệu'], ['ping', 'tra cứu'], ['fail', 'lỗi / bỏ']],
  goals: [
    ['Ba kênh và nhà cung cấp bên thứ ba', 2],
    ['Lấy device token, email, số điện thoại', 3],
    ['Vì sao một server là chưa đủ', 4],
    ['Mỗi kênh một queue, worker gửi đi', 6],
    ['Không mất thông báo: log và retry', 7],
    ['Dedupe theo event ID', 8],
    ['Template, opt-in, rate limit, giám sát', 10]
  ],
  scene: {
    chips: [
      { id: 'ch', label: 'Kênh' },
      { id: 'vol', label: 'Thông báo / ngày' },
      { id: 'spof', label: 'Điểm hỏng duy nhất' },
      { id: 'loss', label: 'Mất thông báo' }
    ],
    nodes: {
      svc: { kind: 'box', at: [-11, 11], size: [2.6, 2.6, 2], tone: 'slab', title: 'Svc', sub: '1…N', label: 'service gọi' },
      notif: { kind: 'box', at: [-6, 6], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'Notif', lines: 2 },
      cache: { kind: 'box', at: [-15, 0], size: [2.4, 2.4, 1.8], tone: 'yellow', title: 'Cache' },
      db: { kind: 'cyl', at: [0.5, 12.5], r: 1.3, h: 2.2, tone: 'purple', title: 'DB', noteAt: 'left' },
      q1: { kind: 'box', at: [-8.5, -5.5], size: [3, 2, 1.3], tone: 'orange', title: 'Q push' },
      q2: { kind: 'box', at: [-1.5, 1.5], size: [3, 2, 1.3], tone: 'orange', title: 'Q sms' },
      q3: { kind: 'box', at: [5.5, 8.5], size: [3, 2, 1.3], tone: 'orange', title: 'Q mail' },
      w1: { kind: 'box', at: [-4, -10], size: [2.2, 2.2, 2], tone: 'blue', title: 'Worker', lines: 1 },
      w2: { kind: 'box', at: [3, -3], size: [2.2, 2.2, 2], tone: 'blue', title: 'Worker', lines: 1 },
      w3: { kind: 'box', at: [10, 4], size: [2.2, 2.2, 2], tone: 'blue', title: 'Worker', lines: 1 },
      p1: { kind: 'box', at: [0.5, -14.5], size: [2.4, 2.4, 1.8], tone: 'rose', title: 'APNs', sub: 'FCM' },
      p2: { kind: 'box', at: [7.5, -7.5], size: [2.4, 2.4, 1.8], tone: 'rose', title: 'Twilio', sub: 'SMS' },
      p3: { kind: 'box', at: [14.5, -0.5], size: [2.4, 2.4, 1.8], tone: 'rose', title: 'Email', sub: 'SendGrid', noteAt: 'bottom' },
      dev: { kind: 'device', at: [12.5, -12.5], size: [4.4, 3.6, 0.9], label: 'người dùng' },
      logdb: { kind: 'cyl', at: [-10.5, -16.5], r: 1.2, h: 2, tone: 'purple', title: 'Log', noteAt: 'left' },
      ana: { kind: 'box', at: [4, -23], size: [2.4, 2.4, 1.8], tone: 'blue', title: 'Stats', sub: 'analytics' }
    },
    links: {
      pd1: { from: 'p1', to: 'dev' },
      pd2: { from: 'p2', to: 'dev' },
      pd3: { from: 'p3', to: 'dev' },
      reg: { from: 'dev', to: 'db', via: [[28, 3], [9.5, 21.5]], style: 'dashed', label: 'token, email, SĐT', labelAt: 0.5 },
      sn: { from: 'svc', to: 'notif' },
      np1: { from: 'notif', to: 'p1' },
      np2: { from: 'notif', to: 'p2' },
      np3: { from: 'notif', to: 'p3' },
      nc: { from: 'notif', to: 'cache' },
      nd: { from: 'notif', to: 'db' },
      nq1: { from: 'notif', to: 'q1' },
      nq2: { from: 'notif', to: 'q2' },
      nq3: { from: 'notif', to: 'q3' },
      qw1: { from: 'q1', to: 'w1' },
      qw2: { from: 'q2', to: 'w2' },
      qw3: { from: 'q3', to: 'w3' },
      wp1: { from: 'w1', to: 'p1' },
      wp2: { from: 'w2', to: 'p2' },
      wp3: { from: 'w3', to: 'p3' },
      wl: { from: 'w1', to: 'logdb' },
      retry: { from: 'w3', to: 'q3', via: [[14, 8], [9.5, 12.5]], style: 'dashed', label: 'retry' },
      trk: { from: 'dev', to: 'ana', style: 'dashed', label: 'mở, click' }
    },
    steps: [
      {
        short: 'Yêu cầu', title: 'Bài toán: báo tin cho người dùng', chapter: ['Yêu cầu', 'red'],
        body: '<p>Hệ thống gửi ba loại thông báo: <b>push</b> trên điện thoại, <b>SMS</b> và <b>email</b>, tới iOS, Android và máy tính. Thông báo có thể do app kích hoạt hoặc do server hẹn giờ gửi.</p><p>Quy mô: 10 triệu push, 1 triệu SMS, 5 triệu email mỗi ngày. Đây là <span class="term">soft real-time</span> (càng sớm càng tốt, tải cao thì trễ chút được). Người dùng phải tắt nhận được.</p>',
        callout: { kind: 'insight', title: 'Ý chính', text: 'Trễ vài giây chấp nhận được. Mất thông báo thì không.' },
        show: ['dev', 'p1'], focus: ['dev'],
        notes: { dev: ['iOS · Android · web', 'info'] },
        flows: [{ on: 'pd1', kind: 'push' }],
        chips: { ch: ['—'], vol: ['—'], spof: ['—'], loss: ['—'] }
      },
      {
        short: 'Ba kênh', title: 'Mỗi kênh đi qua một nhà cung cấp', chapter: ['Thiết kế', 'blue'],
        body: '<p>Push iOS: server của ta (gọi là <span class="term">provider</span>) gửi <span class="term">device token</span> (mã định danh máy) kèm <span class="term">payload</span> JSON tới <b>APNs</b> của Apple. Android làm tương tự qua <b>FCM</b>.</p><p>SMS thường thuê Twilio hay Nexmo. Email thường thuê SendGrid hay Mailchimp: tỉ lệ vào inbox cao hơn và có sẵn thống kê.</p>',
        callout: { kind: 'tip', title: 'Dễ thay nhà cung cấp', text: 'FCM không chạy ở Trung Quốc, ở đó phải dùng JPush hay PushY. Thiết kế sao cho cắm, rút một provider không phải sửa phần còn lại.' },
        show: ['p2', 'p3'], focus: ['p1', 'p2', 'p3'], notes: { dev: null },
        flows: [[{ on: 'pd1', kind: 'push' }, { on: 'pd2', kind: 'push' }, { on: 'pd3', kind: 'push' }]],
        chips: { ch: ['3'], vol: ['16M'] }
      },
      {
        short: 'Liên lạc', title: 'Thu thập token, email, số điện thoại', chapter: ['Thiết kế', 'blue'],
        body: '<p>Muốn gửi thì phải biết gửi đi đâu. Khi người dùng cài app hoặc đăng ký, API server lưu thông tin liên lạc vào database.</p><p>Bảng <code>user</code> giữ email và số điện thoại. Bảng <code>device</code> giữ device token, nối với <code>user_id</code>. Một người có nhiều máy, nên một push có thể tới mọi máy của họ.</p>',
        show: ['db'], focus: ['db'],
        notes: { db: ['user 1 → n device', 'info'] },
        flows: [{ on: 'reg', kind: 'write' }]
      },
      {
        short: 'Bản đầu', title: 'Bản đầu tiên: một notification server', chapter: ['Thiết kế', 'blue'],
        body: '<p>Các service khác (billing nhắc hạn thanh toán, shop báo giao hàng, cron job) gọi API của <b>một</b> notification server. Server dựng payload rồi gọi thẳng provider.</p><p>Ba vấn đề: một máy là <b>điểm hỏng duy nhất</b>; DB, cache và xử lý dính chung nên không scale riêng được; dựng HTML và chờ provider trả lời rất tốn thời gian, giờ cao điểm là nghẽn.</p>',
        show: ['svc', 'notif'], hide: ['db'], focus: ['notif'],
        notes: { notif: ['1 máy làm tất cả', 'bad'], db: null },
        linkStyle: { reg: 'hidden' },
        flows: [{ on: 'sn' }, [{ on: 'np1', kind: 'slow' }, { on: 'np2', kind: 'slow' }, { on: 'np3', kind: 'slow' }], [{ on: 'pd1', kind: 'push' }, { on: 'pd2', kind: 'push' }, { on: 'pd3', kind: 'push' }]],
        chips: { spof: ['notif server', 'bad'], loss: ['dễ mất', 'bad'] }
      },
      {
        short: 'Tách ra', title: 'Tách cache và DB, nhân bản server', chapter: ['Thiết kế', 'blue'],
        body: '<p>Đưa DB và cache ra máy riêng. Chạy nhiều notification server sau load balancer, bật <span class="term">autoscaling</span> (tự thêm, bớt máy theo tải).</p><p>Notification server lo bốn việc: mở API chỉ cho service nội bộ hoặc client đã xác thực (chống spam), kiểm tra email và số điện thoại hợp lệ, đọc dữ liệu cần thiết từ cache hoặc DB, rồi chuyển việc gửi đi chỗ khác.</p>',
        callout: { kind: 'tip', title: 'Cache gì', text: 'Thông tin user, device token và template thông báo: đọc rất nhiều, ít đổi.' },
        show: ['cache', 'db'], focus: ['cache', 'db', 'notif'],
        notes: { notif: ['N máy · autoscale', 'ok'] },
        flows: [{ on: 'sn' }, { on: 'nc', kind: 'ping' }, { on: 'nc', kind: 'res', back: true }, { on: 'nd', kind: 'ping' }, { on: 'nd', kind: 'res', back: true }],
        chips: { spof: ['không còn', 'good'] }
      },
      {
        short: 'Queue', title: 'Mỗi kênh một queue, worker gửi đi', chapter: ['Thiết kế', 'blue'],
        body: '<p>Notification server bỏ sự kiện vào <span class="term">message queue</span> theo kênh rồi trả lời ngay. <b>Worker</b> kéo sự kiện ra và gọi provider. Queue làm bộ đệm khi có đợt gửi lớn.</p><p>Tách queue theo kênh để lỗi không lan: Twilio sập thì queue SMS dồn lại, còn push và email vẫn chạy bình thường.</p>',
        callout: { kind: 'insight', title: 'Đường đi đầy đủ', text: 'Service gọi API → server đọc cache, DB → đẩy vào queue đúng kênh → worker kéo ra → provider → máy người dùng.' },
        show: ['q1', 'q2', 'q3', 'w1', 'w2', 'w3'], focus: ['q1', 'q2', 'q3'],
        notes: { notif: null, wp2: ['sập', 'bad'] },
        linkStyle: { np1: 'hidden', np2: 'hidden', np3: 'hidden', retry: 'hidden', wl: 'hidden' },
        flows: [{ on: 'sn' }, [{ on: 'nq1', kind: 'msg' }, { on: 'nq2', kind: 'msg' }, { on: 'nq3', kind: 'msg' }], [{ on: 'qw1', kind: 'msg' }, { on: 'qw2', kind: 'msg' }, { on: 'qw3', kind: 'msg' }], [{ on: 'wp1' }, { on: 'wp2', kind: 'fail' }, { on: 'wp3' }], [{ on: 'pd1', kind: 'push' }, { on: 'pd3', kind: 'push' }]],
        chips: { loss: ['còn rủi ro', 'warn'] }
      },
      {
        short: 'Không mất', title: 'Ghi log và gửi lại khi lỗi', chapter: ['Đào sâu', 'violet'],
        body: '<p>Thông báo có thể đến trễ hoặc sai thứ tự, nhưng <b>không được mất</b>. Worker ghi mỗi thông báo vào <b>notification log</b> trước khi gửi, để còn dấu vết khi máy chết giữa chừng.</p><p>Provider trả lỗi thì worker đẩy sự kiện lại vào queue và thử lại một số lần định trước. Vẫn lỗi thì bắn cảnh báo cho kỹ sư.</p>',
        show: ['logdb'], focus: ['logdb', 'q3'],
        notes: { wp2: null, p3: ['lỗi tạm', 'warn'] },
        linkStyle: { retry: null, wl: null },
        flows: [[{ on: 'qw1', kind: 'msg' }, { on: 'qw3', kind: 'msg' }], [{ on: 'wl', kind: 'write' }, { on: 'wp3', kind: 'fail' }], [{ on: 'wp1' }, { on: 'retry', kind: 'msg' }], [{ on: 'pd1', kind: 'push' }, { on: 'qw3', kind: 'msg' }], { on: 'wp3' }, { on: 'pd3', kind: 'push' }],
        chips: { loss: ['không', 'good'] }
      },
      {
        short: 'Dedupe', title: 'Đúng một lần? Không hứa được', chapter: ['Đào sâu', 'violet'],
        body: '<p>Trong hệ phân tán, worker có thể gửi xong nhưng chết trước khi kịp xác nhận, sự kiện được gửi lại, người dùng nhận hai lần. Không có cách nào bảo đảm <span class="term">exactly once</span> (đúng một lần).</p><p>Ta giảm trùng bằng <span class="term">dedupe</span>: mỗi sự kiện có <code>event_id</code>. Worker kiểm tra ID đã thấy chưa; thấy rồi thì bỏ, chưa thì gửi.</p>',
        focus: ['w1', 'logdb'],
        notes: { p3: null, w1: ['event_id đã thấy → bỏ', 'warn'] },
        flows: [{ on: 'qw1', kind: 'msg' }, { on: 'wl', kind: 'ping' }, { on: 'wl', kind: 'res', back: true }, { on: 'wp1' }, { on: 'pd1', kind: 'push' }, { wait: 300 }, { on: 'qw1', kind: 'msg' }, { on: 'wl', kind: 'ping' }, { on: 'wl', kind: 'fail', back: true }]
      },
      {
        short: 'Kiểm soát', title: 'Template, opt-in, rate limit, bảo mật', chapter: ['Đào sâu', 'violet'],
        body: '<p><span class="term">Template</span> là khung có sẵn, chỉ điền tham số như tên món, ngày hết hạn: định dạng đồng nhất, ít lỗi, đỡ tốn công. Bảng setting giữ <code>user_id, channel, opt_in</code>; server kiểm tra opt-in trước khi gửi.</p><p><span class="term">Rate limit</span> giới hạn số thông báo mỗi người nhận, kẻo họ tắt hết. API push chỉ nhận client có <code>appKey</code> và <code>appSecret</code> hợp lệ.</p>',
        focus: ['notif', 'cache'],
        notes: { w1: null, notif: ['auth · rate limit', 'ok'], cache: ['template · opt-in', 'info'] },
        flows: [{ on: 'sn' }, { on: 'nc', kind: 'ping' }, { on: 'nc', kind: 'res', back: true }, { on: 'nq2', kind: 'msg' }, { on: 'sn' }, { on: 'sn', kind: 'fail', back: true }]
      },
      {
        short: 'Giám sát', title: 'Theo dõi queue và đo hiệu quả', chapter: ['Đào sâu', 'violet'],
        body: '<p>Chỉ số quan trọng nhất là <b>số sự kiện đang chờ</b> trong queue. Con số cứ tăng nghĩa là worker xử lý không kịp: thêm worker trước khi thông báo bị trễ.</p><p>Hệ thống cũng gửi sự kiện cho dịch vụ <span class="term">analytics</span>: đã gửi, đã nhận, đã mở, đã bấm, lỗi. Từ đó tính tỉ lệ mở, tỉ lệ click để hiểu người dùng.</p>',
        show: ['ana'], focus: ['q1', 'ana'],
        notes: { notif: null, cache: null, q1: ['chờ 120K ↑', 'warn'] },
        flows: [[{ on: 'nq1', kind: 'msg' }, { on: 'qw1', kind: 'msg' }], { on: 'wp1' }, { on: 'pd1', kind: 'push' }, { on: 'trk', kind: 'msg' }]
      },
      {
        short: 'Tổng kết', title: 'Hệ thống thông báo hoàn chỉnh', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>Ba kênh, mỗi kênh qua một provider dễ thay thế.</li><li>Notification server stateless, nhiều máy, có auth và rate limit.</li><li>Mỗi kênh một queue để lỗi không lan.</li><li>Log trước khi gửi, retry khi lỗi: không mất.</li><li>Dedupe theo event ID vì không có exactly once.</li><li>Tôn trọng opt-in, dùng template.</li><li>Theo dõi độ dài queue và tỉ lệ mở, click.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'News feed: đăng một bài, hàng nghìn bạn bè cùng thấy.' },
        focus: [], notes: { q1: null },
        flows: [{ on: 'sn' }, { on: 'nc', kind: 'ping' }, [{ on: 'nq1', kind: 'msg' }, { on: 'nq2', kind: 'msg' }, { on: 'nq3', kind: 'msg' }], [{ on: 'qw1', kind: 'msg' }, { on: 'qw2', kind: 'msg' }, { on: 'qw3', kind: 'msg' }], [{ on: 'wp1' }, { on: 'wp2' }, { on: 'wp3' }], [{ on: 'pd1', kind: 'push' }, { on: 'pd2', kind: 'push' }, { on: 'pd3', kind: 'push' }]]
      }
    ]
  }
})
