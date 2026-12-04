(function () {
  'use strict';
  const t = {
    'Chọn ngôn ngữ':'Choose language','Tủ sách Phan Minh Thông, trang chủ':'Phan Minh Thong book collection, home',
    'Tác giả':'Author','Tủ sách Phan Minh Thông':'Phan Minh Thong Book Collection','Câu chuyện':'Stories','Tủ sách':'Books','Báo chí':'Press','Đọc trích đoạn':'Read an excerpt','Mở menu':'Open menu','Đóng menu':'Close menu','Menu điều hướng':'Navigation menu','Điều hướng chính':'Main navigation',
    'Hồ sơ tác giả':'About the author','Câu chuyện trong sách':'Stories in the book','Nội dung sách':'Inside the book','Gia tài 5 tác phẩm':'The five-book collection','Dấu ấn truyền thông':'In the press','Trang chi tiết sách mới':'Latest book details','Đặt sách ngay (COD)':'Order now (cash on delivery)',
    'Ấn phẩm thứ 5 · Phan Minh Thông':'Book five · Phan Minh Thong','Việt Nam & thế giới · 2026':'Vietnam & the World · 2026','Việt Nam & Thế giới':'Vietnam & the World','23 câu chuyện kinh doanh & cuộc sống':'23 stories of business & life','Việt Nam':'Vietnam','& thế giới':'& the World',
    'Chuyện thương trường quốc tế, nông sản Việt, văn hóa và con người qua góc nhìn của Phan Minh Thông.':'Stories of global business, Vietnamese agriculture, culture and people, told through Phan Minh Thong’s perspective.',
    'Khám phá 23 câu chuyện':'Explore the 23 stories','Xem trọn bộ 5 cuốn':'View all five books','Nông sản Việt Nam':'Vietnamese agriculture','Thương trường quốc tế':'Global business','Đi, nhìn và ngẫm':'Travel, observe, reflect','Quả cà phê chín trên cành':'Ripe coffee cherries on the branch','Tàu hàng tại cảng quốc tế':'Cargo ship at an international port','Ghi chép chuyến đi bên bản đồ':'Travel notes beside a map','Tàu hàng tại cảng, gợi câu chuyện xuất khẩu cà phê':'Cargo ship at a port, echoing the coffee export story','Vùng trồng cà phê, minh họa chuyến đi tìm hiểu sản xuất nông sản':'Coffee-growing region, illustrating a journey to learn about agricultural production','Ghi chép bên bản đồ thế giới, gợi những quan sát trong chuyến đi':'Notes beside a world map, recalling observations from the journey','Cây cà phê giữa vùng trồng':'Coffee plants in a growing region','Ảnh minh họa · Unsplash':'Illustrative images · Unsplash','01 — Thương trường':'01 — Business','02 — Đi và nhìn':'02 — Travel & perspective','03 — Con người':'03 — People','Phan Minh Thông · Tác giả':'Phan Minh Thong · Author',
    '01 / CHỌN MỘT CÂU CHUYỆN':'01 / CHOOSE A STORY','01 / BA CÂU CHUYỆN TIÊU BIỂU':'01 / THREE FEATURED STORIES','Những câu chuyện':'Stories','trong sách.':'inside the book.','Trích từ ấn phẩm đang được giới thiệu':'Selected stories from the featured book','Đọc thêm về cuốn sách':'Explore the featured book','Thương trường.':'Business.','Đi và nhìn.':'Travel & perspective.','Chảo lửa':'The coffee','cà phê':'trade','01 / Thương trường':'01 / Business','Ảnh: Umair Ali Asad / Unsplash':'Photo: Umair Ali Asad / Unsplash',
    'Từ hợp đồng 140 container đến rủi ro thị trường, dòng tiền và đối tác quốc tế.':'From a 140-container contract to market risks, cash flow and international partners.',
    '02 / Brazil':'02 / Brazil','Một chuyến đi':'A journey','tìm lời giải':'in search of answers','Ảnh minh họa: Unsplash':'Illustrative image: Unsplash',
    'Một câu hỏi về hồ tiêu dẫn đến những quan sát về công nghệ, nhân lực và cách tổ chức sản xuất.':'A question about pepper leads to observations on technology, people and how production is organized.',
    '03 / Văn hóa':'03 / Culture','và ngẫm':'and reflect','Ảnh: Romain B / Unsplash':'Photo: Romain B / Unsplash','Từ Brazil đến Dubai, những chuyến đi mở ra góc nhìn về thị trường, văn hóa và con người.':'From Brazil to Dubai, each journey offers a view of markets, cultures and people.',
    'Trích từ 23 câu chuyện trong ấn phẩm thứ năm':'An excerpt from the 23 stories in book five','Ấn phẩm thứ năm · 2026':'Fifth book · 2026','Chuyện kinh doanh & cuộc sống':'Business & life stories','Chuyện kinh doanh':'Business','& cuộc sống':'& life stories','CHUYỆN KINH DOANH & CUỘC SỐNG':'BUSINESS & LIFE STORIES','23 câu chuyện thương trường quốc tế, nông sản Việt và con người — ghi lại từ hơn hai thập kỷ giao thương toàn cầu.':'23 stories of global trade, Vietnamese agriculture and people — chronicled over two decades of international commerce.','Khám phá cuốn sách':'Discover the book','Đọc 3 câu chuyện':'Read 3 stories','Đọc câu chuyện':'Read the story',
    '02 / BÊN TRONG ẤN PHẨM':'02 / INSIDE THE BOOK','02 / GÓC NHÌN XUYÊN SUỐT':'02 / A POINT OF VIEW','Góc nhìn xuyên suốt':'A point of view','GÓC NHÌN XUYÊN SUỐT':'A POINT OF VIEW','Gửi bạn đọc':'A note to you','Từ cuốn sách đang được giới thiệu':'From the featured book','Lời nhắn từ tác giả':'A note from the author','LỜI NHẮN TỪ TÁC GIẢ':'A NOTE FROM THE AUTHOR','“Thương trường không chỉ có những con số. Đằng sau mỗi container hàng xuất khẩu là văn hóa, lòng tự trọng và những câu chuyện con người.”':'“Business is more than numbers. Behind every export container are culture, integrity and human stories.”','câu chuyện.':'stories.','5 phần nội dung.':'5 sections.','Từ thương trường quốc tế đến văn hóa, con người và những điều bình dị.':'From global business to culture, people and the details of everyday life.',
    'Thương trường':'Business','Xuất khẩu, cà phê, quản trị đội ngũ và những bài học từ rủi ro.':'Exports, coffee, team leadership and lessons learned from risk.','Đi và nhìn':'Travel & perspective','Thị trường, văn hóa và con người qua những chuyến đi.':'Markets, cultures and people encountered along the way.',
    'Con người và đời sống':'People & everyday life','Gia đình, đồng nghiệp và những điều bình dị phía sau công việc.':'Family, colleagues and everyday moments behind the work.',
    'Một góc nhìn từ bên trong':'A view from the inside','Từ nông sản Việt':'From Vietnamese agriculture','ra thương trường thế giới':'to the global marketplace','Những câu chuyện về xuất khẩu, vùng nguyên liệu và con người phía sau mỗi chuyến hàng.':'Stories of exports, growing regions and the people behind each shipment.',
    '03 / TỦ SÁCH':'03 / THE COLLECTION','Các tác phẩm tiền nhiệm':'Earlier works','& trọn bộ 5 cuốn':'& the complete five-book set','4 TÁC PHẨM ĐÃ XUẤT BẢN':'4 PUBLISHED WORKS','01 BỘ SƯU TẬP ĐỦ BỘ':'01 COMPLETE SET','Bốn tác phẩm trước':'Four earlier books','& combo trọn bộ':'& the complete set','4 cuốn đã xuất bản':'4 books published','1 combo đủ bộ':'1 complete set',
    'Ảnh minh họa':'Illustrative image','Boxset 5 cuốn • Combo -20%':'Five-book set • Save 20%','BỘ SƯU TẬP · 5 CUỐN · ƯU ĐÃI 20%':'THE COLLECTION · 5 BOOKS · SAVE 20%','TRỌN BỘ 5 TÁC PHẨM':'THE COMPLETE FIVE-BOOK SET','Trọn bộ 5 tác phẩm':'Complete set of five books','Năm tác phẩm, hộp quà và lựa chọn xin chữ ký tác giả.':'Five books, a gift box and an optional author signature.','Trọn bộ tác phẩm':'The complete collection','Năm cuốn sách trong một bộ sưu tập, kèm hộp quà và lựa chọn xin chữ ký tác giả.':'Five books in one collection, with a gift box and the option to request an author signature.','Giá trọn bộ':'Set price','Đặt trọn bộ':'Order the set','Tủ Sách Doanh Nhân Phan Minh Thông':'Phan Minh Thong’s Business Book Collection','Việt Nam & Thế giới: Chuyện kinh doanh & Cuộc sống':'Vietnam & the World: Business & Life Stories','Nông sản Việt Nam & Thế giới: Những câu chuyện kinh doanh':'Vietnamese Agriculture & the World: Business Stories','Tác phẩm thứ 4: Bản lĩnh thương trường toàn cầu':'Book Four: Global Business Leadership','Combo Tủ Sách Doanh Nhân Phan Minh Thông (Trọn bộ 5 cuốn)':'Phan Minh Thong Business Book Collection (Complete five-book set)',
    'Nông sản Việt Nam & Thế giới':'Vietnamese Agriculture & the World','Vượt lên, những con đường kinh doanh':'Rising Up: Paths of Business','Bản lĩnh thương trường toàn cầu':'Global Business Leadership','Sáng tạo không giới hạn trong kinh doanh':'Unlimited Creativity in Business','Combo trọn bộ 5 cuốn & Hộp quà':'Complete five-book set & gift box','Đặt COD':'Order · COD','Đặt Combo':'Order the set',
    '04 / VỀ TÁC GIẢ':'04 / THE AUTHOR','Chủ tịch Phúc Sinh Group':'Chairman of Phuc Sinh Group','Viết từ trải nghiệm điều hành doanh nghiệp, xuất khẩu nông sản và những chuyến đi quốc tế.':'Writing from experience in business leadership, agricultural exports and international travel.',
    '05 / BÁO CHÍ':'05 / IN THE PRESS','Báo chí đưa tin':'In the press','Góc nhìn về bộ sách.':'Perspectives on the collection.','Xem tất cả bài viết':'View all articles','Đọc bài viết':'Read article','Văn hóa Doanh nhân':'Entrepreneur Culture','Báo Điện tử Chính Phủ':'Government News Portal','Ra mắt cuốn sách thứ 5 tại Đường sách Nguyễn Văn Bình':'Launching the fifth book at Nguyen Van Binh Book Street','Góc nhìn đa chiều về kinh doanh quốc tế tại buổi ra mắt sách.':'Multidimensional perspectives on global business at the book launch.','Cảm nhận sau trang sách':'Reader reflections','Tiếng nói độc giả.':'Reader voices.','Góc nhìn':'Perspectives','về cuốn sách':'on the book','Văn hóa Doanh nhân · 26/11/2026':'Entrepreneur Culture · 26 Nov 2026','Điều đọng lại sau cuốn sách thứ năm của Phan Minh Thông':'What remains after Phan Minh Thong’s fifth book','Bài viết điểm qua 23 câu chuyện về thương trường quốc tế, văn hóa, con người và cuộc sống.':'The article looks at 23 stories of global business, culture, people and life.','Đọc bài trên Văn hóa Doanh nhân':'Read the article at Entrepreneur Culture',
    '06 / TIẾP TỤC KHÁM PHÁ':'06 / KEEP EXPLORING','Năm cuốn sách.':'Five books.','Một hành trình.':'One journey.','Chọn ấn phẩm mới nhất hoặc xem lại toàn bộ tủ sách của Phan Minh Thông.':'Discover the latest book or explore Phan Minh Thong’s complete collection.','Khám phá ấn phẩm thứ 5':'Discover book five','Xem tủ sách':'View the collection',
    'Sách của doanh nhân, tác giả Phan Minh Thông.':'Books by entrepreneur and author Phan Minh Thong.','Đặt hàng & hỗ trợ':'Orders & support','Thanh toán COD':'Cash on delivery','Mở hộp kiểm tra sách trước khi trả tiền.':'Open the package and check the books before paying.',
    'Đổi trả':'Returns','Liên hệ hỗ trợ nếu sách bị lỗi khi nhận.':'Contact support if a book arrives damaged.','Quà tặng doanh nghiệp':'Corporate gifts','Ghi chú số lượng và yêu cầu chữ ký khi đặt.':'Add quantities and signing requests to your order notes.',
    'Tủ sách doanh nhân':'Business book collection','Năm ấn phẩm ghi lại hành trình đưa nông sản Việt Nam ra thương trường quốc tế.':'Five books chronicling the journey of bringing Vietnamese agriculture to global markets.','Nhận tin ra mắt sách mới':'Get news about new releases','Email nhận tin sách mới':'Email for book news','Nhập email của bạn...':'Enter your email...','Email của bạn...':'Your email...','Đăng ký':'Subscribe','Chỉ gửi thông báo khi có ấn phẩm mới hoặc sự kiện ra mắt sách.':'Notifications are sent only for new releases or book launch events.','Đây là bản demo; email chưa được gửi.':'This is a demo; your email has not been sent.','Liên hệ & hỗ trợ':'Contact & support','Kênh chính thức':'Official channels','Kênh chính thức:':'Official channels:','Hướng dẫn tìm mua ấn phẩm chính hãng.':'Guidance on finding authentic editions.','Chữ ký tác giả':'Author signature','Chữ ký tác giả:':'Author signature:','Hỗ trợ đăng ký đề tên riêng theo yêu cầu.':'Support for personalized dedication requests.','Quà tặng doanh nghiệp:':'Corporate gifting:','Tư vấn số lượng lớn & đóng hộp đồng bộ.':'Bulk inquiries & coordinated gift boxing.','Mở biểu mẫu tư vấn':'Open consultation form','Về đầu trang':'Back to top','Boxset 5 cuốn':'Five-book set','Báo chí':'Press','Về ấn phẩm: Việt Nam & Thế giới':'On: Vietnam & the World','Về ấn phẩm: Nông sản Việt Nam & Thế giới':'On: Vietnamese Agriculture & the World','Tủ Sách Phan Minh Thông.':'Phan Minh Thong Book Collection.','© 2026 Tủ Sách Phan Minh Thông.':'© 2026 Phan Minh Thong Book Collection.','Tác phẩm & Câu chuyện · Phan Minh Thông':'Works & Stories · Phan Minh Thong',
    'Đóng khung đặt hàng':'Close order panel','Đặt sách nhanh (COD)':'Quick order (cash on delivery)','Hoàn tất trong 15 giây • Không cần tạo tài khoản':'Complete in 15 seconds • No account needed','Bìa mềm tiêu chuẩn':'Standard paperback','Bìa mềm (Có bản tiếng Anh London)':'Paperback (English edition available in London)','Bìa mềm tái bản':'Paperback reprint','Hộp quà Doanh nhân + Chữ ký tác giả':'Business gift box + author signature','Số lượng':'Quantity','Giảm số lượng':'Decrease quantity','Tăng số lượng':'Increase quantity',
    'Mua kèm sách khác của tác giả':'Add another book by the author','Họ và tên *':'Full name *','Số điện thoại *':'Phone number *','Địa chỉ nhận sách *':'Shipping address *','Số nhà, đường, phường/xã, quận/huyện, tỉnh/TP':'Street address, district, city, country','Ghi chú (Xin chữ ký đề tên / Quà tặng DN)':'Notes (personalized signature / corporate gift)','VD: Ký tặng anh Nam...':'E.g. Please sign for Nam...',
    'Thanh toán khi nhận hàng (COD):':'Cash on delivery (COD):','Được mở hộp kiểm tra sách trước khi trả tiền.':'You may open and check the books before paying.','Tổng thanh toán (COD)':'Total (cash on delivery)','Xác nhận đặt sách (COD)':'Confirm order (cash on delivery)','Vui lòng điền đầy đủ Họ tên, Số điện thoại hợp lệ và Địa chỉ nhận sách.':'Please enter your name, a valid phone number and shipping address.','Đơn từ 300.000 đ — Miễn phí giao hàng toàn quốc':'Orders over VND 300,000 — Free nationwide shipping','Bản demo':'Demo','Bản demo chưa gửi đơn':'Demo only — order not submitted','Đây là bản demo giao diện; đơn hàng chưa được gửi hoặc lưu.':'This is a UI demo; no order has been submitted or saved.','Tiếp tục xem sách':'Continue browsing'
  };
  const textRecords = new Map();
  const attrRecords = [];
  const buttons = [...document.querySelectorAll('[data-language]')];
  let language = 'vi';

  function dynamicTranslation(value) {
    const amount = value.match(/^([0-9.]+) đ([ \u2022]*)$/);
    if (amount) return 'VND ' + amount[1].replace(/\./g, ',') + amount[2];
    const shipping = value.match(/^Mua thêm (.+) để được miễn phí vận chuyển$/);
    if (shipping) return 'Add ' + shipping[1] + ' to qualify for free shipping';
    const search = value.match(/^Không tìm thấy sách hoặc bài viết phù hợp với "(.+)"\.$/);
    if (search) return 'No books or articles match "' + search[1] + '".';
    return '';
  }
  function processText(node) {
    if (node.nodeType === 3) {
      if (!node.parentElement || node.parentElement.closest('script,style')) return;
      if (!textRecords.has(node)) textRecords.set(node, node.data);
      const original = textRecords.get(node);
      if (language === 'vi') node.data = original;
      else {
        const word = original.trim();
        const translated = t[word] || dynamicTranslation(word);
        if (translated) node.data = original.replace(word, translated);
      }
      return;
    }
    if (!node.querySelectorAll) return;
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = walker.nextNode())) processText(textNode);
  }

  function processAttributes(root) {
    const elements = [];
    if (root.nodeType === 1) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll('[aria-label],[placeholder],img[alt]'));
    elements.forEach((el) => ['aria-label','placeholder','alt'].forEach((attr) => {
      if (!el.hasAttribute(attr)) return;
      let record = attrRecords.find((item) => item.el === el && item.attr === attr);
      if (!record) { record = {el, attr, original: el.getAttribute(attr)}; attrRecords.push(record); }
      const original = record.original;
      el.setAttribute(attr, language === 'en' ? (t[original] || original) : original);
    }));
  }

  function applyLanguage(next) {
    language = next === 'en' ? 'en' : 'vi';
    document.documentElement.lang = language;
    document.title = language === 'en' ? 'Vietnam & the World — Phan Minh Thong' : 'Việt Nam & Thế giới — Phan Minh Thông';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = language === 'en' ? 'Book five by Phan Minh Thong: 23 stories of global business, culture and everyday life.' : 'Ấn phẩm thứ năm của Phan Minh Thông: 23 câu chuyện về kinh doanh quốc tế, văn hóa và cuộc sống.';
    textRecords.forEach((_, node) => processText(node));
    attrRecords.forEach((record) => record.el.setAttribute(record.attr, language === 'en' ? (t[record.original] || record.original) : record.original));
    buttons.forEach((button) => {
      const active = button.dataset.language === language;
      const isTransparent = Boolean(button.closest('[data-transparent="true"]'));
      button.setAttribute('aria-pressed', String(active));
      if (isTransparent) {
        button.classList.toggle('text-white', active);
        button.classList.toggle('underline', active);
        button.classList.toggle('underline-offset-4', active);
        button.classList.toggle('text-white/55', !active);
      } else {
        button.classList.toggle('bg-stone-900', active);
        button.classList.toggle('text-white', active);
        button.classList.toggle('text-stone-500', !active);
        button.classList.toggle('text-stone-900', !active);
      }
    });
    try { localStorage.setItem('book-site-language', language); } catch (_) {}
  }

  buttons.forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.language)));
  processText(document.body);
  processAttributes(document.body);
  let initial = 'vi';
  try { initial = localStorage.getItem('book-site-language') || 'vi'; } catch (_) {}
  applyLanguage(initial);

  new MutationObserver((changes) => changes.forEach((change) => change.addedNodes.forEach((node) => {
    processText(node);
    processAttributes(node);
  }))).observe(document.body, {childList: true, subtree: true});
})();