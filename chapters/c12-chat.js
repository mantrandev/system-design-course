CH({
  id: 'c12', mod: 4, num: '12', title: 'Thiết kế hệ thống chat',
  subtitle: 'Tin nhắn phải tới người nhận trong chớp mắt, trên mọi thiết bị, và còn đó mãi mãi.',
  minutes: 20, level: 'Nâng cao',
  legend: [['req', 'request'], ['res', 'response'], ['msg', 'tin nhắn'], ['write', 'ghi'], ['ping', 'hỏi'], ['empty', 'rỗng'], ['held', 'giữ'], ['push', 'push'], ['kill', 'rớt']],
  goals: [
    ['Polling, long polling và WebSocket', 4],
    ['Stateless, stateful và dịch vụ ngoài', 5],
    ['Vì sao lịch sử chat nằm ở key-value store', 6],
    ['Message ID: duy nhất và theo thứ tự', 7],
    ['Service discovery chọn chat server', 8],
    ['Luồng 1-1, nhiều thiết bị, nhóm nhỏ', 11],
    ['Trạng thái online bằng heartbeat và pub/sub', 12]
  ],
  scene: {
    chips: [
      { id: 'dau', label: 'DAU' },
      { id: 'conn', label: 'Kết nối đồng thời' },
      { id: 'lat', label: 'Tin tới người nhận' },
      { id: 'spof', label: 'Điểm hỏng duy nhất' }
    ],
    nodes: {
      a: { kind: 'device', at: [-12.5, 12.5], size: [4.4, 3.6, 0.9], label: 'A' },
      a2: { kind: 'device', at: [-2, 23], size: [4, 3.2, 0.8], screen: 'blue', label: 'laptop A' },
      lb: { kind: 'box', at: [-20.5, 4.5], size: [2.4, 2.4, 1.6], tone: 'green', title: 'LB' },
      api: { kind: 'box', at: [-15.5, 0.5], size: [2.6, 2.6, 2.2], tone: 'blue', title: 'API', lines: 2 },
      rdb: { kind: 'cyl', at: [-22, -7], r: 1.3, h: 2.2, tone: 'purple', title: 'SQL', noteAt: 'right' },
      disc: { kind: 'box', at: [-10.5, -5.5], size: [2.6, 2.6, 1.8], tone: 'yellow', title: 'ZK', sub: 'discovery' },
      chat1: { kind: 'box', at: [-7.5, 7.5], size: [2.8, 2.8, 2.6], tone: 'blue', title: 'Chat 1', lines: 2 },
      idgen: { kind: 'box', at: [-0.5, 14.5], size: [2.4, 2.4, 1.6], tone: 'yellow', title: 'ID gen', noteAt: 'bottom' },
      syncq: { kind: 'box', at: [-2.5, 2.5], size: [3, 2, 1.4], tone: 'orange', title: 'Sync Q' },
      kv: { kind: 'cyl', at: [4.5, 9.5], r: 1.4, h: 2.4, tone: 'purple', title: 'KV', noteAt: 'bottom' },
      chat2: { kind: 'box', at: [2.5, -2.5], size: [2.8, 2.8, 2.6], tone: 'blue', title: 'Chat 2', lines: 2 },
      pn: { kind: 'box', at: [9.5, 4.5], size: [2.4, 2.4, 1.6], tone: 'rose', title: 'PN', sub: 'push' },
      b: { kind: 'device', at: [12, -3], size: [4.4, 3.6, 0.9], label: 'B' },
      c: { kind: 'device', at: [3, -12], size: [4.4, 3.6, 0.9], label: 'C' },
      pres: { kind: 'box', at: [12.5, -12.5], size: [2.6, 2.6, 2], tone: 'blue', title: 'Pres', sub: 'presence', noteAt: 'bottom' }
    },
    links: {
      send: { from: 'a', to: 'chat1', label: 'HTTP' },
      ws: { from: 'a', to: 'chat1', both: true },
      cb: { from: 'chat1', to: 'b', style: 'dashed' },
      cbw: { from: 'chat1', to: 'b', both: true, label: 'WebSocket', labelAt: 0.6 },
      al: { from: 'a', to: 'lb' },
      la: { from: 'lb', to: 'api' },
      ad: { from: 'api', to: 'disc' },
      ar: { from: 'api', to: 'rdb' },
      ci: { from: 'chat1', to: 'idgen' },
      cq: { from: 'chat1', to: 'syncq' },
      qk: { from: 'syncq', to: 'kv' },
      ck: { from: 'chat1', to: 'kv', style: 'dashed' },
      q2: { from: 'syncq', to: 'chat2' },
      c2b: { from: 'chat2', to: 'b', both: true },
      c2c: { from: 'chat2', to: 'c', both: true },
      qp: { from: 'syncq', to: 'pn' },
      pb: { from: 'pn', to: 'b' },
      a2c: { from: 'a2', to: 'chat1', both: true },
      bp: { from: 'b', to: 'pres', style: 'dashed' },
      pc: { from: 'pres', to: 'c' }
    },
    steps: [
      {
        short: 'Yêu cầu', title: 'Bài toán: chat 1-1 và nhóm nhỏ', chapter: ['Yêu cầu', 'red'],
        body: '<p>App chat chia nhiều kiểu: 1-1 như Messenger, nhóm cho công ty như Slack, nhóm lớn cho game như Discord. Phải chốt sớm, vì mỗi kiểu dẫn tới thiết kế khác.</p><p>Ở đây: chat 1-1 độ trễ thấp, nhóm tối đa 100 người, chỉ văn bản dưới 100000 ký tự, hiện trạng thái online, một tài khoản đăng nhập nhiều máy, có push notification. Web và mobile, 50 triệu DAU, lưu lịch sử mãi mãi.</p>',
        callout: { kind: 'tip', title: 'Ngoài phạm vi', text: 'Mã hoá đầu cuối (end-to-end encryption) chưa cần, chỉ bàn nếu còn thời gian.' },
        show: ['a', 'b'], focus: ['a', 'b'],
        chips: { dau: ['—'], conn: ['—'], lat: ['—'], spof: ['—'] }
      },
      {
        short: 'Gửi', title: 'Client không nói chuyện trực tiếp', chapter: ['Thiết kế', 'blue'],
        body: '<p>Mọi tin đi qua <b>chat service</b>. Nó làm ba việc: nhận tin từ người gửi, tìm người nhận và chuyển tin đi, giữ tin lại khi người nhận đang offline.</p><p>Phía gửi dễ: client mở kết nối HTTP và gửi tin. Header <span class="term">keep-alive</span> giữ kết nối mở, đỡ bắt tay TCP lại mỗi lần. Facebook từng gửi tin bằng HTTP như vậy. Khó là phía nhận: HTTP chỉ cho client hỏi, server không tự gửi được.</p>',
        show: ['chat1'], focus: ['chat1'],
        linkStyle: { ws: 'hidden', cbw: 'hidden' },
        flows: [{ on: 'send', kind: 'msg' }, { on: 'send', kind: 'res', back: true }, { on: 'cb', kind: 'msg' }],
        chips: { dau: ['50M'] }
      },
      {
        short: 'Poll', title: 'Polling và long polling', chapter: ['Thiết kế', 'blue'],
        body: '<p><span class="term">Polling</span>: client hỏi định kỳ "có tin mới không?". Phần lớn câu trả lời là không, tốn tài nguyên server vô ích. <span class="term">Long polling</span>: server giữ request tới khi có tin hoặc hết giờ, rồi client hỏi lại ngay.</p><p>Long polling vẫn dở: người gửi và người nhận có thể nằm ở hai server khác nhau; server không biết client đã rớt mạng; người ít chat vẫn kết nối lại liên tục mỗi lần hết giờ.</p>',
        focus: ['b'],
        notes: { b: ['hỏi mỗi 5 s', 'warn'] },
        flows: [{ on: 'cb', kind: 'ping', back: true }, { on: 'cb', kind: 'empty' }, { on: 'cb', kind: 'ping', back: true }, { on: 'cb', kind: 'empty' }, { on: 'cb', kind: 'ping', back: true }, { on: 'cb', kind: 'held', ms: 1600 }, { on: 'cb', kind: 'msg' }],
        chips: { lat: ['tới 5 s', 'bad'] }
      },
      {
        short: 'WS', title: 'WebSocket: một đường dây hai chiều', chapter: ['Thiết kế', 'blue'],
        body: '<p><span class="term">WebSocket</span> do client mở, bắt đầu như một request HTTP rồi được <b>nâng cấp</b> qua một bước bắt tay. Sau đó kết nối hai chiều và tồn tại lâu, server đẩy tin xuống bất cứ lúc nào. Nó chạy trên cổng 80, 443 nên thường qua được firewall.</p><p>Đã có hai chiều thì dùng luôn cho cả gửi lẫn nhận: thiết kế đơn giản hơn. Cái giá: server phải quản lý rất nhiều kết nối mở.</p>',
        focus: ['a', 'b', 'chat1'], notes: { b: null },
        linkStyle: { send: 'hidden', cb: 'hidden', ws: null, cbw: null },
        flows: [{ on: 'ws', kind: 'msg' }, { on: 'cbw', kind: 'msg' }, { on: 'cbw', kind: 'msg', back: true }, { on: 'ws', kind: 'msg', back: true }],
        chips: { lat: ['< 100 ms', 'good'] }
      },
      {
        short: 'Kiến trúc', title: 'Stateless, stateful và dịch vụ ngoài', chapter: ['Thiết kế', 'blue'],
        body: '<p><b>Stateless</b>: đăng ký, đăng nhập, hồ sơ chạy HTTP thường sau load balancer, gồm cả <b>service discovery</b>. <b>Stateful</b>: chat server, vì mỗi client giữ một kết nối lâu dài với đúng một máy. <b>Bên ngoài</b>: push notification báo tin khi app đang tắt.</p><p>1 triệu kết nối đồng thời, mỗi kết nối ~10 KB RAM, tổng ~10 GB: một máy chứa nổi. Nhưng một máy là điểm hỏng duy nhất, nên dùng nhiều chat server.</p>',
        show: ['lb', 'api', 'disc', 'chat2', 'pn'], focus: ['api', 'chat1', 'chat2', 'pn'],
        linkStyle: { cbw: 'hidden' },
        flows: [{ on: 'al' }, { on: 'la' }, { on: 'la', kind: 'res', back: true }, { on: 'al', kind: 'res', back: true }, [{ on: 'ws', kind: 'msg' }, { on: 'c2b', kind: 'msg', back: true }]],
        chips: { conn: ['1M · 10 GB'], spof: ['không còn', 'good'] }
      },
      {
        short: 'Lưu trữ', title: 'Lịch sử chat nằm ở key-value store', chapter: ['Thiết kế', 'blue'],
        body: '<p>Dữ liệu chung (hồ sơ, setting, danh sách bạn) để ở <b>SQL</b>, có replication và sharding. Lịch sử chat thì khác: cực lớn, chủ yếu đọc tin gần đây nhưng vẫn cần tìm kiếm, nhảy tới tin cũ, tỉ lệ đọc/ghi khoảng 1:1.</p><p>Chọn <b>key-value store</b>: scale ngang dễ, độ trễ thấp, không chậm dần khi index phình to như SQL. Bảng tin 1-1 dùng khoá chính <code>message_id</code>; tin nhóm dùng <code>(channel_id, message_id)</code>, <code>channel_id</code> làm partition key.</p>',
        show: ['rdb', 'kv'], focus: ['rdb', 'kv'],
        notes: { rdb: ['user · bạn bè', 'info'], kv: ['tin nhắn', 'info'] },
        flows: [{ on: 'ar', kind: 'write' }, { on: 'ws', kind: 'msg' }, { on: 'ck', kind: 'write' }]
      },
      {
        short: 'ID', title: 'Message ID quyết định thứ tự', chapter: ['Thiết kế', 'blue'],
        body: '<p>Không dùng <code>created_at</code> để xếp tin, vì hai tin có thể cùng thời điểm. <code>message_id</code> phải <b>duy nhất</b> và <b>tăng theo thời gian</b>: tin mới có ID lớn hơn.</p><p><code>auto_increment</code> của MySQL thì NoSQL thường không có. Có thể dùng bộ sinh ID toàn cục 64 bit kiểu <span class="term">Snowflake</span> (bài 7). Đơn giản hơn: số thứ tự <b>cục bộ</b> trong từng cuộc chat, vì chỉ cần đúng thứ tự trong một kênh.</p>',
        show: ['idgen'], focus: ['idgen'],
        notes: { rdb: null, kv: null, idgen: ['duy nhất · tăng dần', 'ok'] },
        flows: [{ on: 'ws', kind: 'msg' }, { on: 'ci', kind: 'ping' }, { on: 'ci', kind: 'res', back: true }, { on: 'ck', kind: 'write' }]
      },
      {
        short: 'Chọn máy', title: 'Service discovery chọn chat server', chapter: ['Đào sâu', 'violet'],
        body: '<p><span class="term">Service discovery</span> giữ danh sách chat server đang sống và gợi ý máy tốt nhất cho client, dựa trên vị trí địa lý và tải. <span class="term">ZooKeeper</span> là lựa chọn mã nguồn mở phổ biến.</p><p>Luồng: A đăng nhập qua load balancer tới API server. Xác thực xong, discovery chọn Chat 1 và trả thông tin về A. A mở WebSocket tới Chat 1 và giữ nó.</p>',
        focus: ['disc'],
        notes: { idgen: null, disc: ['chọn Chat 1', 'ok'] },
        flows: [{ on: 'al' }, { on: 'la' }, { on: 'ad', kind: 'ping' }, { on: 'ad', kind: 'res', back: true }, { on: 'la', kind: 'res', back: true }, { on: 'al', kind: 'res', back: true }, { on: 'ws' }, { on: 'ws', kind: 'res', back: true }]
      },
      {
        short: '1-1', title: 'Luồng tin nhắn 1-1', chapter: ['Đào sâu', 'violet'],
        body: '<p>A gửi tin tới Chat 1. Chat 1 xin ID từ bộ sinh ID, rồi đẩy tin vào <b>message sync queue</b>. Tin được lưu vào KV store. B online: tin chuyển tới Chat 2, nơi B đang giữ WebSocket, và Chat 2 đẩy xuống B.</p><p>B offline: tin vẫn nằm trong KV store, và <b>PN server</b> bắn push notification để B biết có tin.</p>',
        show: ['syncq'], focus: ['syncq', 'chat2'],
        notes: { disc: null },
        linkStyle: { ck: 'hidden' },
        flows: [{ on: 'ws', kind: 'msg' }, { on: 'ci', kind: 'ping' }, { on: 'ci', kind: 'res', back: true }, { on: 'cq', kind: 'msg' }, [{ on: 'qk', kind: 'write' }, { on: 'q2', kind: 'msg' }], { on: 'c2b', kind: 'msg' }, { wait: 300 }, { on: 'cq', kind: 'msg' }, [{ on: 'qk', kind: 'write' }, { on: 'qp', kind: 'msg' }], { on: 'pb', kind: 'push' }],
        chips: { lat: ['< 100 ms', 'good'] }
      },
      {
        short: 'Nhiều máy', title: 'Đồng bộ nhiều thiết bị', chapter: ['Đào sâu', 'violet'],
        body: '<p>A đăng nhập cả điện thoại lẫn laptop, mỗi máy giữ một WebSocket riêng. Mỗi máy nhớ biến <code>cur_max_message_id</code>: ID tin mới nhất máy đó đã có.</p><p>Tin mới của một máy là tin gửi cho A và có ID lớn hơn biến đó. Máy nào vừa bật lên chỉ cần hỏi KV store phần còn thiếu, không cần biết máy kia đã đọc tới đâu.</p>',
        show: ['a2'], focus: ['a', 'a2'],
        notes: { a: ['max_id 41', 'info'], a2: ['max_id 38 → hỏi KV', 'warn'] },
        linkStyle: { ck: null },
        flows: [{ on: 'c2b', kind: 'msg', back: true }, { on: 'q2', kind: 'msg', back: true }, [{ on: 'qk', kind: 'write' }, { on: 'cq', kind: 'msg', back: true }], [{ on: 'ws', kind: 'msg', back: true }, { on: 'a2c', kind: 'msg', back: true }], { on: 'a2c', kind: 'ping' }, { on: 'ck', kind: 'ping' }, { on: 'ck', kind: 'res', back: true }, { on: 'a2c', kind: 'res', back: true }]
      },
      {
        short: 'Nhóm', title: 'Nhóm nhỏ: mỗi người một hộp thư', chapter: ['Đào sâu', 'violet'],
        body: '<p>Nhóm có A, B, C. Tin của A được <b>sao chép</b> vào sync queue riêng của B và của C. Hãy coi sync queue như hộp thư đến của từng người: mỗi client chỉ cần đọc hộp của mình, gom tin từ mọi người gửi.</p><p>Hợp với nhóm nhỏ vì chép vài chục bản rất rẻ. WeChat làm tương tự và giới hạn nhóm 500 người. Nhóm hàng chục nghìn người thì chép như vậy quá đắt.</p>',
        show: ['c'], focus: ['syncq', 'b', 'c'],
        notes: { a: null, a2: null, syncq: ['hộp B · hộp C', 'info'] },
        linkStyle: { ck: 'hidden' },
        flows: [{ on: 'ws', kind: 'msg' }, { on: 'cq', kind: 'msg' }, [{ on: 'q2', kind: 'msg' }, { on: 'qk', kind: 'write' }], { on: 'q2', kind: 'msg' }, [{ on: 'c2b', kind: 'msg' }, { on: 'c2c', kind: 'msg' }]]
      },
      {
        short: 'Online', title: 'Trạng thái online: heartbeat và pub/sub', chapter: ['Đào sâu', 'violet'],
        body: '<p>Đăng nhập, đăng xuất thì <b>presence server</b> ghi trạng thái và <code>last_active_at</code> vào KV store. Rớt mạng thì khác: qua đường hầm mạng chập chờn, chấm xanh sẽ nhấp nháy liên tục. Nên client gửi <span class="term">heartbeat</span> mỗi 5 s; quá 30 s không nhận được mới tính là offline.</p><p>Báo cho bạn bè dùng <span class="term">pub/sub</span>: mỗi cặp bạn một kênh, như B-C. B đổi trạng thái thì publish, C đã subscribe nên nhận ngay.</p>',
        callout: { kind: 'warn', title: 'Nhóm lớn', text: 'Nhóm 100000 người thì mỗi lần đổi trạng thái sinh 100000 sự kiện. Khi đó chỉ lấy trạng thái lúc mở nhóm hoặc khi người dùng tự làm mới.' },
        show: ['pres'], focus: ['pres'],
        notes: { syncq: null, pres: ['B: 30 s không tín hiệu', 'warn'] },
        flows: [{ on: 'bp', kind: 'ping' }, { wait: 300 }, { on: 'bp', kind: 'ping' }, { wait: 300 }, { on: 'bp', kind: 'kill' }, { wait: 600 }, { on: 'pc', kind: 'msg' }]
      },
      {
        short: 'Tổng kết', title: 'Hệ thống chat hoàn chỉnh', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>WebSocket cho tin nhắn, HTTP stateless cho phần còn lại.</li><li>Discovery chọn chat server; máy chết thì cấp máy khác.</li><li>Lịch sử ở KV store, khoá theo kênh và message ID tăng dần.</li><li>Sync queue là hộp thư; cur_max_message_id đồng bộ nhiều máy.</li><li>Heartbeat và pub/sub cho trạng thái online.</li><li>Bàn thêm: ảnh và video, mã hoá đầu cuối, cache phía client, gửi lại khi lỗi.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Autocomplete: gợi ý 5 từ khoá trong dưới 100 ms mỗi lần gõ phím.' },
        focus: [], notes: { pres: null },
        flows: [{ on: 'ws', kind: 'msg' }, { on: 'ci', kind: 'ping' }, { on: 'cq', kind: 'msg' }, [{ on: 'qk', kind: 'write' }, { on: 'q2', kind: 'msg' }], [{ on: 'c2b', kind: 'msg' }, { on: 'c2c', kind: 'msg' }]]
      }
    ]
  }
})
