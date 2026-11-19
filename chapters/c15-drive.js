CH({
  id: 'c15', mod: 4, num: '15', title: 'Thiết kế Google Drive',
  subtitle: 'Lưu file không mất, đồng bộ nhanh giữa nhiều máy, và chỉ gửi đúng phần đã đổi.',
  minutes: 22, level: 'Nâng cao',
  legend: [['req', 'request'], ['res', 'response'], ['write', 'block'], ['msg', 'sự kiện'], ['push', 'thông báo'], ['held', 'long poll'], ['kill', 'xoá cache'], ['fail', 'lỗi']],
  goals: [
    ['Ước lượng dung lượng và QPS upload', 2],
    ['Từ một máy chủ sang S3 nhiều vùng', 4],
    ['Xử lý xung đột khi hai người cùng sửa', 5],
    ['Block server, delta sync, nén và mã hoá', 6],
    ['Nhất quán mạnh cho metadata', 7],
    ['Luồng upload, thông báo và tải về', 10],
    ['Tiết kiệm dung lượng và xử lý sự cố', 12]
  ],
  scene: {
    chips: [
      { id: 'space', label: 'Dung lượng cấp' },
      { id: 'qps', label: 'QPS upload' },
      { id: 'sent', label: 'Gửi mỗi lần sửa' },
      { id: 'risk', label: 'Rủi ro mất file' }
    ],
    nodes: {
      c1: { kind: 'device', at: [-10, 12], size: [4.4, 3.6, 0.9], label: 'máy A', noteAt: 'top' },
      c2: { kind: 'device', at: [12, -10], size: [4.4, 3.6, 0.9], screen: 'blue', label: 'máy B', noteAt: 'top' },
      srv: { kind: 'box', at: [-3, 5], size: [3, 3, 2.8], tone: 'blue', title: 'Server', lines: 3, noteAt: 'top' },
      api: { kind: 'box', at: [3, 3], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'API', sub: '+ LB', lines: 2, noteAt: 'left' },
      mcache: { kind: 'box', at: [6, 14], size: [2.4, 2.4, 1.8], tone: 'yellow', title: 'Cache', noteAt: 'left' },
      meta: { kind: 'cyl', at: [13, 9], r: 1.3, h: 2.2, tone: 'purple', title: 'Meta', noteAt: 'right' },
      notif: { kind: 'box', at: [14, 2], size: [2.6, 2.4, 1.8], tone: 'orange', title: 'Notify', noteAt: 'right' },
      offq: { kind: 'box', at: [22, 0], size: [3, 2, 1.4], tone: 'orange', title: 'Queue', sub: 'offline', noteAt: 'bottom' },
      block: { kind: 'box', at: [-8, 0], size: [2.6, 2.6, 2.4], tone: 'blue', title: 'Block', lines: 2, noteAt: 'left' },
      s3: { kind: 'cyl', at: [-5, -9], r: 1.4, h: 2.4, tone: 'purple', title: 'S3', noteAt: 'top' },
      s3b: { kind: 'cyl', at: [-1, -17], r: 1.1, h: 1.8, tone: 'purple', title: 'Vùng 2', noteAt: 'top' },
      cold: { kind: 'cyl', at: [-16, -6], r: 1.1, h: 1.8, tone: 'slab', title: 'Cold', noteAt: 'left' }
    },
    links: {
      c1s: { from: 'c1', to: 'srv' },
      c1a: { from: 'c1', to: 'api' },
      c2a: { from: 'c2', to: 'api' },
      c1b: { from: 'c1', to: 'block' },
      c2b: { from: 'c2', to: 'block' },
      as: { from: 'api', to: 's3' },
      bs: { from: 'block', to: 's3' },
      rep: { from: 's3', to: 's3b', style: 'flow' },
      sc: { from: 's3', to: 'cold', style: 'dashed' },
      am: { from: 'api', to: 'meta' },
      ac: { from: 'api', to: 'mcache' },
      an: { from: 'api', to: 'notif' },
      nc: { from: 'notif', to: 'c2' },
      nq: { from: 'notif', to: 'offq' }
    },
    steps: [
      {
        short: 'Phạm vi', title: 'Chốt phạm vi: lưu, tải, đồng bộ, báo', chapter: ['Yêu cầu', 'red'],
        body: '<p>Tính năng: thêm file, tải file, <b>đồng bộ</b> giữa nhiều máy, xem các phiên bản, chia sẻ, báo khi file bị sửa hoặc xoá. Không làm sửa chung kiểu Google Docs.</p><p>Ràng buộc: web và mobile, mọi loại file, tối đa 10 GB, file lưu phải mã hoá, 10 triệu người dùng mỗi ngày.</p>',
        callout: { kind: 'insight', title: 'Yêu cầu ngầm', text: 'Không được mất dữ liệu. Đồng bộ phải nhanh. Không phí băng thông di động. Co giãn được và luôn sẵn sàng.' },
        show: ['c1', 'c2'], focus: ['c1', 'c2'],
        chips: { space: ['—'], qps: ['—'], sent: ['—'], risk: ['—'] }
      },
      {
        short: 'Ước lượng', title: 'Ước lượng: dung lượng lớn, QPS nhỏ', chapter: ['Ước lượng', 'amber'],
        body: '<p>50 triệu tài khoản, mỗi người được 10 GB miễn phí: tổng cấp ra <b>500 PB</b>.</p><p>10 triệu người dùng/ngày, mỗi người upload 2 file (trung bình 500 KB): 10 triệu × 2 / 86400 giây ≈ <b>240 QPS</b>, giờ cao điểm khoảng 480. Đọc và ghi xấp xỉ bằng nhau.</p>',
        callout: { kind: 'tip', title: 'Nhận xét', text: 'Áp lực nằm ở dung lượng và độ bền dữ liệu, không nằm ở số request.' },
        focus: [],
        chips: { space: ['500 PB', 'warn'], qps: ['~240 · đỉnh 480'] }
      },
      {
        short: '1 máy', title: 'Bắt đầu từ một máy chủ', chapter: ['Thiết kế', 'blue'],
        body: '<p>Một web server, một MySQL, một thư mục <code>drive/</code>. Mỗi người có một <span class="term">namespace</span> (thư mục gốc riêng); file xác định bằng namespace + đường dẫn.</p><p>Ba API, đều qua HTTPS và cần đăng nhập: <b>upload</b> (đơn giản cho file nhỏ, <span class="term">resumable</span> cho file lớn: đứt mạng thì tải tiếp), <b>download</b> theo đường dẫn, <b>list_revisions</b> lấy lịch sử phiên bản.</p>',
        show: ['srv'], focus: ['srv'], notes: { srv: ['web + MySQL + drive/', 'info'] },
        flows: [{ on: 'c1s', kind: 'write' }, { on: 'c1s', kind: 'res', back: true }],
        chips: { sent: ['cả file', 'warn'], risk: ['cao', 'bad'] }
      },
      {
        short: 'S3', title: 'Hết chỗ, sợ mất: tách ra và dùng S3', chapter: ['Thiết kế', 'blue'],
        body: '<p>Ổ đầy, shard theo <code>user_id</code> chữa cháy được, nhưng một máy hỏng vẫn mất file. Chuyển file sang <span class="term">S3</span> (kho object của AWS), bật sao chép <b>sang vùng khác</b>.</p><p>Đồng thời tách phần còn lại: load balancer trước nhiều web server, DB metadata ra máy riêng có replication và sharding.</p>',
        hide: ['srv'], show: ['api', 'meta', 's3', 's3b'], focus: ['s3', 's3b'],
        notes: { srv: null, s3b: ['bản sao vùng khác', 'ok'] },
        flows: [{ on: 'c1a', kind: 'write' }, [{ on: 'as', kind: 'write' }, { on: 'am', kind: 'write' }], { on: 'rep', kind: 'msg' }, { on: 'c1a', kind: 'res', back: true }],
        chips: { risk: ['thấp', 'good'] }
      },
      {
        short: 'Xung đột', title: 'Hai người cùng sửa một file', chapter: ['Thiết kế', 'blue'],
        body: '<p>Quy tắc: bản nào <b>được xử lý trước thì thắng</b>. Bản tới sau nhận lỗi xung đột.</p><p>Người nhận xung đột thấy cả hai bản: bản trên máy mình và bản mới nhất trên server. Họ tự chọn gộp lại hoặc giữ một bản.</p>',
        callout: { kind: 'tip', title: 'Sửa chung theo thời gian thực', text: 'Là bài toán khác hẳn (differential sync, OT). Ngoài phạm vi bài này.' },
        focus: ['c1', 'c2'], notes: { s3b: null, c1: ['tới trước · thắng', 'ok'], c2: ['xung đột · giữ 2 bản', 'bad'] },
        flows: [[{ on: 'c1a', kind: 'write', ms: 900 }, { on: 'c2a', kind: 'write', ms: 1300 }], [{ on: 'c1a', kind: 'res', back: true }, { on: 'c2a', kind: 'fail', back: true }]]
      },
      {
        short: 'Block', title: 'Block server: cắt, nén, mã hoá', chapter: ['Đào sâu', 'violet'],
        body: '<p>Block server cắt file thành các <b>block</b> (tối đa khoảng 4 MB), mỗi block có một hash. Từng block được nén, mã hoá rồi mới lên S3. Ghép các block theo thứ tự là ra file.</p><p><span class="term">Delta sync</span> (đồng bộ phần chênh): sửa file thì chỉ gửi block đã đổi, không gửi lại cả file.</p>',
        callout: { kind: 'insight', title: 'Vì sao quan trọng', text: 'File lớn sửa thường xuyên mà gửi lại cả file thì tốn băng thông và chậm đồng bộ.' },
        show: ['block'], focus: ['block'], linkStyle: { as: 'hidden' },
        notes: { c1: null, c2: null, block: ['cắt · nén · mã hoá', 'info'] },
        flows: [{ on: 'c1b', kind: 'write', ms: 600 }, { on: 'c1b', kind: 'write', ms: 600 }, { on: 'bs', kind: 'write' }, { on: 'rep', kind: 'msg' }],
        chips: { sent: ['block đã đổi', 'good'] }
      },
      {
        short: 'Nhất quán', title: 'Metadata phải nhất quán mạnh', chapter: ['Đào sâu', 'violet'],
        body: '<p>Hai máy không được thấy cùng một file khác nhau. Cache mặc định chỉ nhất quán dần, nên <b>xoá cache khi ghi DB</b> và giữ các bản cache khớp với master.</p><p>Chọn <b>SQL</b> vì có sẵn <span class="term">ACID</span> (giao dịch trọn vẹn). Bảng chính: user, device, namespace, file, file_version (chỉ thêm, không sửa), block.</p>',
        show: ['mcache'], focus: ['meta', 'mcache'],
        notes: { block: null, meta: ['SQL · ACID', 'info'], mcache: ['xoá khi ghi', 'warn'] },
        flows: [{ on: 'c1a' }, { on: 'am', kind: 'write' }, { on: 'ac', kind: 'kill' }, { on: 'c1a', kind: 'res', back: true }]
      },
      {
        short: 'Upload', title: 'Luồng upload: metadata và block song song', chapter: ['Đào sâu', 'violet'],
        body: '<p>Máy A gửi hai request cùng lúc. <b>Metadata</b>: ghi file mới với trạng thái <code>pending</code>, báo cho máy B là có file đang lên. <b>Nội dung</b>: block đi qua block server lên S3.</p><p>Upload xong, S3 gọi <span class="term">callback</span> về API: trạng thái thành <code>uploaded</code>, máy B nhận thêm một thông báo.</p>',
        show: ['notif'], focus: ['notif'], linkStyle: { as: 'dashed' },
        notes: { meta: null, mcache: null, as: ['callback', 'info'] },
        flows: [[{ on: 'c1a' }, { on: 'c1b', kind: 'write' }], [{ on: 'am', kind: 'write' }, { on: 'bs', kind: 'write' }], { on: 'an', kind: 'msg' }, { on: 'nc', kind: 'push' }, { on: 'as', kind: 'msg', back: true }, { on: 'am', kind: 'write' }, { on: 'an', kind: 'msg' }, { on: 'nc', kind: 'push' }]
      },
      {
        short: 'Thông báo', title: 'Báo thay đổi bằng long polling', chapter: ['Đào sâu', 'violet'],
        body: '<p><span class="term">Long polling</span>: client gửi request, server giữ lại tới khi có thay đổi hoặc hết giờ; client nhận xong thì mở request mới ngay.</p><p>Không chọn WebSocket vì luồng chỉ một chiều (server → client) và thông báo thưa, không dồn dập. Máy đang offline: thay đổi chờ trong <b>offline queue</b>, online lại thì kéo về.</p>',
        show: ['offq'], focus: ['notif', 'offq'],
        notes: { as: null, notif: ['long polling', 'info'], offq: ['chờ máy offline', 'warn'] },
        flows: [{ on: 'nc', kind: 'held', back: true, ms: 1500 }, { on: 'an', kind: 'msg' }, [{ on: 'nc', kind: 'push' }, { on: 'nq', kind: 'msg' }], { on: 'nc', kind: 'held', back: true, ms: 1500 }]
      },
      {
        short: 'Tải về', title: 'Máy B tải về: metadata trước, block sau', chapter: ['Đào sâu', 'violet'],
        body: '<p>Nhận thông báo, máy B hỏi API lấy <b>metadata</b> của thay đổi: file nào, phiên bản nào, gồm những block nào.</p><p>Rồi máy B xin block server các block <b>mới</b>; block server lấy từ S3 trả về. Máy B ghép block lại thành file.</p>',
        focus: ['c2'], notes: { notif: null, offq: null, c2: ['chỉ tải block mới', 'ok'] },
        flows: [{ on: 'nc', kind: 'push' }, { on: 'c2a' }, { on: 'am' }, { on: 'am', kind: 'res', back: true }, { on: 'c2a', kind: 'res', back: true }, { on: 'c2b' }, { on: 'bs' }, { on: 'bs', kind: 'write', back: true }, { on: 'c2b', kind: 'write', back: true }]
      },
      {
        short: 'Tiết kiệm', title: 'Giữ lịch sử mà không phình dung lượng', chapter: ['Tối ưu', 'green'],
        body: '<p>Lưu mọi phiên bản ở nhiều vùng thì đầy rất nhanh. Ba cách:</p><ul class="takeaways"><li><b>Khử trùng block</b>: hai block cùng hash thì chỉ giữ một.</li><li><b>Giới hạn phiên bản</b>: đặt trần số bản, ưu tiên bản gần đây; file sửa liên tục không cần giữ từng lần lưu.</li><li><b>Cold storage</b>: file lâu không mở chuyển sang kho rẻ như S3 Glacier.</li></ul>',
        show: ['cold'], focus: ['cold', 'block'],
        notes: { c2: null, block: ['trùng hash → bỏ', 'ok'], cold: ['rẻ hơn nhiều', 'ok'] },
        flows: [{ on: 'c1b', kind: 'write' }, { on: 'bs', kind: 'write' }, { on: 'sc', kind: 'msg' }]
      },
      {
        short: 'Sự cố', title: 'Khi từng phần hỏng', chapter: ['Lỗi', 'red'],
        body: '<p><b>LB</b> theo dõi nhau bằng heartbeat, máy phụ tiếp quản. <b>Block server</b> chết: máy khác nhận việc dở. <b>S3</b> một vùng hỏng: đọc vùng khác. <b>API</b> stateless. <b>Cache, queue</b> có bản sao. <b>DB</b>: đưa replica lên master.</p><p><b>Notification server</b> chết là khó nhất: một máy giữ hàng triệu kết nối, tất cả phải nối lại, và việc đó chậm.</p>',
        focus: ['notif', 's3'],
        notes: { block: null, cold: null, notif: ['triệu kết nối nối lại', 'bad'], s3b: ['đọc vùng còn sống', 'ok'] },
        flows: [{ on: 'nc', kind: 'fail' }, { on: 'nc', kind: 'held', back: true, ms: 1500 }, { on: 'rep', kind: 'msg' }]
      },
      {
        short: 'Tổng kết', title: 'Hai luồng và một kênh báo', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>Metadata qua API vào SQL, nhất quán mạnh.</li><li>Nội dung đi thành block: nén, mã hoá, chỉ gửi phần đổi.</li><li>Long polling báo thay đổi, offline queue giữ cho máy vắng mặt.</li><li>Khử trùng, giới hạn phiên bản, cold storage.</li><li>Đánh đổi: upload thẳng lên S3 nhanh hơn, nhưng phải viết lại logic cắt / nén / mã hoá cho từng nền tảng, và client dễ bị can thiệp.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Chương 16: đọc gì tiếp sau khoá này.' },
        focus: [],
        notes: { notif: null, s3b: null },
        flows: [[{ on: 'c1a' }, { on: 'c1b', kind: 'write' }], [{ on: 'am', kind: 'write' }, { on: 'bs', kind: 'write' }], { on: 'an', kind: 'msg' }, { on: 'nc', kind: 'push' }, { on: 'c2b' }, { on: 'c2b', kind: 'write', back: true }]
      }
    ]
  }
})
