/**
 * Author Book Storefront & Landing Pages — Prototype Vanilla JS
 * Strictly follows docs/project.md, docs/design.md, docs/components.md
 */

(function () {
  'use strict';

  const CATALOG = [
    {
      id: 'book-5',
      title: 'Việt Nam & Thế giới: Chuyện kinh doanh & Cuộc sống',
      type: 'single',
      collection: 'kinh-doanh-cuoc-song',
      price: 195000,
      originalPrice: 230000,
      edition: 'Bìa mềm tiêu chuẩn',
      url: 'book-detail.html?preset=editorial&book=book-5',
      author: 'Phan Minh Thông',
      featuredOnHome: true,
      featuredStories: [
        {
          category: 'Thương trường',
          title: 'Chảo lửa cà phê',
          excerpt: 'Từ hợp đồng 140 container đến rủi ro thị trường, dòng tiền và đối tác quốc tế.',
          image: 'https://images.unsplash.com/photo-1605170512248-d03f7f10b168?auto=format&fit=crop&w=1200&q=85',
          alt: 'Hạt cà phê rang, gợi câu chuyện thương trường cà phê',
          credit: 'Ảnh minh họa: Unsplash',
          readingParagraphs: [
            'Những hợp đồng lớn chưa bao giờ chỉ là chuyện chốt giá trên màn hình. Khi 140 container hàng bắt đầu vào guồng, chỉ một nhịp chậm của thị trường hay biến động tỷ giá cũng đủ thử thách toàn bộ dòng tiền doanh nghiệp.',
            'Điều giữ chúng tôi đứng vững qua những giai đoạn căng thẳng nhất không phải là sự may mắn, mà là kỷ luật giữ cam kết với nông dân đầu nguồn và sự minh bạch tuyệt đối với đối tác quốc tế.',
            'Thương trường luôn có những “chảo lửa” như thế — nơi bản lĩnh người đứng đầu được đo bằng khả năng giữ bình tĩnh và tìm lối ra công bằng cho tất cả các bên.'
          ]
        },
        {
          category: 'Brazil',
          title: 'Một chuyến đi Brazil',
          excerpt: 'Một câu hỏi về hồ tiêu dẫn đến những quan sát về công nghệ, nhân lực và cách tổ chức sản xuất tại Brazil.',
          image: 'https://images.unsplash.com/photo-1762686852371-763b689910b2?auto=format&fit=crop&w=1400&q=85',
          alt: 'Vùng trồng cà phê, minh họa chuyến đi tìm hiểu sản xuất nông sản tại Brazil',
          credit: 'Ảnh minh họa: Unsplash',
          readingParagraphs: [
            'Có những câu hỏi không thể trả lời bằng báo cáo trên bàn làm việc. Muốn hiểu vì sao một vùng nguyên liệu ở nửa kia bán cầu có thể giữ giá ổn định suốt nhiều năm, bạn buộc phải tự mình bay đến tận nông trại.',
            'Giữa những cánh đồng bạt ngàn ở Brazil, điều khiến tôi suy nghĩ nhiều nhất không chỉ là máy móc hiện đại, mà là cách họ tổ chức đội ngũ kỹ sư nông nghiệp gắn bó trực tiếp với từng vụ mùa.',
            'Chuyến đi Brazil luôn mang về một lời giải rõ ràng: nông sản Việt muốn đi xa thì phải bắt đầu từ chuẩn mực chế biến và sự tôn trọng dành cho người làm ra hạt nông sản.'
          ]
        },
        {
          category: 'Thị trường',
          title: 'Đánh thức sức mua trong nước',
          excerpt: 'Đưa chuẩn mực nông sản xuất khẩu trở về phục vụ người tiêu dùng Việt Nam bằng chất lượng thật.',
          image: 'https://images.unsplash.com/photo-1696457848488-996dfec987e9?auto=format&fit=crop&w=1200&q=85',
          alt: 'Không gian thưởng thức cà phê, gợi câu chuyện đánh thức sức mua trong nước',
          credit: 'Ảnh minh họa: Unsplash',
          readingParagraphs: [
            'Nhiều năm đưa cà phê và hồ tiêu Việt đi khắp thế giới, tôi nhận ra một nghịch lý: người tiêu dùng trong nước xứng đáng được thưởng thức những sản phẩm đạt chuẩn quốc tế ngay trên chính quê hương mình.',
            'Đánh thức sức mua trong nước không bắt đầu từ khẩu hiệu, mà từ việc minh bạch nguồn gốc, giữ nguyên chất lượng xuất khẩu và kể đúng câu chuyện lao động phía sau từng gói sản phẩm.',
            'Khi khách hàng nội địa tin tưởng vào giá trị thật của thương hiệu Việt, thị trường trong nước sẽ trở thành điểm tựa bền vững song hành cùng xuất khẩu.'
          ]
        }
      ],
      editorialQuote: '“Thương trường không chỉ có những con số. Đằng sau mỗi container hàng xuất khẩu là văn hóa, lòng tự trọng và những câu chuyện con người.”'
    },
    {
      id: 'book-3',
      title: 'Nông sản Việt Nam & Thế giới: Những câu chuyện kinh doanh',
      type: 'single',
      collection: 'nong-san-xnk',
      price: 185000,
      originalPrice: 210000,
      edition: 'Bìa mềm tiêu chuẩn',
      url: 'book-detail.html?preset=visual&book=book-3',
      author: 'Phan Minh Thông'
    },
    {
      id: 'book-2',
      title: 'Vượt lên, những con đường kinh doanh',
      type: 'single',
      collection: 'quan-tri',
      price: 168000,
      originalPrice: 190000,
      edition: 'Bìa mềm (Có bản tiếng Anh London)',
      url: 'book-detail.html?preset=modern&book=book-2',
      author: 'Phan Minh Thông'
    },
    {
      id: 'book-4',
      title: 'Overcoming Business Journeys: A collection of stories and separate notes',
      type: 'single',
      collection: 'quan-tri',
      price: 175000,
      originalPrice: 175000,
      edition: 'Ấn bản tiếng Anh · Novum Publishing (London)',
      url: 'book-detail.html?preset=modern&book=book-4',
      author: 'Phan Minh Thông'
    },
    {
      id: 'book-1',
      title: 'Sáng tạo không giới hạn trong kinh doanh',
      type: 'single',
      collection: 'quan-tri',
      price: 155000,
      originalPrice: 175000,
      edition: 'Bìa mềm tái bản',
      url: 'book-detail.html?preset=editorial&book=book-1',
      author: 'Phan Minh Thông'
    },
    {
      id: 'combo-all',
      title: 'Combo Tủ Sách Doanh Nhân Phan Minh Thông (Trọn bộ 5 cuốn)',
      type: 'combo',
      collection: 'combo',
      price: 699000,
      originalPrice: 878000,
      edition: 'Hộp quà Doanh nhân + Chữ ký tác giả',
      url: 'book-detail.html?preset=editorial&book=combo-all',
      author: 'Phan Minh Thông'
    }
  ];

  const NEWS = [
    { title: 'Doanh nhân Phan Minh Thông ra mắt cuốn sách thứ 5 tại Đường sách Nguyễn Văn Bình', url: '#tin-tuc', date: '26/11/2026' },
    { title: 'Hành trình đưa "Overcoming Business Journeys" phát hành tại London & Amazon toàn cầu', url: '#tin-tuc', date: '14/10/2026' },
    { title: 'Nông sản Việt Nam & Thế giới: Khi "Vua tiêu" kể chuyện thương trường và nghệ thuật', url: '#tin-tuc', date: '18/01/2025' }
  ];

  function formatVND(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
  }

  function toggleBodyScroll(lock) {
    if (lock) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      if (scrollbarWidth > 0) document.body.style.paddingRight = scrollbarWidth + 'px';
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
      document.body.style.paddingRight = '';
    }
  }

  function initDynamicBookRoute() {
    const bookId = new URLSearchParams(window.location.search).get('book');
    if (!bookId || bookId === 'book-5') return;

    const item = CATALOG.find((book) => book.id === bookId);
    const originalMain = document.querySelector('main[data-original-book-detail]');
    if (!item || !originalMain) return;

    const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));

    const BOOK_DETAILS = {
      'book-1': {
        cover: 'images/Bia%20Sach%201.jpg',
        officialUrl: 'https://kcoffee.vn/sach/sang-tao-khong-gioi-han-trong-kinh-doanh/',
        spineColor: '#F5CE00',
        backColor: '#C7A600',
        spineDarkText: true,
        spineText: 'Sáng tạo không giới hạn · 2017',
        badge: '2017 • NXB Tổng Hợp TP.HCM',
        subtitle: 'Những bài học thực tế về tư duy sáng tạo, tinh thần khởi nghiệp và cách nhìn ra cơ hội kinh doanh từ những trải nghiệm đời thường của “Vua xuất khẩu nông sản Việt Nam”.',
        stats: [
          { value: '2017', label: 'Tác phẩm đầu tay' },
          { value: '20+', label: 'Năm thương trường' },
          { value: '80+', label: 'Quốc gia xuất khẩu' }
        ],
        audiences: [
          { tag: '01 / Khởi nghiệp', title: 'Người trẻ bắt đầu kinh doanh', desc: 'Tư duy tìm ngách thị trường, biến áp lực thành động lực và bài học vượt qua những năm tháng khởi sự nhiều bỡ ngỡ.' },
          { tag: '02 / Đổi mới', title: 'Quản lý tìm hướng đi mới', desc: 'Cách phá bỏ lối mòn trong vận hành doanh nghiệp và đặt câu hỏi đúng để tạo ra giá trị khác biệt.' },
          { tag: '03 / Truyền cảm hứng', title: 'Độc giả yêu văn hóa doanh nhân', desc: 'Những câu chuyện gần gũi, lạc quan và chân thành về hành trình gây dựng sự nghiệp từ hai bàn tay trắng.' }
        ],
        chaptersEyebrow: 'Nội dung trọng tâm',
        chaptersSubtitle: 'Những ghi chép đầu tiên đặt nền móng cho chuỗi 5 tác phẩm về kinh doanh và cuộc sống.',
        quote: '“Sáng tạo không phải điều gì xa vời; nó bắt đầu từ việc bạn dám làm khác đi một chút và không ngừng học hỏi mỗi ngày.”',
        chapters: [
          { title: 'Chương 1: Khởi đầu từ những điều nhỏ nhất', label: 'Đọc thử', preview: true },
          { title: 'Phần I: Tư duy khác biệt khi bước ra thị trường', label: 'Phần I' },
          { title: 'Phần II: Nghệ thuật tìm cơ hội trong nghịch cảnh', label: 'Phần II' },
          { title: 'Phần III: Giữ lửa đam mê và trách nhiệm với cộng đồng', label: 'Phần III' }
        ],
        previewTitle: 'Chương 1: Khởi đầu từ những điều nhỏ nhất',
        previewParagraphs: [
          'Nhiều người nghĩ sáng tạo phải là một phát minh vĩ đại làm thay đổi cả thế giới. Nhưng với người làm kinh doanh thực tế, sáng tạo đôi khi chỉ là cách bạn giải quyết một bài toán giao hàng nhanh hơn, minh bạch hơn và tử tế hơn với khách hàng.',
          'Những năm đầu lập nghiệp, thiếu vốn và thiếu kinh nghiệm buộc chúng tôi phải quan sát thật kỹ từng chi tiết nhỏ nhất trên thương trường. Chính sự tò mò không ngừng nghỉ ấy đã mở ra những cánh cửa không ngờ tới.',
          '(Hết trích đoạn đọc thử. Đặt sách bản in để đọc trọn vẹn tác phẩm đầu tay của Phan Minh Thông.)'
        ],
        stories: [
          {
            category: 'Khởi nghiệp',
            title: 'Khởi đầu từ những điều nhỏ nhất',
            image: 'https://images.unsplash.com/photo-1696457848488-996dfec987e9?auto=format&fit=crop&w=1200&q=85',
            alt: 'Không gian đọc sách và suy ngẫm về tư duy sáng tạo',
            credit: 'Ảnh minh họa: Unsplash',
            readingParagraphs: [
              'Nhiều người nghĩ sáng tạo phải là một phát minh vĩ đại làm thay đổi cả thế giới. Nhưng với người làm kinh doanh thực tế, sáng tạo đôi khi chỉ là cách bạn giải quyết một bài toán giao hàng nhanh hơn, minh bạch hơn và tử tế hơn với khách hàng.',
              'Những năm đầu lập nghiệp, thiếu vốn và thiếu kinh nghiệm buộc chúng tôi phải quan sát thật kỹ từng chi tiết nhỏ nhất trên thương trường. Chính sự tò mò không ngừng nghỉ ấy đã mở ra những cánh cửa không ngờ tới.',
              'Mỗi lần vấp ngã không phải dấu chấm hết, mà là một dữ liệu thực tế giúp doanh nghiệp điều chỉnh hướng đi chính xác hơn cho chặng đường dài.'
            ]
          },
          {
            category: 'Sáng tạo',
            title: 'Dám làm khác đi một chút',
            image: 'https://images.unsplash.com/photo-1727721361159-93adc6ddd89d?auto=format&fit=crop&w=1200&q=85',
            alt: 'Ghi chép ý tưởng kinh doanh bên bản đồ thế giới',
            credit: 'Ảnh minh họa: Unsplash',
            readingParagraphs: [
              'Trong một thị trường quen thuộc, ai cũng làm theo cùng một cách cũ kỹ vì cảm thấy an toàn. Nhưng cơ hội lớn nhất lại thường nằm ngay ở chỗ mà số đông ngại thay đổi.',
              'Khi biết đặt câu hỏi “tại sao không thử một quy trình minh bạch hơn, gần nông dân hơn”, chúng tôi dần tạo dựng được lợi thế cạnh tranh không dễ sao chép.'
            ]
          }
        ],
        editions: [
          { label: 'Bìa mềm tái bản', price: 155000, spec: 'Giấy ngà chống lóa • Tặng kèm bookmark' },
          { label: 'Bản Chữ Ký Tác Giả', price: 195000, spec: 'Chữ ký tay trực tiếp của tác giả Phan Minh Thông' },
          { label: 'Bản Quà Tặng Doanh Nhân', price: 245000, spec: 'Hộp quà lịch sự, thiệp chúc & chữ ký đề tên riêng' }
        ]
      },
      'book-2': {
        cover: 'images/Bia%20Sach%202.jpg',
        officialUrl: 'https://kcoffee.vn/sach/vuot-len-nhung-con-duong-kinh-doanh/',
        spineColor: '#6ABBE0',
        backColor: '#4A94B8',
        spineDarkText: true,
        spineText: 'Vượt lên, những con đường · 2020',
        badge: '2020 • BizBooks & NXB Hồng Đức',
        subtitle: 'Hành trình vượt qua những giai đoạn khắc nghiệt của thị trường toàn cầu, biến khủng hoảng thành phép thử bản lĩnh và xây dựng niềm tin bền vững với đối tác quốc tế.',
        stats: [
          { value: '2020', label: 'Năm phát hành' },
          { value: '20+', label: 'Năm thương trường' },
          { value: '80+', label: 'Quốc gia đối tác' }
        ],
        audiences: [
          { tag: '01 / Vượt bão', title: 'Doanh nghiệp trước biến động', desc: 'Kinh nghiệm giữ vững dòng tiền, ổn định tâm lý đội ngũ và tìm đường xuất khẩu giữa bối cảnh thị trường đảo chiều.' },
          { tag: '02 / Bền bỉ', title: 'Nhà quản lý điều hành', desc: 'Cách giữ chuẩn mực chất lượng và lời hứa giao hàng khi mọi thứ xung quanh đều đầy rẫy bất trắc.' },
          { tag: '03 / Tầm nhìn', title: 'Độc giả quan tâm kinh tế', desc: 'Góc nhìn chân thực từ người chèo lái doanh nghiệp xuất khẩu nông sản hàng đầu qua nhiều chu kỳ khủng hoảng.' }
        ],
        chaptersEyebrow: 'Những con đường vượt khó',
        chaptersSubtitle: 'Viết giữa tâm dịch và những chuyển dịch lớn của chuỗi cung ứng toàn cầu.',
        quote: '“Khó khăn luôn là phép thử công bằng nhất: ai giữ được chữ tín và sự bình tĩnh, người đó sẽ bước tiếp xa hơn.”',
        chapters: [
          { title: 'Chương 1: Khi thị trường bất ngờ đóng cửa', label: 'Đọc thử', preview: true },
          { title: 'Phần I: Giữ nhịp sản xuất và chuỗi cung ứng nông sản', label: 'Phần I' },
          { title: 'Phần II: Đàm phán trong thế khó cùng đối tác châu Âu', label: 'Phần II' },
          { title: 'Phần III: Vượt lên để trưởng thành cùng đội ngũ', label: 'Phần III' }
        ],
        previewTitle: 'Chương 1: Khi thị trường bất ngờ đóng cửa',
        previewParagraphs: [
          'Có những buổi sáng mở màn hình ra, cả bản đồ vận tải biển như đứng khựng lại. Hàng trăm hợp đồng đang chạy, nguyên liệu vẫn thu mua đều đặn từ nông trại, nhưng không ai dám chắc chuyến tàu kế tiếp sẽ cập cảng vào ngày nào.',
          'Chính trong những thời khắc tưởng chừng bế tắc ấy, bài học lớn nhất của người đứng đầu không phải là tránh né rủi ro, mà là đối diện thẳng thắn, chia sẻ minh bạch với từng đối tác và không bao giờ bỏ mặc người nông dân phía sau.',
          '(Hết trích đoạn đọc thử. Đặt sách bản in để đọc trọn vẹn “Vượt lên, những con đường kinh doanh”.)'
        ],
        stories: [
          {
            category: 'Vượt khó',
            title: 'Khi thị trường bất ngờ đóng cửa',
            image: 'https://images.unsplash.com/photo-1761157993779-c433f6d4d350?auto=format&fit=crop&w=1200&q=85',
            alt: 'Tàu hàng tại cảng trong chuỗi cung ứng toàn cầu',
            credit: 'Ảnh minh họa: Unsplash',
            readingParagraphs: [
              'Có những buổi sáng mở màn hình ra, cả bản đồ vận tải biển như đứng khựng lại. Hàng trăm hợp đồng đang chạy, nguyên liệu vẫn thu mua đều đặn từ nông trại, nhưng không ai dám chắc chuyến tàu kế tiếp sẽ cập cảng vào ngày nào.',
              'Chính trong những thời khắc tưởng chừng bế tắc ấy, bài học lớn nhất của người đứng đầu không phải là tránh né rủi ro, mà là đối diện thẳng thắn, chia sẻ minh bạch với từng đối tác và không bao giờ bỏ mặc người nông dân phía sau.',
              'Khi giữ được chữ tín trong lúc khó khăn nhất, đối tác sẽ nhớ đến bạn suốt nhiều năm về sau.'
            ]
          },
          {
            category: 'Quản trị',
            title: 'Giữ nhịp đội ngũ qua biến động',
            image: 'https://images.unsplash.com/photo-1758691736493-aa6d22c0f8a6?auto=format&fit=crop&w=1200&q=85',
            alt: 'Tinh thần vững vàng của người lãnh đạo doanh nghiệp',
            credit: 'Ảnh minh họa: Unsplash',
            readingParagraphs: [
              'Áp lực lớn nhất của doanh nghiệp không nằm ở biểu đồ giá, mà ở sự hoang mang nếu người lãnh đạo mất bình tĩnh. Chỉ cần bộ máy giữ được kỷ luật và niềm tin vào nhau, mọi nút thắt đều có lối ra.',
              'Những con đường kinh doanh chưa bao giờ bằng phẳng, nhưng chính đoạn dốc lại rèn nên bản lĩnh thật sự.'
            ]
          }
        ],
        editions: [
          { label: 'Bìa mềm tiêu chuẩn', price: 168000, spec: 'Ấn bản BizBooks · Giấy ngà chống lóa' },
          { label: 'Bản Chữ Ký Tác Giả', price: 210000, spec: 'Chữ ký tay trực tiếp của tác giả Phan Minh Thông' },
          { label: 'Bản Quà Tặng Doanh Nhân', price: 255000, spec: 'Hộp quà cao cấp & chữ ký đề tên riêng' }
        ]
      },
      'book-3': {
        cover: 'images/Bia%20Sach%204.jpg',
        officialUrl: 'https://kcoffee.vn/sach/sach-nong-san-viet-nam-va-the-gioi-nhung-cau-chuyen-kinh-doanh/',
        spineColor: '#0E74B3',
        backColor: '#0A4E7A',
        spineDarkText: false,
        spineText: 'Nông sản Việt Nam · 2025',
        badge: '2025 • SaigonBooks & NXB Thế Giới',
        subtitle: 'Câu chuyện đưa hồ tiêu, cà phê và nông sản Việt Nam tiếp cận thị trường toàn cầu — từ vùng nguyên liệu đầu nguồn đến những hợp đồng triệu đô xuyên châu lục.',
        stats: [
          { value: '2025', label: 'Năm phát hành' },
          { value: '80+', label: 'Thị trường toàn cầu' },
          { value: '20+', label: 'Năm ngành nông sản' }
        ],
        audiences: [
          { tag: '01 / Nông nghiệp', title: 'Người làm nông sản & Chế biến', desc: 'Bài học nâng chuẩn chất lượng, kiểm soát dư lượng và làm thương hiệu để nông sản Việt không còn bán thô giá rẻ.' },
          { tag: '02 / Xuất khẩu', title: 'Doanh nghiệp XNK & Thương mại', desc: 'Cách tiếp cận các nhà rang xay, tập đoàn thực phẩm lớn tại châu Âu, Mỹ và Trung Đông.' },
          { tag: '03 / Văn hóa', title: 'Độc giả yêu câu chuyện hàng Việt', desc: 'Hành trình tự hào đưa hương vị cà phê, hồ tiêu Việt Nam hiện diện trên bản đồ thế giới.' }
        ],
        chaptersEyebrow: 'Hành trình nông sản Việt',
        chaptersSubtitle: 'Những câu chuyện kinh doanh gắn liền với đất, người nông dân và khát vọng vươn tầm quốc tế.',
        quote: '“Nông sản Việt muốn đi xa thì phải bắt đầu từ chuẩn mực chế biến và sự trân trọng dành cho người làm ra hạt nông sản.”',
        chapters: [
          { title: 'Chương 1: Từ hạt tiêu đen đến bàn ăn thế giới', label: 'Đọc thử', preview: true },
          { title: 'Phần I: Vùng nguyên liệu và cuộc cách mạng chất lượng', label: 'Phần I' },
          { title: 'Phần II: Chuyện cà phê Blue Sơn La & khát vọng hàng Việt', label: 'Phần II' },
          { title: 'Phần III: Giữ thương hiệu nông sản trên sân chơi toàn cầu', label: 'Phần III' }
        ],
        previewTitle: 'Chương 1: Từ hạt tiêu đen đến bàn ăn thế giới',
        previewParagraphs: [
          'Nhiều năm đi qua các hội chợ thực phẩm lớn nhất thế giới ở Cologne hay Paris, tôi từng chứng kiến không ít bao hàng nông sản Việt bị gắn mác trung gian của nước khác chỉ vì chúng ta chưa tự tin bước ra bằng thương hiệu riêng.',
          'Để thay đổi điều đó, doanh nghiệp không thể chỉ nói bằng lời. Chúng tôi bắt đầu từ nhà máy, từ từng mẫu kiểm nghiệm khắt khe nhất, và từ những chuyến đi về tận rẫy tiêu, nương cà phê để cùng người nông dân làm lại từ gốc.',
          '(Hết trích đoạn đọc thử. Đặt sách bản in để đọc trọn vẹn “Nông sản Việt Nam & Thế giới”.)'
        ],
        stories: [
          {
            category: 'Nông sản',
            title: 'Từ hạt tiêu đen đến bàn ăn thế giới',
            image: 'https://images.unsplash.com/photo-1762686852371-763b689910b2?auto=format&fit=crop&w=1200&q=85',
            alt: 'Vùng nguyên liệu nông sản Việt Nam',
            credit: 'Ảnh minh họa: Unsplash',
            readingParagraphs: [
              'Nhiều năm đi qua các hội chợ thực phẩm lớn nhất thế giới ở Cologne hay Paris, tôi từng chứng kiến không ít bao hàng nông sản Việt bị gắn mác trung gian của nước khác chỉ vì chúng ta chưa tự tin bước ra bằng thương hiệu riêng.',
              'Để thay đổi điều đó, doanh nghiệp không thể chỉ nói bằng lời. Chúng tôi bắt đầu từ nhà máy, từ từng mẫu kiểm nghiệm khắt khe nhất, và từ những chuyến đi về tận rẫy tiêu, nương cà phê để cùng người nông dân làm lại từ gốc.',
              'Khi chất lượng đạt chuẩn quốc tế, nông sản Việt hoàn toàn đủ sức đứng ngang hàng ở những thị trường khó tính nhất.'
            ]
          },
          {
            category: 'Cà phê',
            title: 'Chuyện Blue Sơn La & khát vọng hàng Việt',
            image: 'https://images.unsplash.com/photo-1605170512248-d03f7f10b168?auto=format&fit=crop&w=1200&q=85',
            alt: 'Hạt cà phê rang chín thơm nồng',
            credit: 'Ảnh minh họa: Unsplash',
            readingParagraphs: [
              'Giữa núi rừng Tây Bắc, những hạt cà phê Arabica Sơn La mang hương vị rất riêng nhưng suốt nhiều năm vẫn lặng lẽ đi xuất khẩu dưới dạng nhân thô.',
              'Xây dựng nhà máy chế biến sâu ngay tại vùng nguyên liệu là bước đi mạo hiểm nhưng cần thiết để giữ lại giá trị cao nhất cho nông sản Việt Nam.'
            ]
          }
        ],
        editions: [
          { label: 'Bìa mềm tiêu chuẩn', price: 185000, spec: 'Ấn bản SaigonBooks · NXB Thế Giới' },
          { label: 'Bản Chữ Ký Tác Giả', price: 230000, spec: 'Kèm chữ ký tay của tác giả Phan Minh Thông' },
          { label: 'Bản Quà Tặng Doanh Nhân', price: 280000, spec: 'Hộp quà cao cấp & chữ ký đề tên riêng' }
        ]
      },
      'book-4': {
        cover: 'images/Bia%20Sach%203.jpg',
        officialUrl: 'https://kcoffee.vn/sach/sach-overcoming-business-journeys/',
        spineColor: '#5AAAB1',
        backColor: '#3B7C82',
        spineDarkText: false,
        spineText: 'Overcoming Business Journeys',
        badge: 'English Edition • 2024 • Novum Publishing (London)',
        subtitle: 'A collection of stories and separate notes — ấn bản tiếng Anh phát hành tại London và trên hệ thống toàn cầu, kể lại hành trình kinh doanh quốc tế bằng góc nhìn của một doanh nhân Việt Nam.',
        stats: [
          { value: '2024', label: 'Phát hành tại London' },
          { value: '02', label: 'Việt Nam & Anh Quốc' },
          { value: '80+', label: 'Quốc gia giao thương' }
        ],
        audiences: [
          { tag: '01 / Global', title: 'Độc giả & Đối tác quốc tế', desc: 'Món quà trí tuệ tinh tế bằng tiếng Anh giúp đối tác nước ngoài hiểu hơn về văn hóa kinh doanh và bản lĩnh doanh nhân Việt.' },
          { tag: '02 / Song ngữ', title: 'Người trẻ luyện đọc tiếng Anh', desc: 'Văn phong súc tích, gần gũi về thương trường, quản trị và những chuyến đi qua nhiều nền văn hóa.' },
          { tag: '03 / Sưu tầm', title: 'Nhà sưu tầm đủ bộ 5 tác phẩm', desc: 'Dấu mốc đặc biệt khi tác phẩm của doanh nhân Việt được nhà xuất bản châu Âu giới thiệu tại London.' }
        ],
        chaptersEyebrow: 'Stories & Separate Notes',
        chaptersSubtitle: 'Published in London by Novum Publishing — available for global readers and international partners.',
        quote: '“Every journey across borders teaches us that trust is the only currency that never loses its value in global trade.”',
        chapters: [
          { title: 'Chapter 1: Crossing the Gap Between Markets', label: 'Đọc thử', preview: true },
          { title: 'Part I: Notes from European Trade Tables', label: 'Part I' },
          { title: 'Part II: Building Resilience in Volatile Times', label: 'Part II' },
          { title: 'Part III: Culture, People & Separate Notes', label: 'Part III' }
        ],
        previewTitle: 'Chapter 1: Crossing the Gap Between Markets',
        previewParagraphs: [
          'Stepping into international trade from Vietnam meant learning two languages at once: the language of global contracts, and the quiet language of cultural trust.',
          'Over twenty years of shipping coffee and pepper across continents, these separate notes capture what spreadsheets never show — the human stories behind every milestone.',
          '(End of Chapter 1 excerpt. Order the print edition to read the complete London publication.)'
        ],
        stories: [
          {
            category: 'Global Trade',
            title: 'Crossing the Gap Between Markets',
            image: 'https://images.unsplash.com/photo-1761157993779-c433f6d4d350?auto=format&fit=crop&w=1200&q=85',
            alt: 'Global shipping port representing international trade',
            credit: 'Photo: Unsplash',
            readingParagraphs: [
              'Stepping into international trade from Vietnam meant learning two languages at once: the language of global contracts, and the quiet language of cultural trust.',
              'Over twenty years of shipping coffee and pepper across continents, these separate notes capture what spreadsheets never show — the human stories behind every milestone.',
              'Trust, once earned across borders, opens doors that no discount or short-term tactic ever could.'
            ]
          },
          {
            category: 'Separate Notes',
            title: 'Coffee & Conversations in Europe',
            image: 'https://images.unsplash.com/photo-1696457848488-996dfec987e9?auto=format&fit=crop&w=1200&q=85',
            alt: 'Morning coffee and reading notes',
            credit: 'Photo: Unsplash',
            readingParagraphs: [
              'Between trade fairs in Hamburg and quiet mornings in London, I realized every buyer looks for consistency not only in the sample bag, but in the character of the people behind it.',
              'Writing these stories in English was my way of sharing Vietnam’s entrepreneurial journey directly with international friends.'
            ]
          }
        ],
        editions: [
          { label: 'Ấn bản tiếng Anh (London)', price: 175000, spec: 'Novum Publishing · English Paperback Edition' },
          { label: 'Bản Chữ Ký Tác Giả', price: 225000, spec: 'Kèm chữ ký tay của tác giả Phan Minh Thông' },
          { label: 'Bản Quà Tặng Đối Tác Ngoại', price: 275000, spec: 'Hộp quà & thiệp chúc song ngữ' }
        ]
      },
      'combo-all': {
        cover: 'images/Bia%20Sach%205.jpg',
        spineColor: '#0F5E4D',
        backColor: '#0B4639',
        spineDarkText: false,
        spineText: 'Boxset 5 Tác Phẩm · 2017–2026',
        badge: 'Ấn bản sưu tầm • Boxset 5 cuốn • Tiết kiệm 20%',
        subtitle: 'Quy tụ trọn vẹn 5 tác phẩm từ 2017 đến 2026 của Phan Minh Thông (4 ấn phẩm tiếng Việt và ấn bản tiếng Anh Overcoming Business Journeys tại London), đóng hộp đồng bộ kèm tùy chọn chữ ký tác giả.',
        meta: ['Trọn bộ 5 cuốn (2017–2026)', 'Hộp quà Doanh nhân', 'Miễn phí vận chuyển COD toàn quốc'],
        audiences: [
          { tag: '01 / Sưu tầm', title: 'Độc giả theo dõi trọn hành trình', desc: 'Sở hữu đầy đủ 5 cột mốc sáng tác từ cuốn đầu tay năm 2017 đến tác phẩm mới nhất 2026.' },
          { tag: '02 / Doanh nghiệp', title: 'Thư viện nội bộ & Đào tạo đội ngũ', desc: 'Nguồn tư liệu thực chiến quý giá về quản trị, xuất khẩu và văn hóa doanh nghiệp cho phòng ban.' },
          { tag: '03 / Quà biếu VIP', title: 'Quà tặng Đối tác & Khách hàng lớn', desc: 'Bộ hộp sang trọng, chỉn chu kèm chữ ký đề tên trực tiếp từ Chủ tịch Phúc Sinh Group.' }
        ],
        chaptersEyebrow: '5 Tác phẩm trong hộp sưu tầm',
        chaptersSubtitle: 'Đầy đủ 4 đầu sách tiếng Việt và 1 ấn bản tiếng Anh phát hành tại London.',
        quote: '“Năm cuốn sách là một thập kỷ ghi chép trung thực về hành trình đưa nông sản và bản lĩnh Việt Nam ra thế giới.”',
        chapters: [
          { title: '01. Việt Nam & Thế giới: Chuyện kinh doanh & Cuộc sống (2026)', label: '2026', preview: true },
          { title: '02. Nông sản Việt Nam & Thế giới: Những câu chuyện kinh doanh (2025)', label: '2025' },
          { title: '03. Overcoming Business Journeys — Ấn bản tiếng Anh (London, 2024)', label: '2024' },
          { title: '04. Vượt lên, những con đường kinh doanh (2020) & Sáng tạo không giới hạn (2017)', label: '2017–2020' }
        ],
        previewTitle: 'Giới thiệu Trọn bộ 5 tác phẩm (2017 — 2026)',
        previewParagraphs: [
          'Từ cuốn sách đầu tay “Sáng tạo không giới hạn trong kinh doanh” (2017) đến “Việt Nam & Thế giới” (2026), bộ 5 tác phẩm phản ánh trọn vẹn gần một thập kỷ viết và làm kinh doanh quốc tế của Phan Minh Thông.',
          'Mỗi cuốn sách là một lát cắt riêng: tư duy khởi sự, bản lĩnh vượt khủng hoảng, câu chuyện nâng tầm nông sản Việt và những ghi chép đa văn hóa tại London, châu Âu, Trung Đông.',
          '(Đặt trọn bộ 5 cuốn để nhận mức giá ưu đãi 699.000 đ — tiết kiệm 179.000 đ so với mua lẻ.)'
        ],
        editions: [
          { label: 'Boxset 5 cuốn tiêu chuẩn', price: 699000, spec: 'Trọn bộ 5 cuốn đóng hộp đồng bộ (Tiết kiệm 20%)' },
          { label: 'Boxset + Chữ ký tác giả', price: 749000, spec: 'Hộp quà + Chữ ký tay tác giả trên sách mới nhất' },
          { label: 'Boxset Quà Tặng Doanh Nghiệp', price: 820000, spec: 'Hộp cao cấp, thiệp chúc & chữ ký đề tên riêng' }
        ],
        hideComboBanner: true
      }
    };

    const detail = BOOK_DETAILS[item.id];
    if (!detail) return;

    document.title = `${item.title} — Phan Minh Thông`;

    const badgeEl = originalMain.querySelector('[data-landing-badge]');
    const titleEl = originalMain.querySelector('[data-landing-title]');
    const subEl = originalMain.querySelector('[data-landing-subtitle]');
    const statsEl = originalMain.querySelector('[data-detail-stats]');
    const coverEl = originalMain.querySelector('[data-detail-cover]');
    const spineEl = originalMain.querySelector('[data-detail-spine]');
    const backEl = originalMain.querySelector('[data-detail-back]');
    const spineTextEl = originalMain.querySelector('[data-detail-spine-text]');
    const audiencesEl = originalMain.querySelector('[data-detail-audiences]');
    const chEyebrowEl = originalMain.querySelector('[data-detail-chapters-eyebrow]');
    const chSubEl = originalMain.querySelector('[data-detail-chapters-subtitle]');
    const quoteEl = originalMain.querySelector('[data-detail-quote]');
    const chListEl = originalMain.querySelector('[data-detail-chapters-list]');
    const editionsEl = originalMain.querySelector('[data-detail-editions]');
    const comboBannerEl = originalMain.querySelector('[data-detail-combo-banner]');
    const previewTitleEl = document.querySelector('[data-detail-preview-title]');
    const previewBodyEl = document.querySelector('[data-detail-preview-body]');

    if (badgeEl) badgeEl.textContent = detail.badge;
    if (titleEl) titleEl.textContent = item.title;
    if (subEl) subEl.textContent = detail.subtitle;
    if (coverEl) {
      coverEl.src = detail.cover;
      coverEl.alt = item.title;
    }
    if (spineEl) spineEl.style.backgroundColor = detail.spineColor;
    if (backEl) backEl.style.backgroundColor = detail.backColor;
    if (spineTextEl) {
      spineTextEl.textContent = detail.spineText;
      spineTextEl.className = `text-[9px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap [writing-mode:vertical-rl] rotate-180 ${detail.spineDarkText ? 'text-ink/85' : 'text-white/90'}`;
    }

    if (statsEl && Array.isArray(detail.stats)) {
      statsEl.innerHTML = detail.stats.map((st) => `
        <div>
          <dt class="font-display text-3xl sm:text-4xl font-semibold text-ink tabular-nums leading-none">${escapeHtml(st.value)}</dt>
          <dd class="mt-2 text-xs text-ink-muted">${escapeHtml(st.label)}</dd>
        </div>`).join('');
    }

    if (audiencesEl && Array.isArray(detail.audiences)) {
      audiencesEl.innerHTML = detail.audiences.map((a) => `
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-2">${escapeHtml(a.tag)}</p>
          <h3 class="font-display font-medium text-2xl leading-[2.35rem] text-ink mb-3">${escapeHtml(a.title)}</h3>
          <p class="text-sm sm:text-base text-ink-secondary leading-relaxed">${escapeHtml(a.desc)}</p>
        </div>`).join('');
    }

    if (chEyebrowEl) chEyebrowEl.textContent = detail.chaptersEyebrow;
    if (chSubEl) chSubEl.textContent = detail.chaptersSubtitle;
    if (quoteEl) quoteEl.textContent = detail.quote;

    if (chListEl && Array.isArray(detail.chapters)) {
      chListEl.innerHTML = detail.chapters.map((ch) => {
        if (ch.preview) {
          return `
            <a href="#doc-thu" class="w-full py-5 flex items-center justify-between gap-4 text-left group hover:bg-canvas/50 px-2 transition-colors">
              <div class="flex items-center gap-3">
                <svg class="w-4 h-4 text-accent shrink-0" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                <span class="font-display text-xl leading-[2rem] text-ink group-hover:text-accent transition-colors">${escapeHtml(ch.title)}</span>
              </div>
              <span class="text-xs font-semibold uppercase tracking-[0.12em] text-accent shrink-0">${escapeHtml(ch.label)}</span>
            </a>`;
        }
        return `
          <div class="py-5 px-2 flex items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <svg class="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              <span class="font-display text-xl leading-[2rem] text-ink-secondary">${escapeHtml(ch.title)}</span>
            </div>
            <span class="text-xs uppercase tracking-[0.12em] text-ink-muted shrink-0">${escapeHtml(ch.label)}</span>
          </div>`;
      }).join('');
    }

    if (editionsEl && Array.isArray(detail.editions)) {
      editionsEl.innerHTML = detail.editions.map((ed, idx) => {
        const active = idx === 0;
        const num = String(idx + 1).padStart(2, '0');
        return `
          <button type="button" data-edition-option data-edition-label="${escapeHtml(ed.label)}" data-edition-price="${ed.price}" data-edition-spec="${escapeHtml(ed.spec)}" aria-pressed="${active ? 'true' : 'false'}" class="p-4 border ${active ? 'border-accent bg-surface ring-1 ring-accent' : 'border-hairline bg-surface hover:border-ink'} text-left transition-all duration-200">
            <p class="text-sm font-semibold text-ink">${num}. ${escapeHtml(ed.label)}</p>
            <p class="text-xs ${active ? 'text-accent' : 'text-ink-secondary'} font-semibold mt-1 tabular-nums">${formatVND(ed.price)}</p>
          </button>`;
      }).join('');
    }

    if (comboBannerEl && detail.hideComboBanner) {
      comboBannerEl.classList.add('hidden');
    }

    const buyUrl = detail.officialUrl || (item.id === 'book-5' ? 'https://kcoffee.vn/sach/viet-nam-va-the-gioi-chuyen-kinh-doanh-va-cuoc-song/' : '');
    document.querySelectorAll('[data-official-buy-link]').forEach((el) => {
      if (buyUrl) {
        el.href = buyUrl;
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
    document.querySelectorAll('[data-sync-book-cta]').forEach((btn) => {
      btn.setAttribute('data-book-id', item.id);
    });

    const storyList = Array.isArray(detail.stories) && detail.stories.length
      ? detail.stories
      : [{
          category: 'Đọc thử',
          title: detail.previewTitle || item.title,
          image: detail.cover,
          alt: item.title,
          credit: 'Tủ sách Phan Minh Thông',
          readingParagraphs: detail.previewParagraphs || []
        }];
    window.__ACTIVE_BOOK_STORIES = storyList;
  }

  function initHomeEditorialContent() {
    const heroStage = document.querySelector('[data-hero-stage]');
    const quoteSection = document.querySelector('#noi-dung');

    const book = CATALOG.find((item) => item.featuredOnHome);
    if (!book || !Array.isArray(book.featuredStories) || book.featuredStories.length < 3) {
      if (quoteSection) quoteSection.classList.add('hidden');
      return;
    }

    if (heroStage) {
      const heroIntro = heroStage.querySelector('[data-hero-intro]');
      const heroStories = heroStage.querySelector('[data-hero-stories]');
      const stageContent = heroStage.querySelector('[data-stage-content]');
      const bgLayers = Array.from(heroStage.querySelectorAll('[data-hero-bg]'));
      const stageCards = Array.from(heroStage.querySelectorAll('[data-stage-card]'));
      const prevBtns = heroStage.querySelectorAll('[data-stage-prev]');
      const nextBtns = heroStage.querySelectorAll('[data-stage-next]');
      const counterEl = heroStage.querySelector('[data-stage-counter]');
      const watermarkEl = heroStage.querySelector('[data-stage-watermark]');
      const topicEl = heroStage.querySelector('[data-stage-topic]');
      const titleEl = heroStage.querySelector('[data-stage-title]');
      const excerptEl = heroStage.querySelector('[data-stage-excerpt]');
      const readBtn = heroStage.querySelector('[data-stage-read]');
      const progressBar = heroStage.querySelector('[data-stage-progress]');
      const heroTitleEl = heroStage.querySelector('[data-hero-title]');
      const heroMainBg = heroStage.querySelector('[data-hero-poster-img]') || heroStage.querySelector('[data-hero-bg="hero"]');
      const railBtns = Array.from(heroStage.querySelectorAll('[data-rail-step]'));
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const storyMeta = [
        {
          topic: 'Thương trường',
          lead: 'Chảo lửa',
          italic: 'cà phê',
          excerpt: 'Những hợp đồng lớn chưa bao giờ chỉ là chuyện chốt giá trên màn hình. Kỷ luật giữ cam kết với nông dân đầu nguồn và sự minh bạch với đối tác quốc tế.'
        },
        {
          topic: 'Brazil',
          lead: 'Một chuyến đi',
          italic: 'Brazil',
          excerpt: 'Có những câu hỏi không thể trả lời bằng báo cáo trên bàn làm việc. Muốn hiểu một vùng nguyên liệu, bạn buộc phải tự mình bay đến tận nông trại ở Brazil.'
        },
        {
          topic: 'Thị trường',
          lead: 'Đánh thức sức mua',
          italic: 'trong nước',
          excerpt: 'Đưa chuẩn mực nông sản xuất khẩu trở về phục vụ người tiêu dùng Việt Nam bằng chất lượng thật và sự minh bạch.'
        }
      ];

      let activeStoryIdx = 0;
      let showingStories = false;
      let currentBgKey = 'hero';
      let scrollRaf = null;
      let swapTimer = null;
      const STORY_DURATION = 6000;
      const TOTAL_DURATION = STORY_DURATION * storyMeta.length;
      let progressElapsed = 0;
      let progressRaf = null;
      let progressLastTs = 0;
      let isStoryPaused = false;

      const syncProgressBar = () => {
        if (!progressBar) return;
        const ratio = Math.max(0, Math.min(1, progressElapsed / TOTAL_DURATION));
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      };

      const syncRailState = (key) => {
        railBtns.forEach((btn) => {
          const active = btn.getAttribute('data-rail-step') === String(key);
          btn.setAttribute('aria-current', active ? 'true' : 'false');
          btn.classList.toggle('text-white', active);
          btn.classList.toggle('text-white/50', !active);
          const bar = btn.querySelector('[data-rail-bar]');
          if (bar) {
            bar.classList.toggle('w-6', active);
            bar.classList.toggle('bg-white', active);
            bar.classList.toggle('w-3', !active);
            bar.classList.toggle('bg-white/40', !active);
          }
        });
      };

      const setBgLayer = (key, mode) => {
        const nextKey = String(key);
        syncRailState(nextKey);
        if (nextKey === currentBgKey && mode !== 'init') return;

        const prevKey = currentBgKey;
        currentBgKey = nextKey;

        const prevImg = bgLayers.find((img) => img.getAttribute('data-hero-bg') === prevKey);
        const nextImg = bgLayers.find((img) => img.getAttribute('data-hero-bg') === nextKey);

        bgLayers.forEach((img) => {
          if (img !== prevImg && img !== nextImg) {
            img.style.transition = 'none';
            img.style.clipPath = '';
            img.style.transform = '';
            img.style.opacity = '';
            img.classList.remove('opacity-100', 'z-[1]', 'z-[2]');
            img.classList.add('opacity-0', 'z-0');
          }
        });

        if (!nextImg) return;

        if (reduceMotion || mode === 'init' || !prevImg || prevImg === nextImg) {
          nextImg.style.transition = 'none';
          nextImg.style.clipPath = 'inset(0 0 0 0)';
          nextImg.style.transform = 'scale(1)';
          nextImg.classList.remove('opacity-0', 'z-0', 'z-[2]');
          nextImg.classList.add('opacity-100', 'z-[1]');
          return;
        }

        prevImg.style.transition = 'none';
        prevImg.style.clipPath = 'inset(0 0 0 0)';
        prevImg.style.transform = 'scale(1)';
        prevImg.style.opacity = '1';
        prevImg.classList.remove('opacity-0', 'z-0', 'z-[2]');
        prevImg.classList.add('opacity-100', 'z-[1]');

        let startClip = 'inset(0 0 0 100%)';
        let startScale = 'scale(1.42)';
        if (mode === 'prev') {
          startClip = 'inset(0 100% 0 0)';
          startScale = 'scale(1.42)';
        } else if (mode === 'scroll-in') {
          startClip = 'inset(100% 0 0 0)';
          startScale = 'scale(1.45)';
        } else if (mode === 'scroll-out') {
          startClip = 'inset(0 0 100% 0)';
          startScale = 'scale(0.65)';
        }

        nextImg.style.transition = 'none';
        nextImg.style.clipPath = startClip;
        nextImg.style.transform = startScale;
        nextImg.style.opacity = '1';
        nextImg.classList.remove('opacity-0', 'z-0', 'z-[1]');
        nextImg.classList.add('opacity-100', 'z-[2]');

        void nextImg.offsetWidth;

        requestAnimationFrame(() => {
          prevImg.style.transition = 'transform 1000ms cubic-bezier(0.22, 1, 0.36, 1), opacity 900ms ease-out';
          prevImg.style.transform = 'scale(0.68)';
          prevImg.style.opacity = '0.35';

          nextImg.style.transition = 'clip-path 900ms cubic-bezier(0.77, 0, 0.175, 1), transform 1400ms cubic-bezier(0.22, 1, 0.36, 1)';
          nextImg.style.clipPath = 'inset(0 0 0 0)';
          nextImg.style.transform = 'scale(1)';

          if (nextKey !== 'hero' && !reduceMotion) {
            const innerImg = nextImg.querySelector('img');
            if (innerImg) {
              innerImg.style.transition = 'none';
              innerImg.style.transform = 'scale(1)';
              void innerImg.offsetWidth;
              innerImg.style.transition = 'transform 10000ms ease-out';
              innerImg.style.transform = 'scale(1.06)';
            }
          }
        });
      };

      const applyStoryContent = () => {
        const total = storyMeta.length;
        const meta = storyMeta[activeStoryIdx];
        const num = String(activeStoryIdx + 1).padStart(2, '0');
        if (counterEl) {
          counterEl.textContent = num + ' / ' + String(total).padStart(2, '0');
        }
        if (watermarkEl) {
          watermarkEl.textContent = num;
        }
        if (topicEl && meta) {
          topicEl.textContent = meta.topic;
        }
        if (titleEl && meta) {
          titleEl.textContent = `${meta.lead} ${meta.italic}`;
        }
        if (excerptEl && meta) {
          excerptEl.textContent = meta.excerpt;
        }
        if (readBtn) {
          readBtn.setAttribute('data-story-read', String(activeStoryIdx));
        }
      };

      const syncCardStates = () => {
        stageCards.forEach((card, i) => {
          const active = i === activeStoryIdx;
          card.setAttribute('aria-selected', active ? 'true' : 'false');
          const overlay = card.querySelector('[data-stage-overlay]');
          if (overlay) {
            overlay.classList.toggle('bg-black/10', active);
            overlay.classList.toggle('bg-black/55', !active);
            overlay.classList.toggle('group-hover:bg-black/30', !active);
          }
        });
      };

      const shutterTextReveal = () => {
        if (reduceMotion) return;
        [titleEl, excerptEl].forEach((el, idx) => {
          if (!el) return;
          el.style.transition = 'none';
          el.style.clipPath = 'inset(-12% 0 100% 0)';
          el.style.transform = 'translateY(14px)';
          void el.offsetWidth;
          requestAnimationFrame(() => {
            el.style.transition = `clip-path 650ms cubic-bezier(0.77, 0, 0.175, 1) ${idx * 70}ms, transform 650ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 70}ms`;
            el.style.clipPath = 'inset(-12% 0 -12% 0)';
            el.style.transform = 'translateY(0)';
            setTimeout(() => {
              el.style.clipPath = '';
            }, 800);
          });
        });
      };

      const renderStory = (idx, updateBg, animateText, dirHint, fromAutoplay) => {
        const total = storyMeta.length;
        const prevIdx = activeStoryIdx;
        activeStoryIdx = ((idx % total) + total) % total;
        if (!fromAutoplay) {
          progressElapsed = activeStoryIdx * STORY_DURATION;
          syncProgressBar();
        }
        syncCardStates();

        if (updateBg) {
          const mode = dirHint || (activeStoryIdx < prevIdx ? 'prev' : 'next');
          setBgLayer(activeStoryIdx, mode);
        }

        if (animateText && stageContent && !reduceMotion) {
          clearTimeout(swapTimer);
          stageContent.style.transition = 'opacity 180ms ease-out, transform 220ms ease-out';
          stageContent.style.opacity = '0';
          stageContent.style.transform = 'scale(0.82) translateY(20px)';
          swapTimer = setTimeout(() => {
            applyStoryContent();
            stageContent.style.transition = 'opacity 420ms ease-out, transform 520ms cubic-bezier(0.22, 1, 0.36, 1)';
            stageContent.style.opacity = '1';
            stageContent.style.transform = 'scale(1) translateY(0)';
            shutterTextReveal();
          }, 180);
        } else {
          applyStoryContent();
        }
      };

      const syncHeroScrollState = () => {
        scrollRaf = null;
        const rect = heroStage.getBoundingClientRect();
        const triggerPx = Math.max(72, window.innerHeight * 0.14);
        const shouldShowStories = -rect.top > triggerPx;

        if (!shouldShowStories && heroIntro && !reduceMotion) {
          const progress = Math.max(0, Math.min(1, -rect.top / triggerPx));
          heroIntro.style.transform = `translateY(${(-progress * 14).toFixed(1)}px)`;
        }

        if (shouldShowStories === showingStories) return;
        showingStories = shouldShowStories;

        if (heroIntro) {
          if (showingStories) heroIntro.style.transform = '';
          heroIntro.classList.toggle('opacity-0', showingStories);
          heroIntro.classList.toggle('-translate-y-8', showingStories);
          heroIntro.classList.toggle('scale-75', showingStories);
          heroIntro.classList.toggle('pointer-events-none', showingStories);
          heroIntro.classList.toggle('opacity-100', !showingStories);
          heroIntro.classList.toggle('translate-y-0', !showingStories);
          heroIntro.classList.toggle('scale-100', !showingStories);
        }

        if (heroStories) {
          heroStories.classList.toggle('opacity-100', showingStories);
          heroStories.classList.toggle('pointer-events-auto', showingStories);
          heroStories.classList.toggle('opacity-0', !showingStories);
          heroStories.classList.toggle('pointer-events-none', !showingStories);
        }

        stageCards.forEach((card) => {
          card.classList.toggle('translate-y-0', showingStories);
          card.classList.toggle('opacity-100', showingStories);
          card.classList.toggle('translate-y-6', !showingStories);
          card.classList.toggle('opacity-0', !showingStories);
        });

        if (stageContent) {
          stageContent.style.transition = '';
          stageContent.style.opacity = '';
          stageContent.style.transform = '';
          stageContent.classList.toggle('translate-y-0', showingStories);
          stageContent.classList.toggle('opacity-100', showingStories);
          stageContent.classList.toggle('translate-y-6', !showingStories);
          stageContent.classList.toggle('opacity-0', !showingStories);
        }

        setBgLayer(showingStories ? activeStoryIdx : 'hero', showingStories ? 'scroll-in' : 'scroll-out');
        if (showingStories) {
          shutterTextReveal();
          progressLastTs = 0;
          if (!progressRaf && !reduceMotion) {
            progressRaf = requestAnimationFrame(tickStoryProgress);
          }
        } else if (progressRaf) {
          cancelAnimationFrame(progressRaf);
          progressRaf = null;
        }
      };

      function tickStoryProgress(ts) {
        if (!showingStories || reduceMotion) {
          progressRaf = null;
          return;
        }
        const drawerOpen = Boolean(document.querySelector('[data-reading-drawer][open]'));
        if (progressLastTs && !isStoryPaused && !drawerOpen) {
          const dt = Math.min(100, ts - progressLastTs);
          progressElapsed += dt;
          if (progressElapsed >= TOTAL_DURATION) {
            progressElapsed = 0;
            renderStory(0, true, true, 'next', true);
          } else {
            const targetIdx = Math.floor(progressElapsed / STORY_DURATION);
            if (targetIdx !== activeStoryIdx) {
              renderStory(targetIdx, true, true, 'next', true);
            }
          }
          syncProgressBar();
        }
        progressLastTs = ts;
        progressRaf = requestAnimationFrame(tickStoryProgress);
      }

      const scheduleScrollSync = () => {
        if (scrollRaf === null) {
          scrollRaf = requestAnimationFrame(syncHeroScrollState);
        }
      };

      renderStory(0, false, false);
      setBgLayer('hero', 'init');
      syncHeroScrollState();
      if (!reduceMotion) {
        requestAnimationFrame(() => {
          if (heroMainBg) heroMainBg.classList.remove('scale-[1.06]');
          if (heroTitleEl) {
            heroTitleEl.style.clipPath = 'inset(-10% 0 100% 0)';
            void heroTitleEl.offsetWidth;
            heroTitleEl.style.transition = 'clip-path 850ms cubic-bezier(0.77, 0, 0.175, 1)';
            heroTitleEl.style.clipPath = 'inset(-10% 0 -10% 0)';
            setTimeout(() => {
              heroTitleEl.style.clipPath = '';
              heroTitleEl.style.transition = '';
            }, 900);
          }
        });
      }
      window.addEventListener('scroll', scheduleScrollSync, { passive: true });
      window.addEventListener('resize', scheduleScrollSync);

      railBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const step = btn.getAttribute('data-rail-step');
          if (step === 'hero') {
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
            return;
          }
          const idx = Number(step) || 0;
          if (!showingStories) {
            const targetY = Math.max(0, heroStage.offsetTop + heroStage.offsetHeight - window.innerHeight);
            window.__heroSnapLockUntil = Date.now() + 700;
            window.scrollTo({ top: targetY, behavior: reduceMotion ? 'auto' : 'smooth' });
          }
          renderStory(idx, true, true);
        });
      });

      stageCards.forEach((card) => {
        card.addEventListener('click', () => {
          const idx = Number(card.getAttribute('data-stage-card')) || 0;
          if (idx === activeStoryIdx && currentBgKey === String(idx)) return;
          renderStory(idx, true, true);
        });
      });

      prevBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          renderStory(activeStoryIdx - 1, true, true, 'prev');
        });
      });
      nextBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          renderStory(activeStoryIdx + 1, true, true, 'next');
        });
      });

      [...stageCards, readBtn].filter(Boolean).forEach((el) => {
        el.addEventListener('mouseenter', () => { isStoryPaused = true; });
        el.addEventListener('mouseleave', () => { isStoryPaused = false; progressLastTs = 0; });
      });

      if (heroStories) {
        let touchStartX = 0;
        let touchStartY = 0;
        heroStories.addEventListener('touchstart', (e) => {
          if (!e.touches || !e.touches.length) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }, { passive: true });
        heroStories.addEventListener('touchend', (e) => {
          if (!e.changedTouches || !e.changedTouches.length) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy)) {
            renderStory(dx < 0 ? activeStoryIdx + 1 : activeStoryIdx - 1, true, true, dx < 0 ? 'next' : 'prev');
          }
        }, { passive: true });
      }

      const getHeroBottomY = () => Math.max(0, heroStage.offsetTop + heroStage.offsetHeight - window.innerHeight);
      const getStoryLockY = () => {
        const triggerPx = Math.max(72, window.innerHeight * 0.14);
        const bottomY = getHeroBottomY();
        return Math.min(bottomY, Math.max(triggerPx + 40, Math.round(bottomY * 0.55)));
      };

      let heroSnapTarget = null;

      const snapToHeroStage = (targetTop) => {
        heroSnapTarget = targetTop;
        window.__heroSnapLockUntil = Date.now() + 850;
        window.scrollTo({ top: targetTop, behavior: reduceMotion ? 'auto' : 'smooth' });
      };

      window.addEventListener('scroll', () => {
        if (!window.__heroSnapLockUntil || Date.now() >= window.__heroSnapLockUntil || heroSnapTarget === null) return;
        const lockY = getStoryLockY();
        if (heroSnapTarget === lockY && window.scrollY > lockY + 8) {
          window.scrollTo({ top: lockY, behavior: 'instant' });
        }
      }, { passive: true });

      window.addEventListener('wheel', (e) => {
        if (e.ctrlKey || e.metaKey || e.deltaY === 0) return;
        if (document.querySelector('dialog[open]')) return;
        if (window.__heroSnapLockUntil && Date.now() < window.__heroSnapLockUntil) {
          e.preventDefault();
          return;
        }
        const lockY = getStoryLockY();
        if (!showingStories && window.scrollY < lockY * 0.7 && e.deltaY > 4) {
          e.preventDefault();
          snapToHeroStage(lockY);
          return;
        }
        if (showingStories && window.scrollY <= lockY + 20 && e.deltaY < -4) {
          e.preventDefault();
          snapToHeroStage(0);
        }
      }, { passive: false });

      let heroTouchY = 0;
      let heroTouchActive = false;
      window.addEventListener('touchstart', (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        heroTouchY = e.touches[0].clientY;
        heroTouchActive = true;
      }, { passive: true });

      const handleHeroTouchGesture = (dy, e) => {
        const lockY = getStoryLockY();
        const bottomY = getHeroBottomY();
        if (!showingStories && window.scrollY < lockY * 0.7 && dy < -10) {
          heroTouchActive = false;
          if (e && e.cancelable) e.preventDefault();
          snapToHeroStage(lockY);
          return true;
        }
        if (showingStories && window.scrollY <= lockY + 28 && dy > 14) {
          heroTouchActive = false;
          if (e && e.cancelable) e.preventDefault();
          snapToHeroStage(0);
          return true;
        }
        if (window.scrollY > lockY + 28 && window.scrollY < bottomY + 220 && dy > 16) {
          heroTouchActive = false;
          if (e && e.cancelable) e.preventDefault();
          snapToHeroStage(lockY);
          return true;
        }
        return false;
      };

      window.addEventListener('touchmove', (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        if (document.querySelector('dialog[open]')) return;
        if (window.__heroSnapLockUntil && Date.now() < window.__heroSnapLockUntil) {
          if (e.cancelable) e.preventDefault();
          return;
        }
        if (!heroTouchActive) return;
        const dy = e.touches[0].clientY - heroTouchY;
        // Pre-empt native browser fling momentum while inside the Hero top zone
        if (!showingStories && window.scrollY <= 12 && dy < -2 && e.cancelable) {
          e.preventDefault();
        }
        handleHeroTouchGesture(dy, e);
      }, { passive: false });

      window.addEventListener('touchend', (e) => {
        if (!heroTouchActive || !e.changedTouches || !e.changedTouches.length) return;
        const dy = e.changedTouches[0].clientY - heroTouchY;
        heroTouchActive = false;
        if (document.querySelector('dialog[open]')) return;
        if (window.__heroSnapLockUntil && Date.now() < window.__heroSnapLockUntil) return;
        handleHeroTouchGesture(dy, null);
      }, { passive: true });

      document.querySelectorAll('[data-scroll-stories]').forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          snapToHeroStage(getStoryLockY());
        });
      });
    }

    document.querySelectorAll('[data-featured-book-link]').forEach((link) => { link.href = book.url; });
    if (quoteSection) quoteSection.classList.toggle('hidden', !book.editorialQuote);
    const quote = document.querySelector('[data-editorial-quote]');
    if (quote && book.editorialQuote) quote.textContent = book.editorialQuote;
    const source = document.querySelector('[data-editorial-quote-source]');
    if (source) source.textContent = book.title;
  }
  // 1. Mobile Off-Canvas Drawer
  function initMobileMenu() {
    const toggleBtn = document.querySelector('[data-mobile-menu-toggle]');
    const drawer = document.querySelector('[data-mobile-drawer]');
    const closeBtns = document.querySelectorAll('[data-mobile-drawer-close]');
    if (!toggleBtn || !drawer) return;

    const backdrop = drawer.querySelector('[data-mobile-backdrop]');
    const panel = drawer.querySelector('[data-mobile-panel]') || drawer.querySelector('aside');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let closeTimer = null;

    function openDrawer() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      drawer.classList.remove('hidden');
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBodyScroll(true);

      const showAnimated = () => {
        if (backdrop) {
          backdrop.classList.remove('opacity-0');
          backdrop.classList.add('opacity-100');
        }
        if (panel) {
          panel.classList.remove('translate-x-full');
          panel.classList.add('translate-x-0');
        }
      };

      if (prefersReduced) {
        showAnimated();
      } else {
        requestAnimationFrame(() => requestAnimationFrame(showAnimated));
      }

      const firstItem = drawer.querySelector('a[href], button:not([disabled])');
      if (firstItem) firstItem.focus();
    }

    function closeDrawer() {
      if (drawer.classList.contains('hidden')) return;
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      if (backdrop) {
        backdrop.classList.remove('opacity-100');
        backdrop.classList.add('opacity-0');
      }
      if (panel) {
        panel.classList.remove('translate-x-0');
        panel.classList.add('translate-x-full');
      }

      const finishClose = () => {
        drawer.classList.add('hidden');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBodyScroll(false);
        toggleBtn.focus();
      };

      if (prefersReduced) {
        finishClose();
      } else {
        closeTimer = setTimeout(finishClose, 380);
      }
    }

    toggleBtn.addEventListener('click', openDrawer);
    closeBtns.forEach((btn) => btn.addEventListener('click', closeDrawer));
    document.addEventListener('keydown', (e) => {
      if (drawer.classList.contains('hidden')) return;
      if (e.key === 'Escape') {
        closeDrawer();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = [...drawer.querySelectorAll('a[href], button:not([disabled])')];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  // 2. Quick Filter Pills (Home / Archive)
  function initQuickFilter() {
    const filterButtons = document.querySelectorAll('[data-filter-value]');
    const bookCards = document.querySelectorAll('[data-book-card]');
    const emptyState = document.querySelector('[data-empty-state]');
    const resetBtn = document.querySelector('[data-filter-reset]');
    if (!filterButtons.length || !bookCards.length) return;

    function applyFilter(value) {
      let visibleCount = 0;

      filterButtons.forEach((btn) => {
        const isActive = btn.dataset.filterValue === value;
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        if (isActive) {
          btn.classList.add('bg-ink', 'text-white', 'border-ink');
          btn.classList.remove('bg-surface', 'text-ink-secondary', 'border-hairline', 'hover:bg-canvas');
        } else {
          btn.classList.remove('bg-ink', 'text-white', 'border-ink');
          btn.classList.add('bg-surface', 'text-ink-secondary', 'border-hairline', 'hover:bg-canvas');
        }
      });

      bookCards.forEach((card) => {
        const type = card.dataset.bookType;
        const collection = card.dataset.bookCollection;
        const match = value === 'all' || type === value || collection === value;
        card.classList.toggle('hidden', !match);
        if (match) visibleCount++;
      });

      if (emptyState) {
        emptyState.classList.toggle('hidden', visibleCount > 0);
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filterValue));
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => applyFilter('all'));
    }
  }

  // Masonry-style book gallery: let content determine card height, then span grid rows.
  function initBookMasonry() {
    const grid = document.querySelector('[data-book-masonry]');
    if (!grid) return;

    const cards = [...grid.querySelectorAll(':scope > [data-book-card]')];
    const items = cards.map((card) => ({
      card,
      cover: card.querySelector(':scope > a'),
      meta: card.querySelector(':scope > div')
    }));

    function layout() {
      const gridStyle = window.getComputedStyle(grid);
      const rowHeight = parseFloat(gridStyle.gridAutoRows) || 8;
      const rowGap = parseFloat(gridStyle.rowGap) || 0;

      items.forEach(({ card }) => {
        card.style.gridRowEnd = 'auto';
      });

      requestAnimationFrame(() => {
        items.forEach(({ card, cover, meta }) => {
          if (!cover) return;
          const coverHeight = cover.getBoundingClientRect().height;
          const metaHeight = meta ? meta.getBoundingClientRect().height : 0;
          const metaMargin = meta ? (parseFloat(window.getComputedStyle(meta).marginTop) || 0) : 0;
          const contentHeight = coverHeight + metaHeight + metaMargin;
          const span = Math.max(1, Math.ceil((contentHeight + rowGap) / (rowHeight + rowGap)));
          card.style.gridRowEnd = `span ${span}`;
        });
      });
    }

    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(layout);
      items.forEach(({ cover, meta }) => {
        if (cover) observer.observe(cover);
        if (meta) observer.observe(meta);
      });
    }

    window.addEventListener('resize', layout, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    layout();
  }

  // 3. Contact & Consultation Drawer (No Cart / No Price Calculation)
  function initContactDrawer() {
    const drawer = document.querySelector('[data-contact-drawer]');
    if (!drawer) return;

    const closeBtns = drawer.querySelectorAll('[data-contact-close]');
    const formView = drawer.querySelector('[data-contact-form-view]');
    const successView = drawer.querySelector('[data-contact-success-view]');
    const form = drawer.querySelector('[data-contact-form]');
    const bookSelect = drawer.querySelector('select[name="book_interest"]');
    const bookPicker = drawer.querySelector('[data-book-picker]');
    const bookPickerTrigger = bookPicker ? bookPicker.querySelector('[data-book-picker-trigger]') : null;
    const bookPickerTag = bookPicker ? bookPicker.querySelector('[data-book-picker-tag]') : null;
    const bookPickerLabel = bookPicker ? bookPicker.querySelector('[data-book-picker-label]') : null;
    const bookPickerChevron = bookPicker ? bookPicker.querySelector('[data-book-picker-chevron]') : null;
    const bookPickerList = bookPicker ? bookPicker.querySelector('[data-book-picker-list]') : null;
    const bookOptions = bookPicker ? Array.from(bookPicker.querySelectorAll('[data-book-option]')) : [];
    const errorBox = drawer.querySelector('[data-contact-error]');
    const successHeading = drawer.querySelector('[data-contact-success-heading]');
    const resetBtn = drawer.querySelector('[data-contact-new]');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastTrigger = null;
    let closeTimer = null;

    function setBookPickerOpen(isOpen) {
      if (!bookPickerTrigger || !bookPickerList) return;
      bookPickerList.classList.toggle('hidden', !isOpen);
      bookPickerTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (bookPickerChevron) bookPickerChevron.classList.toggle('rotate-180', isOpen);
    }

    function syncBookPicker(value) {
      if (!bookSelect || !value) return;
      const option = bookSelect.querySelector(`option[value="${value}"]`);
      if (!option) return;
      bookSelect.value = value;
      if (!bookPicker) return;

      const matched = bookOptions.find((item) => item.dataset.value === value);
      if (matched) {
        if (bookPickerTag) bookPickerTag.textContent = matched.dataset.tag || '';
        if (bookPickerLabel) bookPickerLabel.textContent = matched.dataset.label || '';
      }

      bookOptions.forEach((item) => {
        const isSelected = item.dataset.value === value;
        item.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        item.classList.toggle('bg-canvas/80', isSelected);
        const check = item.querySelector('[data-book-option-check]');
        if (check) check.classList.toggle('hidden', !isSelected);
      });
    }

    if (bookPicker && bookPickerTrigger && bookPickerList) {
      bookPickerTrigger.addEventListener('click', () => {
        const isOpen = bookPickerTrigger.getAttribute('aria-expanded') === 'true';
        setBookPickerOpen(!isOpen);
      });

      bookOptions.forEach((item, index) => {
        item.addEventListener('click', () => {
          syncBookPicker(item.dataset.value);
          setBookPickerOpen(false);
          bookPickerTrigger.focus();
        });

        item.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            const next = bookOptions[(index + 1) % bookOptions.length];
            if (next) next.focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const prev = bookOptions[(index - 1 + bookOptions.length) % bookOptions.length];
            if (prev) prev.focus();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            setBookPickerOpen(false);
            bookPickerTrigger.focus();
          }
        });
      });

      bookPickerTrigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          setBookPickerOpen(true);
          const selectedIndex = Math.max(0, bookOptions.findIndex((item) => item.getAttribute('aria-selected') === 'true'));
          if (bookOptions[selectedIndex]) bookOptions[selectedIndex].focus();
        } else if (e.key === 'Escape' && bookPickerTrigger.getAttribute('aria-expanded') === 'true') {
          e.preventDefault();
          e.stopPropagation();
          setBookPickerOpen(false);
        }
      });

      drawer.addEventListener('click', (e) => {
        if (!bookPicker.contains(e.target)) setBookPickerOpen(false);
      });
    }

    function openDrawer(bookId, triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }

      setBookPickerOpen(false);
      if (bookSelect && bookId) syncBookPicker(bookId);
      if (errorBox) errorBox.classList.add('hidden');
      if (formView) formView.classList.remove('hidden');
      if (successView) successView.classList.add('hidden');

      if (typeof drawer.showModal === 'function') {
        if (!drawer.open) drawer.showModal();
      } else {
        drawer.setAttribute('open', '');
      }
      toggleBodyScroll(true);

      const showAnimated = () => {
        drawer.classList.remove('opacity-0', 'translate-x-12');
        drawer.classList.add('opacity-100', 'translate-x-0');
      };

      if (prefersReduced) {
        showAnimated();
      } else {
        requestAnimationFrame(() => requestAnimationFrame(showAnimated));
      }

      const firstInput = drawer.querySelector('[data-contact-form] input');
      if (firstInput) firstInput.focus();
    }

    function closeDrawer() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      drawer.classList.remove('opacity-100', 'translate-x-0');
      drawer.classList.add('opacity-0', 'translate-x-12');

      const finishClose = () => {
        if (typeof drawer.close === 'function' && drawer.open) drawer.close();
        else drawer.removeAttribute('open');
        toggleBodyScroll(false);
        const fallbackFocus = document.querySelector('[data-contact-trigger]:not([data-mobile-drawer-close])');
        if (lastTrigger && typeof lastTrigger.focus === 'function' && !lastTrigger.closest('.hidden')) lastTrigger.focus();
        else if (fallbackFocus) fallbackFocus.focus();
      };

      if (prefersReduced) {
        finishClose();
      } else {
        closeTimer = window.setTimeout(finishClose, 380);
      }
    }

    drawer.addEventListener('close', () => {
      drawer.classList.remove('opacity-100', 'translate-x-0');
      drawer.classList.add('opacity-0', 'translate-x-12');
      toggleBodyScroll(false);
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-contact-trigger]');
      if (!trigger) return;
      e.preventDefault();
      openDrawer(trigger.dataset.bookId, trigger);
    });

    closeBtns.forEach((btn) => btn.addEventListener('click', closeDrawer));

    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) closeDrawer();
    });

    drawer.addEventListener('cancel', (e) => {
      e.preventDefault();
      if (bookPickerTrigger && bookPickerTrigger.getAttribute('aria-expanded') === 'true') {
        setBookPickerOpen(false);
        bookPickerTrigger.focus();
        return;
      }
      closeDrawer();
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameField = form.querySelector('input[name="customer_name"]');
        const phoneField = form.querySelector('input[name="customer_phone"]');
        const name = nameField ? nameField.value.trim() : '';
        const phone = phoneField ? phoneField.value.trim() : '';

        if (!name || !/^(0|\+84)[0-9]{9,10}$/.test(phone.replace(/\s+/g, ''))) {
          if (errorBox) {
            errorBox.textContent = 'Vui lòng điền Họ tên và Số điện thoại hợp lệ để chúng tôi liên hệ.';
            errorBox.classList.remove('hidden');
          }
          return;
        }

        if (errorBox) errorBox.classList.add('hidden');
        if (formView) formView.classList.add('hidden');
        if (successView) successView.classList.remove('hidden');
        if (successHeading) successHeading.focus();
        form.reset();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', closeDrawer);
    }
  }

  // 4. Live Search Overlay
  function initSearchOverlay() {
    const overlay = document.querySelector('[data-search-overlay]');
    if (!overlay) return;

    const triggers = document.querySelectorAll('[data-search-trigger]');
    const closeBtns = overlay.querySelectorAll('[data-search-close]');
    const input = overlay.querySelector('[data-search-input]');
    const resultsEl = overlay.querySelector('[data-search-results]');

    function renderResults(query) {
      const q = query.trim().toLowerCase();
      const matchedBooks = CATALOG.filter((b) => !q || b.title.toLowerCase().includes(q));
      const matchedNews = NEWS.filter((n) => !q || n.title.toLowerCase().includes(q));

      if (!matchedBooks.length && !matchedNews.length) {
        resultsEl.innerHTML = `<p class="text-sm text-ink-muted py-6 text-center">Không tìm thấy sách hoặc bài viết phù hợp với "${query}".</p>`;
        return;
      }

      let html = '';
      if (matchedBooks.length) {
        html += `<p class="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">Sách & Combo</p><div class="space-y-2 mb-5">`;
        html += matchedBooks
          .map(
            (b) => `
            <a href="${b.url}" class="flex items-center justify-between p-3 rounded-lg hover:bg-canvas border border-transparent hover:border-hairline transition-colors duration-200">
              <div>
                <p class="font-display font-medium text-ink">${b.title}</p>
                <p class="text-xs text-ink-muted">${b.edition}</p>
              </div>
              <span class="text-sm font-semibold text-accent">${formatVND(b.price)}</span>
            </a>`
          )
          .join('');
        html += `</div>`;
      }

      if (matchedNews.length) {
        html += `<p class="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">Tin tức & Góc đọc sách</p><div class="space-y-2">`;
        html += matchedNews
          .map(
            (n) => `
            <a href="${n.url}" class="block p-3 rounded-lg hover:bg-canvas transition-colors duration-200">
              <p class="text-sm font-medium text-ink">${n.title}</p>
              <p class="text-xs text-ink-muted mt-0.5">${n.date}</p>
            </a>`
          )
          .join('');
        html += `</div>`;
      }

      resultsEl.innerHTML = html;
    }

    function openSearch() {
      overlay.classList.remove('hidden');
      toggleBodyScroll(true);
      renderResults('');
      setTimeout(() => input && input.focus(), 50);
    }

    function closeSearch() {
      overlay.classList.add('hidden');
      toggleBodyScroll(false);
    }

    triggers.forEach((btn) => btn.addEventListener('click', openSearch));
    closeBtns.forEach((btn) => btn.addEventListener('click', closeSearch));
    if (input) {
      input.addEventListener('input', (e) => renderResults(e.target.value));
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
        closeSearch();
      }
    });
  }

  // 5. Chapter Preview Fullscreen Modal (Aligned with index.html Story Reader)
  function initChapterPreviewModal() {
    const modal = document.querySelector('[data-preview-modal]');
    if (!modal) return;

    const scrollEl = modal.querySelector('.overflow-y-auto');
    const closeBtns = modal.querySelectorAll('[data-preview-close]');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let closeTimer = null;

    function openModal() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      if (scrollEl) scrollEl.scrollTop = 0;
      if (typeof modal.showModal === 'function') {
        if (!modal.open) modal.showModal();
      } else {
        modal.classList.remove('hidden');
      }
      const showAnimated = () => {
        modal.classList.remove('opacity-0');
        modal.classList.add('opacity-100');
      };
      if (prefersReduced) showAnimated();
      else requestAnimationFrame(() => requestAnimationFrame(showAnimated));
    }

    function closeModal(immediate) {
      if (typeof modal.close === 'function') {
        if (!modal.open) return;
        if (closeTimer) {
          clearTimeout(closeTimer);
          closeTimer = null;
        }
        if (immediate || prefersReduced) {
          modal.classList.remove('opacity-100');
          modal.classList.add('opacity-0');
          modal.close();
          return;
        }
        modal.classList.remove('opacity-100');
        modal.classList.add('opacity-0');
        closeTimer = setTimeout(() => {
          if (modal.open) modal.close();
        }, 280);
      } else {
        modal.classList.add('hidden');
      }
    }

    modal.addEventListener('close', () => {
      modal.classList.remove('opacity-100');
      modal.classList.add('opacity-0');
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-preview-open]')) openModal();
    });

    closeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        closeModal(btn.hasAttribute('data-order-trigger'));
      });
    });
  }

  // 6. Edition Pricing Selector (Landing Page)
  function initEditionSelector() {
    const editionButtons = document.querySelectorAll('[data-edition-option]');
    const priceDisplays = document.querySelectorAll('[data-selected-edition-price]');
    const labelDisplay = document.querySelector('[data-selected-edition-label]');
    const specDisplay = document.querySelector('[data-selected-edition-spec]');
    const ctaButtons = document.querySelectorAll('[data-sync-edition-cta]');
    if (!editionButtons.length) return;

    editionButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const label = btn.dataset.editionLabel;
        const price = btn.dataset.editionPrice;
        const spec = btn.dataset.editionSpec;

        editionButtons.forEach((b) => {
          const active = b === btn;
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
          b.classList.toggle('border-accent', active);
          b.classList.toggle('ring-1', active);
          b.classList.toggle('ring-accent', active);
          b.classList.toggle('border-hairline', !active);
          b.classList.toggle('hover:border-ink', !active);
          const priceLine = b.querySelector('p:last-child');
          if (priceLine) {
            priceLine.classList.toggle('text-accent', active);
            priceLine.classList.toggle('text-ink-secondary', !active);
          }
        });

        priceDisplays.forEach((el) => {
          el.textContent = formatVND(parseInt(price, 10));
        });
        if (labelDisplay) labelDisplay.textContent = label;
        if (specDisplay && spec) specDisplay.textContent = spec;

        ctaButtons.forEach((cta) => {
          cta.dataset.editionLabel = label;
          cta.dataset.editionPrice = price;
        });
      });
    });
  }

  // 7. Landing Page Multi-Template Preset Switcher (Demo Switcher)
  function initPresetSwitcher() {
    const switcherBtns = document.querySelectorAll('[data-preset-btn]');
    const heroSection = document.querySelector('[data-landing-hero]');
    const heroBadge = document.querySelector('[data-landing-badge]');
    const heroTitle = document.querySelector('[data-landing-title]');
    const heroSubtitle = document.querySelector('[data-landing-subtitle]');
    if (!switcherBtns.length || !heroSection) return;

    const presets = {
      editorial: {
        sectionClass: 'bg-[#FAF7F2] text-stone-900 border-b border-[#E7E0D5]',
        badgeClass: 'bg-[#F2ECE1] text-orange-900 border border-[#E7E0D5]',
        titleClass: 'font-serif text-stone-900',
        subtitleClass: 'text-stone-600'
      },
      modern: {
        sectionClass: 'bg-zinc-900 text-zinc-100 border-b border-zinc-800',
        badgeClass: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
        titleClass: 'font-sans tracking-tight text-white',
        subtitleClass: 'text-zinc-300'
      },
      visual: {
        sectionClass: 'bg-slate-50 text-slate-900 border-b border-slate-200',
        badgeClass: 'bg-teal-50 text-teal-800 border border-teal-200',
        titleClass: 'font-serif text-slate-900',
        subtitleClass: 'text-slate-600'
      }
    };

    function applyPreset(name) {
      const p = presets[name] || presets.editorial;
      heroSection.className = `py-12 lg:py-20 transition-colors duration-300 ${p.sectionClass}`;
      if (heroBadge) heroBadge.className = `inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-4 ${p.badgeClass}`;
      if (heroTitle) heroTitle.className = `text-3xl lg:text-5xl font-semibold leading-tight mb-4 ${p.titleClass}`;
      if (heroSubtitle) heroSubtitle.className = `text-base lg:text-lg leading-relaxed mb-6 max-w-xl ${p.subtitleClass}`;

      switcherBtns.forEach((btn) => {
        const active = btn.dataset.presetBtn === name;
        btn.classList.toggle('bg-ink', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('bg-surface', !active);
        btn.classList.toggle('text-ink-secondary', !active);
      });
    }

    const urlPreset = new URLSearchParams(window.location.search).get('preset');
    if (urlPreset && presets[urlPreset]) {
      applyPreset(urlPreset);
    }

    switcherBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyPreset(btn.dataset.presetBtn));
    });
  }

  // 8. FAQ Accordion (+) — Single-open
  function initFaqAccordion() {
    const triggers = document.querySelectorAll('[data-faq-trigger]');
    if (!triggers.length) return;

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';

        triggers.forEach((otherBtn) => {
          const shouldOpen = otherBtn === btn && !expanded;
          const otherPanel = otherBtn.parentElement.querySelector('[data-faq-panel]');
          const otherIcon = otherBtn.querySelector('[data-faq-icon]');
          otherBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
          if (otherPanel) {
            otherPanel.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
            otherPanel.classList.toggle('grid-rows-[1fr]', shouldOpen);
            otherPanel.classList.toggle('grid-rows-[0fr]', !shouldOpen);
            otherPanel.classList.toggle('opacity-100', shouldOpen);
            otherPanel.classList.toggle('opacity-0', !shouldOpen);
            otherPanel.classList.toggle('pointer-events-none', !shouldOpen);
          }
          if (otherIcon) otherIcon.textContent = shouldOpen ? '−' : '+';
        });
      });
    });
  }

  // 9. Press & Events Slider (Dấu ấn truyền thông - Hình 4)
  function initPressSlider() {
    const prevBtn = document.querySelector('[data-press-prev]');
    const nextBtn = document.querySelector('[data-press-next]');
    const slides = document.querySelectorAll('[data-press-slide]');
    const status = document.querySelector('[data-press-status]');
    if (!slides.length) return;

    let current = 0;

    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, idx) => {
        slide.classList.toggle('hidden', idx !== current);
      });
      if (status) status.textContent = `${current + 1} / ${slides.length}`;
    }

    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(current + 1));
  }

  // 10. Hero Pill Quick Order Selector (Hình 3)
  function initHeroOrderPill() {
    const selectEl = document.querySelector('[data-hero-book-select]');
    const ctaBtn = document.querySelector('[data-hero-order-btn]');
    if (!selectEl || !ctaBtn) return;

    selectEl.addEventListener('change', () => {
      ctaBtn.dataset.bookId = selectEl.value;
    });
  }

  // 11. Interactive Book Spine Hero (Phương án 3)
  function initHeroSpineSelector() {
    const spines = document.querySelectorAll('[data-spine-btn]');
    const quoteEl = document.querySelector('[data-spine-quote]');
    const titleEl = document.querySelector('[data-spine-title]');
    const linkEl = document.querySelector('[data-spine-link]');
    if (!spines.length || !quoteEl) return;

    spines.forEach((btn) => {
      btn.addEventListener('click', () => {
        spines.forEach((b) => {
          const active = b === btn;
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
          b.classList.toggle('bg-ink', active);
          b.classList.toggle('text-white', active);
          b.classList.toggle('border-ink', active);
          b.classList.toggle('bg-surface', !active);
          b.classList.toggle('text-ink', !active);
          b.classList.toggle('border-hairline', !active);
        });

        quoteEl.textContent = btn.dataset.spineQuote;
        if (titleEl) titleEl.textContent = btn.dataset.spineTitle;
        if (linkEl) linkEl.href = btn.dataset.spineUrl;
      });
    });
  }

  function initNewsletterDemo() {
    const form = document.querySelector('[data-newsletter-form]');
    const status = document.querySelector('[data-newsletter-status]');
    const button = form && form.querySelector('button[type="submit"]');
    if (!form || !status || !button) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      status.classList.remove('hidden');
      button.textContent = 'Bản demo';
      button.disabled = true;
      button.classList.add('opacity-70', 'cursor-not-allowed');
    });
  }

  function initStoryReadingDrawer() {
    const drawer = document.querySelector('[data-reading-drawer]');
    if (!drawer || typeof drawer.showModal !== 'function') return;

    const book = CATALOG.find((item) => item.featuredOnHome);
    if (!book || !Array.isArray(book.featuredStories)) return;

    const categoryEl = drawer.querySelector('[data-reading-category]');
    const titleEl = drawer.querySelector('[data-reading-title]');
    const bodyEl = drawer.querySelector('[data-reading-body]');
    const imageEl = drawer.querySelector('[data-reading-image]');
    const mediaEl = drawer.querySelector('[data-reading-media]');
    const contentEl = drawer.querySelector('[data-reading-content]');
    const creditEl = drawer.querySelector('[data-reading-credit]');
    const scrollEl = drawer.querySelector('.overflow-y-auto');
    const bookLinkEl = drawer.querySelector('[data-reading-book-link]');
    const closeBtns = drawer.querySelectorAll('[data-reading-close]');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let closeTimer = null;

    function openReadingDrawer(index) {
      const story = book.featuredStories[index];
      if (!story) return;
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      const num = String(index + 1).padStart(2, '0');
      if (categoryEl) categoryEl.textContent = num + ' / ' + story.category.toUpperCase();
      if (titleEl) titleEl.textContent = story.title;
      if (bookLinkEl) bookLinkEl.href = book.url;
      if (imageEl && story.image) {
        imageEl.src = story.image;
        imageEl.alt = story.alt || story.title;
      }
      if (creditEl) creditEl.textContent = story.credit || '';
      if (bodyEl) {
        const paragraphs = Array.isArray(story.readingParagraphs) ? story.readingParagraphs : [story.excerpt];
        bodyEl.innerHTML = '';
        paragraphs.forEach((text, pIdx) => {
          const p = document.createElement('p');
          if (pIdx === 0) p.className = 'text-ink font-medium';
          p.textContent = text;
          bodyEl.appendChild(p);
        });
      }
      if (scrollEl) scrollEl.scrollTop = 0;

      if (!drawer.open) {
        drawer.showModal();
      }

      const showAnimated = () => {
        drawer.classList.remove('opacity-0', 'translate-y-3', 'scale-[0.99]');
        drawer.classList.add('opacity-100', 'translate-y-0', 'scale-100');
        if (mediaEl) {
          mediaEl.classList.remove('opacity-0', 'translate-y-4');
          mediaEl.classList.add('opacity-100', 'translate-y-0');
        }
        if (contentEl) {
          contentEl.classList.remove('opacity-0', 'translate-y-4');
          contentEl.classList.add('opacity-100', 'translate-y-0');
        }
      };

      if (prefersReduced) {
        showAnimated();
      } else {
        requestAnimationFrame(() => requestAnimationFrame(showAnimated));
      }
    }

    function closeReadingDrawer(immediate) {
      if (!drawer.open) return;
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      drawer.classList.remove('opacity-100', 'translate-y-0', 'scale-100');
      drawer.classList.add('opacity-0', 'translate-y-3', 'scale-[0.99]');
      if (mediaEl) {
        mediaEl.classList.remove('opacity-100', 'translate-y-0');
        mediaEl.classList.add('opacity-0', 'translate-y-4');
      }
      if (contentEl) {
        contentEl.classList.remove('opacity-100', 'translate-y-0');
        contentEl.classList.add('opacity-0', 'translate-y-4');
      }
      if (immediate || prefersReduced) {
        drawer.close();
        return;
      }
      closeTimer = setTimeout(() => {
        if (drawer.open) drawer.close();
      }, 360);
    }

    drawer.addEventListener('close', () => {
      drawer.classList.remove('opacity-100', 'translate-y-0', 'scale-100');
      drawer.classList.add('opacity-0', 'translate-y-3', 'scale-[0.99]');
      if (mediaEl) {
        mediaEl.classList.remove('opacity-100', 'translate-y-0');
        mediaEl.classList.add('opacity-0', 'translate-y-4');
      }
      if (contentEl) {
        contentEl.classList.remove('opacity-100', 'translate-y-0');
        contentEl.classList.add('opacity-0', 'translate-y-4');
      }
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-story-read]');
      if (!trigger) return;
      const idx = Number(trigger.getAttribute('data-story-read'));
      if (!Number.isNaN(idx)) openReadingDrawer(idx);
    });

    closeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const opensOrder = btn.hasAttribute('data-order-trigger');
        closeReadingDrawer(opensOrder);
      });
    });
  }

  function initEditorialReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    const variants = {
      rise: {
        hidden: ['opacity-0', 'translate-y-12'],
        shown: ['opacity-100', 'translate-y-0'],
        duration: 'duration-[1150ms]'
      },
      curtain: {
        hidden: ['opacity-0', 'translate-y-8', 'scale-[1.08]'],
        shown: ['opacity-100', 'translate-y-0', 'scale-100'],
        duration: 'duration-[1350ms]'
      },
      fan: {
        hidden: ['opacity-0', 'translate-y-12', 'scale-[0.92]'],
        shown: ['opacity-100', 'translate-y-0', 'scale-100'],
        duration: 'duration-[1350ms]'
      },
      left: {
        hidden: ['opacity-0', '-translate-x-10'],
        shown: ['opacity-100', 'translate-x-0'],
        duration: 'duration-[1150ms]'
      },
      right: {
        hidden: ['opacity-0', 'translate-x-10'],
        shown: ['opacity-100', 'translate-x-0'],
        duration: 'duration-[1150ms]'
      }
    };

    items.forEach((el) => {
      const mode = el.getAttribute('data-reveal') || 'rise';
      const cfg = variants[mode] || variants.rise;
      const delay = Number(el.getAttribute('data-reveal-delay') || 0);
      if (delay > 0) el.style.transitionDelay = delay + 'ms';
      el.classList.add('transition-[transform,opacity]', cfg.duration, 'ease-[cubic-bezier(0.16,1,0.3,1)]', ...cfg.hidden);
    });

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const mode = el.getAttribute('data-reveal') || 'rise';
        const cfg = variants[mode] || variants.rise;
        const delay = Number(el.getAttribute('data-reveal-delay') || 0);
        el.classList.remove(...cfg.hidden);
        el.classList.add(...cfg.shown);
        if (delay > 0) {
          setTimeout(() => { el.style.transitionDelay = ''; }, delay + 1450);
        }
        obs.unobserve(el);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -10% 0px' });

    items.forEach((el) => observer.observe(el));
  }

  function initBookShelfShowcase() {
    const countWords = ['', 'Một', 'Hai', 'Ba', 'Bốn', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười'];
    const singleBookCount = CATALOG.filter((item) => item.type !== 'combo').length;
    const countLabel = countWords[singleBookCount] || String(singleBookCount);
    document.querySelectorAll('[data-book-count-word]').forEach((el) => {
      el.textContent = countLabel;
    });

    const track = document.querySelector('[data-shelf-track]');
    if (!track) return;

    const header = document.querySelector('[data-shelf-header]');
    const prevBtn = document.querySelector('[data-shelf-prev]');
    const nextBtn = document.querySelector('[data-shelf-next]');

    const syncTrackInset = () => {
      if (!header) return;
      const rect = header.getBoundingClientRect();
      const padLeft = parseFloat(window.getComputedStyle(header).paddingLeft) || 0;
      const inset = Math.max(16, Math.round(rect.left + padLeft));
      track.style.paddingLeft = inset + 'px';
      track.style.scrollPaddingLeft = inset + 'px';
    };

    syncTrackInset();
    window.addEventListener('resize', syncTrackInset);

    const getStep = () => {
      const card = track.querySelector('article');
      return card ? card.getBoundingClientRect().width + 32 : 360;
    };

    let isDown = false;
    let startX = 0;
    let lastX = 0;
    let lastMoveTime = 0;
    let hasDragged = false;
    let targetLeft = track.scrollLeft;
    let currentLeft = track.scrollLeft;
    let velocity = 0;
    let rafId = null;

    const getMaxLeft = () => Math.max(0, track.scrollWidth - track.clientWidth);

    const tickShelf = () => {
      const maxLeft = getMaxLeft();
      if (!isDown) {
        if (Math.abs(velocity) > 0.25) {
          targetLeft = Math.max(0, Math.min(maxLeft, targetLeft - velocity));
          velocity *= 0.94;
        } else {
          velocity = 0;
        }
      }

      targetLeft = Math.max(0, Math.min(maxLeft, targetLeft));
      const diff = targetLeft - currentLeft;

      if (!isDown && Math.abs(velocity) < 0.25 && Math.abs(diff) < 0.5) {
        currentLeft = targetLeft;
        track.scrollLeft = currentLeft;
        rafId = null;
        return;
      }

      currentLeft += diff * 0.16;
      track.scrollLeft = currentLeft;
      rafId = requestAnimationFrame(tickShelf);
    };

    const ensureLoop = () => {
      if (rafId === null) {
        currentLeft = track.scrollLeft;
        rafId = requestAnimationFrame(tickShelf);
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        velocity = 0;
        targetLeft = track.scrollLeft <= 2 ? getMaxLeft() : Math.max(0, track.scrollLeft - getStep());
        ensureLoop();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        velocity = 0;
        const maxLeft = getMaxLeft();
        targetLeft = track.scrollLeft >= maxLeft - 4 ? 0 : Math.min(maxLeft, track.scrollLeft + getStep());
        ensureLoop();
      });
    }

    track.addEventListener('dragstart', (e) => e.preventDefault());

    track.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isDown = true;
      hasDragged = false;
      startX = e.pageX;
      lastX = e.pageX;
      lastMoveTime = performance.now();
      velocity = 0;
      currentLeft = track.scrollLeft;
      targetLeft = track.scrollLeft;
      ensureLoop();
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const now = performance.now();
      const dx = e.pageX - lastX;
      const dt = Math.max(8, now - lastMoveTime);
      if (Math.abs(e.pageX - startX) > 6) hasDragged = true;
      const instantVel = (dx / dt) * 16;
      velocity = velocity * 0.55 + instantVel * 0.45;
      lastX = e.pageX;
      lastMoveTime = now;
      targetLeft = Math.max(0, Math.min(getMaxLeft(), targetLeft - dx));
      ensureLoop();
    });

    const stopDrag = () => {
      if (!isDown) return;
      isDown = false;
      if (performance.now() - lastMoveTime > 90) velocity = 0;
      else velocity *= 1.35;
      ensureLoop();
      setTimeout(() => { hasDragged = false; }, 50);
    };

    window.addEventListener('mouseup', stopDrag);

    track.addEventListener('click', (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  function initEditorialGlobe() {
    const meridiansEl = document.querySelector('[data-globe-meridians]');
    const parallelsEl = document.querySelector('[data-globe-parallels]');
    if (!meridiansEl) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    const R = 196;
    const CX = 300;
    const CY = 300;
    const TOP_Y = CY - R;
    const BOT_Y = CY + R;
    const TILT_PERSP = 0.24;

    if (parallelsEl) {
      parallelsEl.innerHTML = '';
      const lats = [-75, -60, -45, -30, -23.5, -15, 0, 15, 23.5, 30, 45, 60, 75];
      lats.forEach((deg) => {
        const rad = (deg * Math.PI) / 180;
        const y = CY - R * Math.sin(rad);
        const rx = R * Math.cos(rad);
        const ry = rx * TILT_PERSP;
        const isEquator = deg === 0;
        const isTropic = Math.abs(deg) === 23.5;

        const back = document.createElementNS(svgNS, 'path');
        back.setAttribute('d', `M ${(CX - rx).toFixed(2)} ${y.toFixed(2)} A ${rx.toFixed(2)} ${ry.toFixed(2)} 0 0 1 ${(CX + rx).toFixed(2)} ${y.toFixed(2)}`);
        back.setAttribute('fill', 'none');
        back.setAttribute('stroke-width', isEquator ? '0.65' : '0.45');
        back.setAttribute('stroke-opacity', isEquator ? '0.28' : '0.16');
        back.setAttribute('stroke-dasharray', '2.5 4.5');
        parallelsEl.appendChild(back);

        const front = document.createElementNS(svgNS, 'path');
        front.setAttribute('d', `M ${(CX - rx).toFixed(2)} ${y.toFixed(2)} A ${rx.toFixed(2)} ${ry.toFixed(2)} 0 0 0 ${(CX + rx).toFixed(2)} ${y.toFixed(2)}`);
        front.setAttribute('fill', 'none');
        front.setAttribute('stroke-width', isEquator ? '1.05' : isTropic ? '0.75' : '0.5');
        front.setAttribute('stroke-opacity', isEquator ? '0.75' : isTropic ? '0.55' : '0.35');
        if (isTropic) front.setAttribute('stroke-dasharray', '4 3');
        parallelsEl.appendChild(front);
      });
    }

    const count = 18;
    const paths = [];
    meridiansEl.innerHTML = '';
    for (let i = 0; i < count; i += 1) {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('fill', 'none');
      meridiansEl.appendChild(p);
      paths.push(p);
    }

    let phase = 0;
    let rafId = null;
    let isVisible = true;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const drawFrame = () => {
      for (let i = 0; i < count; i += 1) {
        const theta = phase + (i / count) * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const rx = Math.max(0.5, Math.abs(sinT) * R);
        const sweep = sinT >= 0 ? 1 : 0;
        const isFront = cosT >= 0;
        const isMajor = i % 3 === 0;

        const p = paths[i];
        p.setAttribute('d', `M ${CX} ${TOP_Y} A ${rx.toFixed(2)} ${R} 0 0 ${sweep} ${CX} ${BOT_Y}`);
        if (isFront) {
          p.setAttribute('stroke-width', isMajor ? '0.95' : '0.5');
          p.setAttribute('stroke-opacity', ((isMajor ? 0.42 : 0.22) + cosT * (isMajor ? 0.43 : 0.28)).toFixed(2));
          p.removeAttribute('stroke-dasharray');
        } else {
          p.setAttribute('stroke-width', isMajor ? '0.6' : '0.4');
          p.setAttribute('stroke-opacity', isMajor ? '0.2' : '0.12');
          p.setAttribute('stroke-dasharray', '2.5 4.5');
        }
      }
    };

    const tick = () => {
      if (!isVisible || reduceMotion) {
        rafId = null;
        return;
      }
      phase = (phase + 0.004) % (Math.PI * 2);
      drawFrame();
      rafId = requestAnimationFrame(tick);
    };

    drawFrame();

    if (reduceMotion) return;

    const section = meridiansEl.closest('section');
    if (section && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        isVisible = Boolean(entries[0] && entries[0].isIntersecting);
        if (isVisible && rafId === null) {
          rafId = requestAnimationFrame(tick);
        }
      }, { threshold: 0.05 });
      observer.observe(section);
    } else {
      rafId = requestAnimationFrame(tick);
    }
  }

  function initReaderVoiceSlider() {
    const root = document.querySelector('[data-voice-slider]');
    if (!root) return;

    const voices = [
      {
        num: '01',
        quote: '“Sách giúp đội ngũ quản lý của chúng tôi nhìn rõ cách giữ chuẩn mực chất lượng khi đàm phán với đối tác châu Âu.”',
        author: 'Trần Hoàng',
        role: 'Giám đốc Điều hành · Chế biến Nông sản',
        book: 'Về ấn phẩm: Việt Nam & Thế giới'
      },
      {
        num: '02',
        quote: '“Không lý thuyết suông, từng câu chuyện mang lại góc nhìn thực tế cho người trẻ đang xây dựng doanh nghiệp xuất khẩu.”',
        author: 'Nguyễn Minh',
        role: 'Founder · Đặc sản Vùng miền',
        book: 'Về ấn phẩm: Nông sản Việt Nam & Thế giới'
      }
    ];

    const tabs = Array.from(root.querySelectorAll('[data-voice-tab]'));
    const numEl = root.querySelector('[data-voice-num]');
    const stageEl = root.querySelector('[data-voice-stage]');
    const quoteEl = root.querySelector('[data-voice-quote]');
    const authorEl = root.querySelector('[data-voice-author]');
    const roleEl = root.querySelector('[data-voice-role]');
    const bookEl = root.querySelector('[data-voice-book]');
    const counterEl = root.querySelector('[data-voice-counter]');
    const prevBtn = root.querySelector('[data-voice-prev]');
    const nextBtn = root.querySelector('[data-voice-next]');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentIdx = 0;
    let swapTimer = null;

    const applyVoice = (item) => {
      if (numEl) numEl.textContent = item.num;
      if (quoteEl) quoteEl.textContent = item.quote;
      if (authorEl) authorEl.textContent = item.author;
      if (roleEl) roleEl.textContent = item.role;
      if (bookEl) bookEl.textContent = item.book || '';
      if (counterEl) counterEl.textContent = item.num + ' / ' + String(voices.length).padStart(2, '0');
    };

    const goTo = (idx, animate) => {
      const total = voices.length;
      const nextIdx = ((idx % total) + total) % total;
      if (nextIdx === currentIdx && animate) return;
      currentIdx = nextIdx;

      tabs.forEach((tab, i) => {
        const active = i === currentIdx;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.classList.toggle('opacity-45', !active);
        tab.classList.toggle('hover:opacity-85', !active);
        const bar = tab.querySelector('[data-voice-bar]');
        if (bar) {
          bar.classList.toggle('w-8', active);
          bar.classList.toggle('bg-accent', active);
          bar.classList.toggle('w-4', !active);
          bar.classList.toggle('bg-ink-muted', !active);
        }
      });

      const item = voices[currentIdx];
      if (!animate || !stageEl || reduceMotion) {
        applyVoice(item);
        return;
      }

      clearTimeout(swapTimer);
      stageEl.style.transition = 'opacity 180ms ease-out, transform 200ms ease-out';
      stageEl.style.opacity = '0';
      stageEl.style.transform = 'translateY(12px)';
      swapTimer = setTimeout(() => {
        applyVoice(item);
        stageEl.style.transition = 'none';
        stageEl.style.clipPath = 'inset(0 0 100% 0)';
        stageEl.style.transform = 'translateY(14px)';
        stageEl.style.opacity = '1';
        void stageEl.offsetWidth;
        requestAnimationFrame(() => {
          stageEl.style.transition = 'clip-path 620ms cubic-bezier(0.77, 0, 0.175, 1), transform 620ms cubic-bezier(0.22, 1, 0.36, 1)';
          stageEl.style.clipPath = 'inset(0 0 0% 0)';
          stageEl.style.transform = 'translateY(0)';
        });
      }, 180);
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        goTo(Number(tab.getAttribute('data-voice-tab')) || 0, true);
      });
    });
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIdx - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIdx + 1, true));

    if (stageEl) {
      let touchStartX = 0;
      let touchStartY = 0;
      stageEl.addEventListener('touchstart', (e) => {
        if (!e.touches || !e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      stageEl.addEventListener('touchend', (e) => {
        if (!e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
          goTo(dx < 0 ? currentIdx + 1 : currentIdx - 1, true);
        }
      }, { passive: true });
    }
  }

  function initSmoothInertiaScroll() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = null;
    let lastTime = 0;
    let lastAppliedY = window.scrollY;
    let programmaticUntil = 0;

    const getMaxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const applyScroll = (y) => {
      lastAppliedY = y;
      programmaticUntil = performance.now() + 80;
      window.scrollTo({ top: y, behavior: 'instant' });
    };

    const hasScrollableAncestor = (el) => {
      let node = el && el.nodeType === 1 ? el : null;
      while (node && node !== document.body && node !== document.documentElement) {
        if (node.tagName === 'DIALOG' && node.hasAttribute('open')) return true;
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight + 1) {
          return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const tick = (now) => {
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 1 / 60;
      lastTime = now;

      const maxScroll = getMaxScroll();
      if (targetY > maxScroll) targetY = maxScroll;
      const diff = targetY - currentY;

      if (Math.abs(diff) < 0.35) {
        currentY = targetY;
        applyScroll(currentY);
        rafId = null;
        lastTime = 0;
        return;
      }

      // Lenis-style frame-rate independent exponential damping
      const factor = 1 - Math.exp(-7.2 * dt);
      currentY += diff * factor;
      applyScroll(currentY);
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.metaKey || e.deltaY === 0) return;
      if (document.querySelector('dialog[open]')) return;
      if (hasScrollableAncestor(e.target)) return;
      if (window.__heroSnapLockUntil && Date.now() < window.__heroSnapLockUntil) {
        e.preventDefault();
        currentY = targetY = window.scrollY;
        return;
      }

      e.preventDefault();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 36;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      const multiplier = Math.abs(delta) >= 40 ? 1.15 : 1;

      if (!rafId) {
        currentY = window.scrollY;
        targetY = currentY;
        lastTime = 0;
      }

      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + delta * multiplier));
      if (!rafId) rafId = requestAnimationFrame(tick);
    }, { passive: false });

    window.addEventListener('scroll', () => {
      // Never cancel our own rAF loop on scroll events emitted by applyScroll()
      if (rafId && performance.now() <= programmaticUntil) return;
      if (Math.abs(window.scrollY - lastAppliedY) <= 2) return;

      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
        lastTime = 0;
      }
      currentY = window.scrollY;
      targetY = currentY;
    }, { passive: true });
  }

  function initBookDetailStoryReader() {
    const section = document.querySelector('#doc-thu');
    if (!section) return;

    const listEl = section.querySelector('[data-detail-story-list]');
    if (!listEl) return;

    const featuredBook = CATALOG.find((b) => b.featuredOnHome);
    const stories = Array.isArray(window.__ACTIVE_BOOK_STORIES) && window.__ACTIVE_BOOK_STORIES.length
      ? window.__ACTIVE_BOOK_STORIES
      : (featuredBook && Array.isArray(featuredBook.featuredStories) ? featuredBook.featuredStories : []);
    if (!stories.length) return;

    const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));

    listEl.innerHTML = stories.map((st, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const paras = Array.isArray(st.readingParagraphs) ? st.readingParagraphs : [];
      const lead = st.excerpt || paras[0] || '';
      const restParas = paras.slice(st.excerpt ? 0 : 1);
      const hasMore = restParas.length > 0;
      const spacingClass = idx === 0 ? 'pb-8 lg:pb-10' : 'py-8 lg:py-10';

      return `
        <article class="${spacingClass}" data-story-item>
          <div class="flex flex-col sm:flex-row items-start justify-between gap-6">
            <div class="flex-1 min-w-0">
              <p class="text-xs uppercase tracking-[0.16em] text-ink-muted">${num} · <span class="font-semibold text-ink">${escapeHtml(st.category || 'Đọc thử')}</span></p>
              <h3 class="mt-3 font-display font-medium text-2xl sm:text-[26px] leading-[2.35rem] sm:leading-[2.85rem] text-ink">${escapeHtml(st.title || '')}</h3>
              <p class="mt-3 text-sm sm:text-base leading-[1.7] text-ink-secondary">${escapeHtml(lead)}</p>
              ${hasMore ? `
                <div data-story-full aria-hidden="true" class="grid grid-rows-[0fr] opacity-0 pointer-events-none transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none">
                  <div class="overflow-hidden">
                    <div class="mt-4 pt-4 border-t border-hairline/70 space-y-3.5 text-sm sm:text-base leading-[1.8] text-ink-secondary">
                      ${restParas.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
                    </div>
                  </div>
                </div>
                <button type="button" data-story-toggle aria-expanded="false" class="mt-4 min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:text-accent-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  <span data-toggle-label>Đọc tiếp câu chuyện</span>
                  <svg data-toggle-icon class="w-3.5 h-3.5 shrink-0 transition-transform duration-300" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </button>
              ` : ''}
            </div>
            ${st.image ? `
              <figure class="w-full sm:w-44 md:w-52 shrink-0 aspect-[4/3] overflow-hidden bg-canvas shadow-[0_16px_32px_-18px_rgba(13,27,42,0.22)]">
                <img src="${escapeHtml(st.image)}" alt="${escapeHtml(st.alt || st.title || '')}" loading="lazy" decoding="async" class="h-full w-full object-cover">
              </figure>
            ` : ''}
          </div>
        </article>`;
    }).join('');

    const toggleButtons = listEl.querySelectorAll('[data-story-toggle]');
    toggleButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';

        toggleButtons.forEach((otherBtn) => {
          const otherItem = otherBtn.closest('[data-story-item]');
          const otherFull = otherItem && otherItem.querySelector('[data-story-full]');
          const otherLabel = otherBtn.querySelector('[data-toggle-label]');
          const otherIcon = otherBtn.querySelector('[data-toggle-icon]');
          const shouldOpen = otherBtn === btn && !isOpen;
          if (otherFull) {
            otherFull.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
            otherFull.classList.toggle('grid-rows-[1fr]', shouldOpen);
            otherFull.classList.toggle('grid-rows-[0fr]', !shouldOpen);
            otherFull.classList.toggle('opacity-100', shouldOpen);
            otherFull.classList.toggle('opacity-0', !shouldOpen);
            otherFull.classList.toggle('pointer-events-none', !shouldOpen);
          }
          otherBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
          if (otherLabel) otherLabel.textContent = shouldOpen ? 'Thu gọn' : 'Đọc tiếp câu chuyện';
          if (otherIcon) otherIcon.classList.toggle('rotate-180', shouldOpen);
        });
      });
    });
  }

  function initBookDetailGallery() {
    const gallery = document.querySelector('[data-detail-gallery]');
    if (!gallery) return;

    const slides = Array.from(gallery.querySelectorAll('[data-gallery-slide]'));
    const stage = gallery.querySelector('[data-gallery-stage]');
    const prevBtn = gallery.querySelector('[data-gallery-prev]');
    const nextBtn = gallery.querySelector('[data-gallery-next]');
    const counterEl = gallery.querySelector('[data-gallery-counter]');
    const captionEl = gallery.querySelector('[data-gallery-caption]');
    if (!slides.length) return;

    const captions = ['Bìa sách 3D', 'Ảnh thực tế 01', 'Ảnh thực tế 02'];
    let currentIdx = 0;

    const goTo = (nextIdx) => {
      const total = slides.length;
      currentIdx = ((nextIdx % total) + total) % total;

      slides.forEach((slide, idx) => {
        const active = idx === currentIdx;
        slide.classList.toggle('opacity-100', active);
        slide.classList.toggle('scale-100', active);
        slide.classList.toggle('z-10', active);
        slide.classList.toggle('pointer-events-auto', active);
        slide.classList.toggle('opacity-0', !active);
        slide.classList.toggle('scale-95', !active);
        slide.classList.toggle('z-0', !active);
        slide.classList.toggle('pointer-events-none', !active);
      });

      if (counterEl) {
        counterEl.textContent = String(currentIdx + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
      }
      if (captionEl) {
        captionEl.textContent = captions[currentIdx] || ('Ảnh ' + (currentIdx + 1));
      }
    };

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIdx + 1));

    if (stage) {
      let dragStartX = null;
      stage.addEventListener('pointerdown', (e) => { dragStartX = e.clientX; });
      window.addEventListener('pointerup', (e) => {
        if (dragStartX === null) return;
        const dx = e.clientX - dragStartX;
        dragStartX = null;
        if (Math.abs(dx) > 40) goTo(dx < 0 ? currentIdx + 1 : currentIdx - 1);
      });
    }

    goTo(0);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDynamicBookRoute();
    initBookDetailGallery();
    initBookDetailStoryReader();
    initHomeEditorialContent();
    initStoryReadingDrawer();
    initBookShelfShowcase();
    initComboBoxsetSwitcher();
    initEditorialGlobe();
    initReaderVoiceSlider();
    initEditorialReveal();
    initDepthParallax();
    initSmoothInertiaScroll();
    initMobileMenu();
    initBookMasonry();
    initQuickFilter();
    initContactDrawer();
    initSearchOverlay();
    initChapterPreviewModal();
    initEditionSelector();
    initPresetSwitcher();
    initFaqAccordion();
    initPressSlider();
    initHeroOrderPill();
    initHeroSpineSelector();
    initNewsletterDemo();
    initBook3DTilt();
    initBackToTop();
    initSmartHeader();
  });

  function initComboBoxsetSwitcher() {
    const sections = document.querySelectorAll('[data-combo-boxset]');
    if (!sections.length) return;

    const COMBO_LIST = [
      {
        id: 'combo-chao-lua',
        buyUrl: 'https://kcoffee.vn/sach/combo-sach-chao-lua-kinh-doanh/',
        eyebrow: 'Boxset đóng hộp · 4 cuốn tiếng Việt',
        title: 'Chảo Lửa Kinh Doanh',
        desc: 'Bộ 4 ấn phẩm tiếng Việt đúc kết từ thực chiến khởi nghiệp, tư duy sáng tạo trước biến động thị trường đến hành trình đưa nông sản Việt Nam vươn ra thế giới — từ <span class="text-white">Sáng tạo không giới hạn</span> đến <span class="text-white">Việt Nam &amp; Thế giới</span>.',
        perks: ['Hộp cứng 4 ấn phẩm tiếng Việt', 'Tùy chọn chữ ký tác giả', 'Quà tặng doanh nghiệp']
      },
      {
        id: 'combo-hoa-hong',
        buyUrl: 'https://kcoffee.vn/sach/combo-sach-hoa-hong-nhieu-gai/',
        eyebrow: 'Boxset đóng hộp · 2 cuốn mới nhất',
        title: 'Hoa Hồng Nhiều Gai',
        desc: 'Bộ đôi ấn phẩm mới nhất gồm <span class="text-white">Nông sản Việt Nam &amp; Thế giới</span> và <span class="text-white">Việt Nam &amp; Thế giới</span> — câu chuyện vượt qua áp lực thương trường để giữ chuẩn mực và đưa nông sản Việt ra toàn cầu.',
        perks: ['Hộp cứng 2 ấn phẩm mới nhất', 'Tùy chọn chữ ký tác giả', 'Gọn nhẹ, dễ biếu tặng']
      }
    ];

    sections.forEach((section) => {
      const prevBtns = Array.from(section.querySelectorAll('[data-combo-prev]'));
      const nextBtns = Array.from(section.querySelectorAll('[data-combo-next]'));
      const stepBtns = Array.from(section.querySelectorAll('[data-combo-step]'));
      const barEl = section.querySelector('[data-combo-bar]');
      const visuals = Array.from(section.querySelectorAll('[data-combo-visual]'));
      const copyBox = section.querySelector('[data-combo-copy]');
      const eyebrowEl = section.querySelector('[data-combo-eyebrow]');
      const titleEl = section.querySelector('[data-combo-title]');
      const descEl = section.querySelector('[data-combo-desc]');
      const perksEl = section.querySelector('[data-combo-perks]');
      const buyLink = section.querySelector('[data-combo-buy-link]');
      const ctaBtn = section.querySelector('[data-combo-cta]');
      const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let activeIndex = 0;
      let swapTimer = null;

      const applyCopy = (data) => {
        if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.innerHTML = data.desc;
        if (perksEl) {
          perksEl.innerHTML = data.perks
            .map((text) => `<li class="inline-flex items-center gap-2"><span class="w-1 h-1 rounded-full bg-accent-soft" aria-hidden="true"></span><span>${text}</span></li>`)
            .join('');
        }
        if (buyLink && data.buyUrl) buyLink.href = data.buyUrl;
        if (ctaBtn) ctaBtn.setAttribute('data-book-id', data.id);
      };

      const renderCombo = (idx) => {
        const nextIndex = ((idx % COMBO_LIST.length) + COMBO_LIST.length) % COMBO_LIST.length;
        if (nextIndex === activeIndex && swapTimer === null) return;
        activeIndex = nextIndex;
        const data = COMBO_LIST[activeIndex];
        if (!data) return;

        visuals.forEach((vis) => {
          const active = vis.getAttribute('data-combo-visual') === data.id;
          vis.setAttribute('aria-hidden', active ? 'false' : 'true');
          vis.classList.toggle('opacity-100', active);
          vis.classList.toggle('scale-100', active);
          vis.classList.toggle('translate-y-0', active);
          vis.classList.toggle('opacity-0', !active);
          vis.classList.toggle('scale-95', !active);
          vis.classList.toggle('translate-y-3', !active);
          vis.classList.toggle('pointer-events-none', !active);
        });

        stepBtns.forEach((btn) => {
          const isStep = Number(btn.getAttribute('data-combo-step')) === activeIndex;
          btn.classList.toggle('text-white', isStep);
          btn.classList.toggle('text-white/40', !isStep);
          btn.classList.toggle('hover:text-white/80', !isStep);
        });

        if (barEl) {
          barEl.classList.toggle('translate-x-0', activeIndex === 0);
          barEl.classList.toggle('translate-x-full', activeIndex === 1);
        }

        if (swapTimer) {
          clearTimeout(swapTimer);
          swapTimer = null;
        }

        if (!copyBox || prefersReduced) {
          applyCopy(data);
          return;
        }

        copyBox.classList.add('opacity-0', 'translate-y-2');
        swapTimer = window.setTimeout(() => {
          swapTimer = null;
          applyCopy(data);
          requestAnimationFrame(() => {
            copyBox.classList.remove('opacity-0', 'translate-y-2');
          });
        }, 170);
      };

      prevBtns.forEach((btn) => btn.addEventListener('click', () => renderCombo(activeIndex - 1)));
      nextBtns.forEach((btn) => btn.addEventListener('click', () => renderCombo(activeIndex + 1)));
      stepBtns.forEach((btn) => {
        btn.addEventListener('click', () => renderCombo(Number(btn.getAttribute('data-combo-step')) || 0));
      });
    });
  }

  function initDepthParallax() {
    const els = Array.from(document.querySelectorAll('[data-parallax-y]'));
    if (!els.length) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafPending = false;

    const update = () => {
      rafPending = false;
      const vh = window.innerHeight || 1;
      els.forEach((el) => {
        const container = el.closest('section, footer') || el;
        const rect = container.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;

        const range = Number(el.getAttribute('data-parallax-y')) || 20;
        const progress = ((rect.top + rect.height * 0.5) - vh * 0.5) / (vh * 0.5 + rect.height * 0.5);
        const clamped = Math.max(-1, Math.min(1, progress));
        el.style.translate = `0 ${(clamped * range).toFixed(2)}px`;
      });
    };

    const schedule = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
  }

  function initSmartHeader() {
    const header = document.querySelector('[data-site-header]');
    if (!header) return;

    const blurLayer = header.querySelector('[data-header-blur]');
    const brand = header.querySelector('[data-header-brand]');
    const navGroups = header.querySelectorAll('[data-header-nav-group]');
    const navLinks = header.querySelectorAll('[data-header-nav]');
    const slashes = header.querySelectorAll('[data-header-slash]');
    const ctaBtn = header.querySelector('[data-header-cta]');
    const menuToggle = header.querySelector('[data-mobile-menu-toggle]');
    const authorSection = document.getElementById('tac-gia');
    let rafPending = false;

    const alwaysSolid = header.dataset.headerMode === 'solid';

    const syncHeader = () => {
      rafPending = false;
      const triggerY = authorSection
        ? Math.max(80, authorSection.offsetTop - header.offsetHeight - 8)
        : 48;
      const scrolled = alwaysSolid || window.scrollY >= triggerY;

      header.classList.toggle('text-white', !scrolled);
      header.classList.toggle('bg-surface', scrolled);
      header.classList.toggle('text-ink', scrolled);
      header.classList.toggle('shadow-[0_6px_24px_-12px_rgba(10,36,84,0.12)]', scrolled);

      if (blurLayer) {
        blurLayer.classList.toggle('opacity-100', !scrolled);
        blurLayer.classList.toggle('opacity-0', scrolled);
      }

      if (brand) {
        brand.classList.toggle('text-white', !scrolled);
        brand.classList.toggle('hover:text-accent-soft', !scrolled);
        brand.classList.toggle('text-ink', scrolled);
        brand.classList.toggle('hover:text-accent', scrolled);
      }

      navGroups.forEach((g) => {
        g.classList.toggle('text-white/90', !scrolled);
        g.classList.toggle('text-ink-secondary', scrolled);
      });

      navLinks.forEach((link) => {
        link.classList.toggle('hover:text-white', !scrolled);
        link.classList.toggle('hover:text-ink', scrolled);
      });

      slashes.forEach((s) => {
        s.classList.toggle('text-white/35', !scrolled);
        s.classList.toggle('text-hairline', scrolled);
      });

      if (ctaBtn) {
        ctaBtn.classList.toggle('border-white/60', !scrolled);
        ctaBtn.classList.toggle('text-white', !scrolled);
        ctaBtn.classList.toggle('hover:bg-white', !scrolled);
        ctaBtn.classList.toggle('hover:text-ink', !scrolled);
        ctaBtn.classList.toggle('border-ink', scrolled);
        ctaBtn.classList.toggle('text-ink', scrolled);
        ctaBtn.classList.toggle('hover:bg-ink', scrolled);
        ctaBtn.classList.toggle('hover:text-white', scrolled);
      }

      if (menuToggle) {
        menuToggle.classList.toggle('text-white', !scrolled);
        menuToggle.classList.toggle('text-ink', scrolled);
      }
    };

    const scheduleSync = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(syncHeader);
      }
    };

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync);
    syncHeader();
  }

  function initBackToTop() {
    const btn = document.querySelector('[data-back-to-top]');
    if (!btn) return;
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const toggleVisibility = () => {
      const visible = window.scrollY > 420;
      btn.classList.toggle('opacity-0', !visible);
      btn.classList.toggle('pointer-events-none', !visible);
      btn.classList.toggle('translate-y-3', !visible);
      btn.classList.toggle('opacity-100', visible);
      btn.classList.toggle('translate-y-0', visible);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  function initBook3DTilt() {
    const books = document.querySelectorAll('[data-book-3d]');
    if (!books.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    books.forEach((book) => {
      const wrapper = book.closest('a, [data-gallery-slide]') || book.parentElement;
      if (!wrapper) return;

      wrapper.addEventListener('pointermove', (e) => {
        const rect = wrapper.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        book.style.transition = 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)';
        book.style.transform = `rotateY(${(nx * 9).toFixed(2)}deg) rotateX(${(-ny * 6).toFixed(2)}deg) scale(1.03)`;
      });

      wrapper.addEventListener('pointerleave', () => {
        book.style.transition = '';
        book.style.transform = '';
      });
    });
  }
})();
