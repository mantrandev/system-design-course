CH({
  id: 'c14', mod: 4, num: '14', title: 'Thiết kế YouTube',
  subtitle: 'Upload nhanh, xem mượt, chi phí thấp: đi theo một video từ máy người đăng tới màn hình người xem.',
  minutes: 22, level: 'Nâng cao',
  legend: [['req', 'request'], ['res', 'response'], ['write', 'dữ liệu video'], ['msg', 'sự kiện / task'], ['push', 'luồng phát'], ['fail', 'lỗi']],
  goals: [
    ['Ước lượng lưu trữ và chi phí CDN', 2],
    ['Luồng upload: blob gốc, transcode, CDN', 4],
    ['Streaming qua CDN và giao thức HTTP', 6],
    ['Pipeline transcode theo mô hình DAG', 8],
    ['Pre-signed URL, DRM và mã hoá video', 10],
    ['Cắt chi phí CDN theo độ phổ biến', 11],
    ['Phân loại lỗi và cách phục hồi', 12]
  ],
  scene: {
    chips: [
      { id: 'dau', label: 'DAU' },
      { id: 'store', label: 'Lưu mới / ngày' },
      { id: 'cdn', label: 'Tiền CDN / ngày' },
      { id: 'vid', label: 'Video' }
    ],
    nodes: {
      creator: { kind: 'device', at: [-9, 11], size: [4.4, 3.6, 0.9], label: 'người đăng', noteAt: 'top' },
      viewer: { kind: 'device', at: [17, -5], size: [4.4, 3.6, 0.9], screen: 'blue', label: 'người xem', noteAt: 'left' },
      edge: { kind: 'box', at: [-16, -4], size: [2.4, 2.4, 1.6], tone: 'green', title: 'Edge', noteAt: 'top' },
      orig: { kind: 'cyl', at: [-10, -2], r: 1.3, h: 2.2, tone: 'purple', title: 'Gốc' },
      trans: { kind: 'box', at: [-6, -8], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'Encode', lines: 2 },
      tstore: { kind: 'cyl', at: [0, -12], r: 1.3, h: 2.2, tone: 'purple', title: 'Output' },
      cdn: { kind: 'box', at: [8, -14], size: [2.6, 2.6, 1.6], tone: 'green', title: 'CDN', noteAt: 'top' },
      cq: { kind: 'box', at: [0, -2], size: [3, 2, 1.4], tone: 'orange', title: 'Queue', noteAt: 'left' },
      handler: { kind: 'box', at: [8, -4], size: [2.4, 2.4, 2.2], tone: 'blue', title: 'Worker', lines: 1, noteAt: 'right' },
      api: { kind: 'box', at: [3, 9], size: [2.6, 2.6, 2.6], tone: 'blue', title: 'API', lines: 2, noteAt: 'right' },
      mcache: { kind: 'box', at: [11, 11], size: [2.4, 2.4, 1.8], tone: 'yellow', title: 'Cache', noteAt: 'bottom' },
      meta: { kind: 'cyl', at: [15, 5], r: 1.3, h: 2.2, tone: 'purple', title: 'Meta', noteAt: 'bottom' },
      pre: { kind: 'box', at: [-6, 6], size: [2.6, 2.6, 2.2], tone: 'blue', title: 'Prep', noteAt: 'left' },
      tmp: { kind: 'cyl', at: [-4, 16], r: 1.2, h: 1.8, tone: 'purple', title: 'Temp', noteAt: 'left' },
      dag: { kind: 'box', at: [2, 4], size: [2.4, 2.4, 1.8], tone: 'green', title: 'DAG', noteAt: 'bottom' },
      rm: { kind: 'box', at: [7, -1], size: [3, 2.2, 1.6], tone: 'orange', title: 'RM', noteAt: 'bottom' },
      w1: { kind: 'box', at: [7, -11], size: [2.4, 2.4, 2], tone: 'blue', title: 'Video', noteAt: 'right' },
      w2: { kind: 'box', at: [13, -7], size: [2.4, 2.4, 2], tone: 'blue', title: 'Audio', noteAt: 'right' },
      w3: { kind: 'box', at: [17, -1], size: [2.4, 2.4, 2], tone: 'blue', title: 'Thumb', noteAt: 'right' }
    },
    links: {
      cu: { from: 'creator', to: 'orig' },
      ce: { from: 'creator', to: 'edge' },
      ee: { from: 'edge', to: 'orig' },
      ot: { from: 'orig', to: 'trans' },
      tt: { from: 'trans', to: 'tstore' },
      tc: { from: 'tstore', to: 'cdn' },
      tq: { from: 'trans', to: 'cq' },
      qh: { from: 'cq', to: 'handler' },
      hm: { from: 'handler', to: 'meta' },
      ca: { from: 'creator', to: 'api' },
      am: { from: 'api', to: 'meta' },
      ac: { from: 'api', to: 'mcache' },
      vc: { from: 'viewer', to: 'cdn' },
      tv: { from: 'viewer', to: 'tstore', label: 'video ít xem', labelAt: 0.72 },
      op: { from: 'orig', to: 'pre' },
      pt: { from: 'pre', to: 'tmp', both: true },
      pd: { from: 'pre', to: 'dag' },
      dr: { from: 'dag', to: 'rm' },
      r1: { from: 'rm', to: 'w1' },
      r2: { from: 'rm', to: 'w2' },
      r3: { from: 'rm', to: 'w3' },
      wo: { from: 'w1', to: 'tstore' }
    },
    steps: [
      {
        short: 'Phạm vi', title: 'Chốt phạm vi: upload và xem', chapter: ['Yêu cầu', 'red'],
        body: '<p>YouTube có bình luận, like, playlist… nhưng 45 phút chỉ đủ cho hai việc: <b>đăng video</b> và <b>xem video</b>.</p><p>Hỏi ra các ràng buộc: app di động, web, smart TV; 5 triệu người dùng mỗi ngày; nhiều người ở nước ngoài; video tối đa 1 GB; cần mã hoá; được dùng dịch vụ cloud có sẵn.</p>',
        callout: { kind: 'insight', title: 'Mục tiêu', text: 'Upload nhanh, xem mượt, đổi được chất lượng, chi phí hạ tầng thấp, và luôn sẵn sàng.' },
        show: ['creator', 'viewer'], focus: ['creator', 'viewer'],
        linkStyle: { tv: 'hidden', ce: 'hidden', ee: 'hidden' },
        chips: { dau: ['—'], store: ['—'], cdn: ['—'], vid: ['—'] }
      },
      {
        short: 'Ước lượng', title: 'Hai con số đáng sợ: dung lượng và CDN', chapter: ['Ước lượng', 'amber'],
        body: '<p>Giả sử 10% người dùng đăng 1 video/ngày, mỗi video 300 MB: 5 triệu × 10% × 300 MB ≈ <b>150 TB mới mỗi ngày</b>.</p><p>Mỗi người xem 5 video. CDN tính tiền theo GB đi ra, tạm lấy $0,02/GB: 5 triệu × 5 × 0.3 GB × $0,02 ≈ <b>$150000 mỗi ngày</b>.</p>',
        callout: { kind: 'warn', title: 'Kết luận', text: 'Tiền băng thông CDN là khoản lớn nhất. Phần sau sẽ quay lại để cắt nó.' },
        show: ['cdn'], focus: ['cdn'], notes: { cdn: ['tính tiền theo GB', 'warn'] },
        flows: [{ on: 'vc' }, { on: 'vc', kind: 'push', back: true }, { on: 'vc', kind: 'push', back: true }],
        chips: { dau: ['5 triệu'], store: ['150 TB', 'warn'], cdn: ['$150K', 'bad'] }
      },
      {
        short: 'Ba khối', title: 'Ba khối: client, CDN, API', chapter: ['Thiết kế', 'blue'],
        body: '<p>Đừng tự xây blob storage hay CDN: quá đắt và quá khó, kể cả Netflix cũng thuê cloud. Phỏng vấn chấm việc <b>chọn đúng công cụ</b>, không chấm việc tự chế lại.</p><p><b>CDN</b> phát video. <b>API server</b> lo mọi thứ còn lại: đăng nhập, feed gợi ý, metadata, cấp URL upload.</p>',
        show: ['api'], focus: ['api', 'cdn'], notes: { cdn: ['chỉ phát video', 'info'], api: ['mọi thứ khác', 'info'] },
        flows: [[{ on: 'ca' }, { on: 'vc' }], [{ on: 'ca', kind: 'res', back: true }, { on: 'vc', kind: 'push', back: true }]]
      },
      {
        short: 'Upload', title: 'Luồng upload: từ file gốc tới CDN', chapter: ['Thiết kế', 'blue'],
        body: '<p>Video gốc vào <span class="term">blob storage</span> (kho lưu file nhị phân lớn). <b>Transcoding server</b> lấy ra, chuyển sang nhiều định dạng và độ phân giải, ghi vào kho output. Từ đó video được đẩy lên CDN.</p><p>Transcode là bước nặng nhất của cả hệ thống, nên nó chạy nền, không bắt người đăng chờ.</p>',
        show: ['orig', 'trans', 'tstore'], focus: ['trans'],
        notes: { cdn: null, api: null, trans: ['nặng nhất', 'warn'] },
        flows: [{ on: 'cu', kind: 'write' }, { on: 'ot', kind: 'write' }, { on: 'tt', kind: 'write' }, { on: 'tc', kind: 'write' }],
        chips: { vid: ['đang encode', 'warn'] }
      },
      {
        short: 'Meta', title: 'Song song: metadata và sự kiện hoàn tất', chapter: ['Thiết kế', 'blue'],
        body: '<p>Trong lúc file đang lên, client gửi <b>metadata</b> (tên, kích thước, định dạng) qua API vào DB và cache. DB metadata được shard và replicate.</p><p>Encode xong, sự kiện vào <b>completion queue</b>. Worker lấy ra, cập nhật DB và cache. API báo người đăng: video đã sẵn sàng.</p>',
        show: ['cq', 'handler', 'meta', 'mcache'], focus: ['cq', 'handler'],
        notes: { trans: null, handler: ['cập nhật DB + cache', 'ok'] },
        flows: [[{ on: 'ca' }, { on: 'ot', kind: 'write' }], [{ on: 'am', kind: 'write' }, { on: 'ac', kind: 'write' }, { on: 'tt', kind: 'write' }], { on: 'tq', kind: 'msg' }, { on: 'qh', kind: 'msg' }, { on: 'hm', kind: 'write' }, { on: 'ca', kind: 'res', back: true }],
        chips: { vid: ['sẵn sàng', 'good'] }
      },
      {
        short: 'Xem', title: 'Xem video: stream từ edge gần nhất', chapter: ['Thiết kế', 'blue'],
        body: '<p><b>Download</b> là chép cả file rồi mới xem. <b>Streaming</b> là tải từng đoạn nhỏ liên tục, nên bấm là xem được ngay.</p><p>Việc chia đoạn theo một <span class="term">streaming protocol</span> (chuẩn truyền video qua HTTP, ví dụ MPEG-DASH, Apple HLS). Mỗi chuẩn hợp với một số codec và trình phát; chọn theo thiết bị cần hỗ trợ.</p>',
        callout: { kind: 'tip', title: 'Không cần thuộc', text: 'Chỉ cần biết có nhiều protocol và vì sao phải chọn. Video luôn đi thẳng từ CDN, không qua API.' },
        focus: ['viewer', 'cdn'], notes: { handler: null, viewer: ['tải từng đoạn', 'info'], cdn: ['edge gần nhất', 'ok'] },
        flows: [{ on: 'vc' }, { on: 'vc', kind: 'push', back: true, ms: 700 }, { on: 'vc', kind: 'push', back: true, ms: 700 }, { on: 'vc', kind: 'push', back: true, ms: 700 }]
      },
      {
        short: 'DAG', title: 'Bên trong Encode: mô hình DAG', chapter: ['Đào sâu', 'violet'],
        body: '<p>Video thô rất nặng, và mỗi thiết bị đọc một kiểu. Một định dạng gồm <span class="term">container</span> (vỏ: .mp4, .mov) và <span class="term">codec</span> (thuật toán nén: H.264, VP9). Bitrate càng cao, hình càng đẹp, càng tốn mạng.</p><p>Mỗi người đăng muốn xử lý khác (watermark, thumbnail riêng…). Mô tả công việc thành <span class="term">DAG</span> (đồ thị có hướng, không vòng): task chạy nối tiếp hoặc song song theo stage.</p>',
        hide: ['creator', 'viewer', 'trans', 'cdn', 'cq', 'handler', 'api', 'mcache', 'meta'],
        show: ['pre', 'dag', 'rm', 'w1', 'w2', 'w3'], focus: ['dag'],
        notes: { viewer: null, cdn: null, dag: ['stage 1 → stage 2', 'info'], w1: ['360p … 1080p', 'info'] },
        flows: [{ on: 'op', kind: 'write' }, { on: 'pd', kind: 'msg' }, { on: 'dr', kind: 'msg' }, [{ on: 'r1', kind: 'msg' }, { on: 'r2', kind: 'msg' }, { on: 'r3', kind: 'msg' }], { on: 'wo', kind: 'write' }],
        chips: { vid: ['encode song song', 'warn'] }
      },
      {
        short: 'Pipeline', title: 'Ai làm gì trong pipeline encode', chapter: ['Đào sâu', 'violet'],
        body: '<p><b>Preprocessor</b> cắt video theo <span class="term">GOP</span> (nhóm khung hình vài giây, tự phát được), sinh DAG từ cấu hình, cất đoạn cắt vào kho tạm để chạy lại khi lỗi.</p><p><b>DAG scheduler</b> chia đồ thị thành stage. <b>Resource manager</b> giữ ba hàng đợi: task (ưu tiên), worker (độ bận), đang chạy; nó ghép task với worker rảnh nhất. <b>Worker</b> chạy task.</p>',
        show: ['tmp'], focus: ['pre', 'rm'],
        notes: { dag: null, w1: null, pre: ['cắt GOP', 'info'], rm: ['task · worker · running', 'info'], tmp: ['giữ để retry', 'ok'] },
        flows: [{ on: 'op', kind: 'write' }, { on: 'pt', kind: 'write' }, { on: 'pd', kind: 'msg' }, { on: 'dr', kind: 'msg' }, [{ on: 'r1', kind: 'msg' }, { on: 'r2', kind: 'msg' }, { on: 'r3', kind: 'msg' }], { on: 'wo', kind: 'write' }]
      },
      {
        short: 'Tăng tốc', title: 'Upload nhanh hơn: chia nhỏ và đặt gần', chapter: ['Tối ưu', 'green'],
        body: '<p><b>Chia theo GOP ngay ở client</b>: các đoạn gửi song song, đứt mạng thì gửi tiếp đoạn còn thiếu.</p><p><b>Upload center gần người dùng</b>: dùng edge của CDN làm điểm nhận ở mỗi châu lục.</p><p><b>Queue giữa các bước</b>: bước sau không đứng chờ bước trước; có việc trong queue là chạy, nên nhiều video encode cùng lúc.</p>',
        hide: ['pre', 'tmp', 'dag', 'rm', 'w1', 'w2', 'w3'],
        show: ['creator', 'viewer', 'edge', 'trans', 'cdn', 'cq', 'handler', 'api', 'mcache', 'meta'], focus: ['edge', 'cq'],
        linkStyle: { cu: 'hidden', ce: null, ee: null },
        notes: { pre: null, rm: null, tmp: null, creator: ['cắt GOP, gửi song song', 'ok'], edge: ['điểm nhận gần', 'ok'], cq: ['tách các bước', 'info'] },
        flows: [{ on: 'ce', kind: 'write', ms: 520 }, { on: 'ce', kind: 'write', ms: 520 }, { on: 'ce', kind: 'write', ms: 520 }, { on: 'ee', kind: 'write' }, { on: 'ot', kind: 'write' }, { on: 'tq', kind: 'msg' }, { on: 'qh', kind: 'msg' }],
        chips: { vid: ['sẵn sàng', 'good'] }
      },
      {
        short: 'An toàn', title: 'Ai được upload, ai được xem', chapter: ['Tối ưu', 'green'],
        body: '<p><span class="term">Pre-signed URL</span> (URL đã ký, có hạn dùng): client xin API một URL chỉ ghi được vào đúng một chỗ, rồi upload thẳng bằng URL đó.</p><p>Bảo vệ bản quyền, chọn một trong ba: <b>DRM</b> (FairPlay, Widevine, PlayReady), <b>mã hoá AES</b> rồi chỉ giải mã cho người có quyền khi phát, hoặc <b>watermark</b> hiện trên hình.</p>',
        focus: ['api', 'creator'],
        notes: { creator: null, cq: null, edge: ['upload bằng URL', 'info'], api: ['ký URL có hạn', 'ok'] },
        flows: [{ on: 'ca' }, { on: 'ca', kind: 'res', back: true }, { on: 'ce', kind: 'write' }, { on: 'ee', kind: 'write' }]
      },
      {
        short: 'Chi phí', title: 'Cắt tiền CDN theo độ phổ biến', chapter: ['Tối ưu', 'green'],
        body: '<p>Lượt xem có <span class="term">đuôi dài</span>: ít video rất hot, phần lớn gần như không ai xem.</p><ul class="takeaways"><li>Chỉ video hot nằm trên CDN; còn lại phát từ server lưu trữ của mình.</li><li>Video ít xem: giữ ít bản encode, video ngắn thì encode khi có người xem.</li><li>Video chỉ hot ở một vùng thì không phân phối toàn cầu.</li><li>Rất lớn: tự xây CDN, đặt máy trong nhà mạng (ISP).</li></ul>',
        callout: { kind: 'tip', title: 'Trước khi tối ưu', text: 'Phân tích lịch sử lượt xem trước, rồi mới quyết định video nào ở đâu.' },
        focus: ['cdn', 'tstore'], linkStyle: { tv: null },
        notes: { edge: null, api: null, cdn: ['video hot', 'ok'] },
        flows: [[{ on: 'vc' }, { on: 'tv' }], [{ on: 'vc', kind: 'push', back: true }, { on: 'tv', kind: 'push', back: true }]],
        chips: { cdn: ['giảm mạnh', 'good'] }
      },
      {
        short: 'Lỗi', title: 'Lỗi: thử lại được hay dừng hẳn', chapter: ['Lỗi', 'red'],
        body: '<p><b>Lỗi phục hồi được</b> (một đoạn encode hỏng): thử lại vài lần, vẫn hỏng mới báo lỗi. <b>Lỗi không phục hồi</b> (file sai định dạng): dừng mọi task của video, trả mã lỗi.</p><p>Theo từng phần: worker chết thì chạy task trên worker khác; API stateless nên LB chuyển máy; cache có bản sao; DB master chết thì đưa replica lên.</p>',
        focus: ['trans', 'api', 'meta'],
        notes: { cdn: null, trans: ['lỗi đoạn → retry', 'warn'], api: ['stateless', 'ok'], meta: ['replica lên master', 'ok'] },
        flows: [{ on: 'ot', kind: 'write' }, { on: 'tt', kind: 'fail' }, { on: 'tt', kind: 'write' }, { on: 'tq', kind: 'msg' }],
        chips: { vid: ['retry khi lỗi', 'warn'] }
      },
      {
        short: 'Tổng kết', title: 'Một video, hai luồng', chapter: ['Tổng kết', 'ink'],
        body: '<ul class="takeaways"><li>Upload: blob gốc → DAG transcode → output → CDN; metadata đi song song qua API.</li><li>Xem: stream từng đoạn từ edge gần nhất.</li><li>Pre-signed URL, DRM / AES / watermark.</li><li>Đuôi dài quyết định cái gì nằm trên CDN.</li><li>Còn giờ: scale API, shard DB, live stream (độ trễ thấp hơn, xử lý lỗi nhanh hơn), gỡ video vi phạm.</li></ul>',
        callout: { kind: 'next', title: 'Bài sau', text: 'Google Drive: đồng bộ file giữa nhiều máy, chỉ gửi phần thay đổi.' },
        focus: [],
        notes: { trans: null, api: null, meta: null },
        flows: [{ on: 'ce', kind: 'write' }, { on: 'ee', kind: 'write' }, { on: 'ot', kind: 'write' }, { on: 'tt', kind: 'write' }, { on: 'tc', kind: 'write' }, { on: 'vc', kind: 'push', back: true }],
        chips: { vid: ['sẵn sàng', 'good'] }
      }
    ]
  }
})
