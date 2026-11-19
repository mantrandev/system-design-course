CH({
  id: 'c11', mod: 3, num: '11', title: 'Thiết kế news feed',
  subtitle: 'Một bài đăng phải tới feed của hàng nghìn bạn bè, còn mở feed thì phải gần như tức thì.',
  minutes: 16, level: 'Trung bình',
  legend: [['req', 'request'], ['res', 'response'], ['write', 'ghi dữ liệu'], ['msg', 'job fanout'], ['ping', 'tra cứu'], ['heavy', 'ghi hàng loạt']],
  goals: [
    ['Hai API: đăng bài và lấy feed', 2],
    ['Luồng đăng bài và luồng đọc feed', 4],
    ['Fanout on write và fanout on read', 5],
    ['Mô hình lai cho người nổi tiếng', 6],
    ['Fanout service chạy qua queue và worker', 7],
    ['Feed cache chỉ giữ ID, hydrate khi đọc', 9],
    ['Năm tầng cache của news feed', 10]
  ],
  scene: {
    chips: [
      { id: 'dau', label: 'DAU' },
      { id: 'fr', label: 'Bạn tối đa' },
      { id: 'read', label: 'Mở feed' },
      { id: 'write', label: 'Ghi mỗi bài đăng' }
    ],
    nodes: {
      user: { kind: 'device', at: [-14, 14], size: [4.4, 3.6, 0.9], label: 'người dùng' },
      lb: { kind: 'box', at: [-9.5, 9.5], size: [2.4, 2.4, 1.6], tone: 'green', title: 'LB' },
      web: { kind: 'box', at: [-5, 5], size: [2.6, 2.6, 2.4], tone: 'blue', title: 'Web', lines: 2, noteAt: 'bottom' },
      notify: { kind: 'box', at: [-17, 2], size: [2.4, 2.4, 1.8], tone: 'blue', title: 'Notify' },
      pdb: { kind: 'cyl', at: [-12.5, -2.5], r: 1.3, h: 2.2, tone: 'purple', title: 'DB' },
      post: { kind: 'box', at: [-8, -7], size: [2.4, 2.4, 2], tone: 'blue', title: 'Post' },
      graph: { kind: 'cyl', at: [-3, -12], r: 1.3, h: 2.2, tone: 'purple', title: 'Graph' },
      fanout: { kind: 'box', at: [-0.5, 0.5], size: [2.6, 2.6, 2.2], tone: 'blue', title: 'Fanout', noteAt: 'bottom' },
      mq: { kind: 'box', at: [4.5, -4.5], size: [3, 2, 1.3], tone: 'orange', title: 'Queue' },
      fw: { kind: 'box', at: [9.5, -9.5], size: [2.4, 2.4, 2.2], tone: 'blue', title: 'Worker', lines: 1 },
      cdn: { kind: 'box', at: [-21, 7], size: [2.4, 2.4, 1.6], tone: 'green', title: 'CDN' },
      content: { kind: 'box', at: [2.5, 12.5], size: [2.4, 2.4, 1.8], tone: 'yellow', title: 'Cache', sub: 'user + post', noteAt: 'bottom' },
      nfsvc: { kind: 'box', at: [7, 8], size: [2.6, 2.6, 2.2], tone: 'blue', title: 'Feed', sub: 'service', lines: 1 },
      feedc: { kind: 'box', at: [12, 3], size: [2.6, 2.6, 1.8], tone: 'yellow', title: 'Feed', sub: 'cache', noteAt: 'right' }
    },
    links: {
      ul: { from: 'user', to: 'lb' },
      lw: { from: 'lb', to: 'web' },
      wp: { from: 'web', to: 'post' },
      pp: { from: 'post', to: 'pdb' },
      wn: { from: 'web', to: 'notify' },
      wf: { from: 'web', to: 'fanout' },
      ff: { from: 'fanout', to: 'feedc' },
      fg: { from: 'fanout', to: 'graph' },
      fq: { from: 'fanout', to: 'mq' },
      qw: { from: 'mq', to: 'fw' },
      wc: { from: 'fw', to: 'feedc' },
      wr: { from: 'web', to: 'nfsvc' },
      rf: { from: 'nfsvc', to: 'feedc' },
      rc: { from: 'nfsvc', to: 'content' },
      uc: { from: 'user', to: 'cdn' }
    },
    steps: [
      {
        short: 'Yêu cầu', title: 'Bài toán: trang chủ toàn bài bạn bè', chapter: ['Yêu cầu', 'red'],
        body: '<p><span class="term">News feed</span> là danh sách bài liên tục cập nhật ở giữa trang chủ: trạng thái, ảnh, video, link của những người bạn theo dõi. Câu hỏi này cũng là Facebook feed, Instagram feed hay Twitter timeline.</p><p>Phạm vi: chạy trên web và mobile; đăng bài và xem bài của bạn bè; bài mới nhất lên đầu; mỗi người tối đa 5000 bạn; 10 triệu <span class="term">DAU</span> (người dùng hoạt động mỗi ngày); bài có thể kèm ảnh, video.</p>',
        callout: { kind: 'insight', title: 'Ý chính', text: 'Một lần đăng, nghìn lần hiện. Thiết kế xoay quanh câu hỏi: làm việc đó lúc ghi hay lúc đọc?' },
        show: ['user'], focus: ['user'],
        chips: { dau: ['—'], fr: ['—'], read: ['—'], write: ['—'] }
      },
      {
        short: 'API', title: 'Hai API chính', chapter: ['Thiết kế', 'blue'],
        body: '<p>Client nói chuyện với server qua HTTP. Đăng bài: <code>POST /v1/me/feed</code> với <code>content</code> là nội dung và <code>auth_token</code> để xác thực. Lấy feed: <code>GET /v1/me/feed</code> kèm <code>auth_token</code>.</p><p>Hai API này tách hệ thống thành hai luồng: <b>đăng bài</b> (ghi) và <b>dựng feed</b> (đọc). Request nào cũng qua load balancer rồi tới web server.</p>',
        show: ['lb', 'web'], focus: ['lb', 'web'],
        flows: [{ on: 'ul' }, { on: 'lw' }, { on: 'lw', kind: 'res', back: true }, { on: 'ul', kind: 'res', back: true }],
        chips: { dau: ['10M'], fr: ['5000'] }
      },
      {
        short: 'Đăng bài', title: 'Luồng đăng bài', chapter: ['Thiết kế', 'blue'],
        body: '<p>Web server chuyển bài tới ba service. <b>Post service</b> lưu bài vào DB và cache. <b>Fanout service</b> đẩy ID bài vào feed của từng người bạn, feed nằm trong cache để đọc nhanh. <b>Notification service</b> báo cho bạn bè có bài mới.</p><p>Ở đây mỗi bài đăng sinh ra tới 5000 lần ghi vào feed cache.</p>',
        show: ['post', 'pdb', 'fanout', 'feedc', 'notify'], focus: ['post', 'fanout', 'notify'],
        notes: { pdb: ['cache + DB', 'info'] },
        flows: [{ on: 'ul' }, { on: 'lw' }, [{ on: 'wp' }, { on: 'wf' }, { on: 'wn', kind: 'msg' }], [{ on: 'pp', kind: 'write' }, { on: 'ff', kind: 'heavy' }]],
        chips: { write: ['tới 5K', 'warn'] }
      },
      {
        short: 'Đọc feed', title: 'Luồng đọc feed', chapter: ['Thiết kế', 'blue'],
        body: '<p>Người dùng mở trang chủ. Web server gọi <b>newsfeed service</b>, service này đọc danh sách bài đã xếp sẵn trong <b>feed cache</b> rồi trả về.</p><p>Không phải gom bài của 5000 người bạn lúc đọc, vì việc đó đã làm lúc ghi. Đọc chỉ còn một lần tra cache.</p>',
        show: ['nfsvc'], focus: ['nfsvc', 'feedc'], notes: { pdb: null },
        flows: [{ on: 'ul' }, { on: 'lw' }, { on: 'wr' }, { on: 'rf', kind: 'ping' }, { on: 'rf', kind: 'res', back: true }, { on: 'wr', kind: 'res', back: true }, { on: 'lw', kind: 'res', back: true }, { on: 'ul', kind: 'res', back: true }],
        chips: { read: ['~10 ms', 'good'] }
      },
      {
        short: 'Push / pull', title: 'Fanout on write hay fanout on read', chapter: ['Đào sâu', 'violet'],
        body: '<p><span class="term">Fanout</span> là việc đưa một bài tới feed của mọi người bạn. <b>On write</b> (push): tính feed ngay khi đăng. Đọc rất nhanh, bài hiện tức thì. Nhưng người có hàng triệu follower làm hệ thống nghẽn (<span class="term">hotkey</span>), và tốn công cho người hiếm khi đăng nhập.</p><p><b>On read</b> (pull): chỉ gom bài khi ai đó mở feed. Không phí công, không hotkey, nhưng mở feed chậm.</p>',
        focus: ['fanout', 'feedc'],
        notes: { feedc: ['tính sẵn lúc ghi', 'ok'], fanout: ['1 bài → N feed', 'warn'] },
        flows: [{ on: 'wf' }, [{ on: 'ff', kind: 'heavy' }], [{ on: 'ff', kind: 'heavy' }], [{ on: 'ff', kind: 'heavy' }], { on: 'wr' }, { on: 'rf', kind: 'ping' }, { on: 'rf', kind: 'res', back: true }]
      },
      {
        short: 'Lai', title: 'Mô hình lai cho người nổi tiếng', chapter: ['Đào sâu', 'violet'],
        body: '<p>Đọc nhanh là ưu tiên số một, nên đa số người dùng đi theo <b>push</b>. Riêng người nổi tiếng hay tài khoản cực nhiều follower thì không fanout; follower <b>pull</b> bài của họ khi mở feed rồi trộn vào.</p><p>Thêm <span class="term">consistent hashing</span> để chia request và dữ liệu đều giữa các máy cache, giảm điểm nóng.</p>',
        callout: { kind: 'tip', title: 'Đánh đổi', text: 'Push tốn công ghi, pull tốn công đọc. Mô hình lai trả mỗi bên đúng chỗ nó rẻ.' },
        show: ['content'], focus: ['content', 'nfsvc'],
        notes: { fanout: ['celeb: bỏ qua', 'info'], feedc: null, content: ['bài celeb', 'info'] },
        flows: [{ on: 'wr' }, [{ on: 'rf', kind: 'ping' }, { on: 'rc', kind: 'ping' }], [{ on: 'rf', kind: 'res', back: true }, { on: 'rc', kind: 'res', back: true }], { on: 'wr', kind: 'res', back: true }],
        chips: { write: ['≤ 5K', 'good'] }
      },
      {
        short: 'Fanout', title: 'Bên trong fanout service', chapter: ['Đào sâu', 'violet'],
        body: '<p>Web server chỉ nhận bài từ người có <code>auth_token</code> hợp lệ, và <span class="term">rate limit</span> số bài mỗi người để chống spam. Fanout lấy danh sách bạn từ <span class="term">graph database</span> (hợp để lưu quan hệ bạn bè), rồi lọc theo setting trong user cache: người đã bị mute, bài chỉ chia sẻ cho một nhóm.</p><p>Danh sách bạn và ID bài vào <b>message queue</b>. <b>Fanout worker</b> kéo ra và ghi vào feed cache.</p>',
        show: ['graph', 'mq', 'fw'], focus: ['graph', 'mq', 'fw'],
        notes: { fanout: ['lọc mute', 'info'], content: null, web: ['auth · rate limit', 'ok'] },
        linkStyle: { ff: 'hidden' },
        flows: [{ on: 'wf' }, { on: 'fg', kind: 'ping' }, { on: 'fg', kind: 'res', back: true }, { on: 'fq', kind: 'msg' }, { on: 'qw', kind: 'msg' }, { on: 'wc', kind: 'heavy' }]
      },
      {
        short: 'Chỉ ID', title: 'Feed cache chỉ giữ ID', chapter: ['Đào sâu', 'violet'],
        body: '<p>Feed cache là bảng nối <code>user_id</code> với danh sách <code>post_id</code>. Bài mới được nối vào đầu danh sách. Chỉ giữ ID, không giữ cả object bài và người dùng, nếu không RAM sẽ phình rất nhanh.</p><p>Danh sách cũng có giới hạn độ dài cấu hình được. Hiếm ai cuộn qua vài nghìn bài, nên tỉ lệ <span class="term">cache miss</span> vẫn thấp.</p>',
        focus: ['feedc'],
        notes: { fanout: null, web: null, feedc: ['user → [post_id…]', 'info'] },
        flows: [{ on: 'qw', kind: 'msg' }, { on: 'wc', kind: 'write' }, { on: 'qw', kind: 'msg' }, { on: 'wc', kind: 'write' }]
      },
      {
        short: 'Hydrate', title: 'Đọc feed: từ ID thành bài đầy đủ', chapter: ['Đào sâu', 'violet'],
        body: '<p>Newsfeed service lấy danh sách ID từ feed cache. Một feed cần cả tên, ảnh đại diện, nội dung, ảnh bài, nên service đọc tiếp object người dùng và bài viết từ user cache, post cache. Bước này gọi là <span class="term">hydrate</span>, kết quả trả về dạng JSON.</p><p>Ảnh và video không đi qua server: client tải thẳng từ <b>CDN</b>.</p>',
        show: ['content', 'cdn'], focus: ['nfsvc', 'content', 'cdn'],
        notes: { feedc: ['ID', 'info'], content: ['object', 'info'] },
        flows: [{ on: 'ul' }, { on: 'lw' }, { on: 'wr' }, { on: 'rf', kind: 'ping' }, { on: 'rf', kind: 'res', back: true }, { on: 'rc', kind: 'ping' }, { on: 'rc', kind: 'res', back: true }, { on: 'wr', kind: 'res', back: true }, { on: 'lw', kind: 'res', back: true }, { on: 'ul', kind: 'res', back: true }, { on: 'uc' }, { on: 'uc', kind: 'res', back: true }]
      },
      {
        short: 'Cache', title: 'Năm tầng cache', chapter: ['Đào sâu', 'violet'],
        body: '<p>Cache là trái tim của news feed. Chia thành năm tầng: <b>news feed</b> (ID bài), <b>content</b> (dữ liệu bài; bài nổi lên giữ trong hot cache), <b>social graph</b> (ai theo dõi ai), <b>action</b> (ai đã like, đã trả lời bài nào), <b>counter</b> (số like, số trả lời, số follower).</p><p>Mỗi tầng có kiểu truy cập riêng, nên scale và đặt thời hạn riêng.</p>',
        focus: ['feedc', 'content', 'graph'],
        notes: { feedc: ['news feed', 'info'], content: ['content · action · counter', 'info'], graph: ['social graph', 'info'] },
        flows: [{ on: 'wr' }, [{ on: 'rf', kind: 'ping' }, { on: 'rc', kind: 'ping' }], [{ on: 'rf', kind: 'res', back: true }, { on: 'rc', kind: 'res', back: true }], { on: 'wr', kind: 'res', back: true }]
      },
      {
        short: 'Tổng kết', title: 'News feed hoàn chỉnh', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>Hai luồng: đăng bài và đọc feed.</li><li>Push cho đa số, pull cho người nổi tiếng.</li><li>Fanout qua queue và worker.</li><li>Feed cache chỉ giữ ID, hydrate lúc đọc.</li><li>Media đi qua CDN.</li><li>Scale DB: replica đọc, sharding, chọn SQL hay NoSQL.</li><li>Web tier stateless, cache tối đa, nhiều data center.</li><li>Theo dõi QPS giờ cao điểm và độ trễ khi làm mới feed.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Hệ thống chat: tin nhắn tới tay người nhận gần như tức thì.' },
        focus: [], notes: { feedc: null, content: null, graph: null },
        flows: [{ on: 'ul' }, { on: 'lw' }, [{ on: 'wp' }, { on: 'wf' }], [{ on: 'pp', kind: 'write' }, { on: 'fq', kind: 'msg' }], { on: 'qw', kind: 'msg' }, { on: 'wc', kind: 'write' }, { on: 'wr' }, { on: 'rf', kind: 'ping' }, { on: 'rf', kind: 'res', back: true }, { on: 'wr', kind: 'res', back: true }]
      }
    ]
  }
})
