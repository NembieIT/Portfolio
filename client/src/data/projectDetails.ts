import type { ProjectDto } from '@shared/index';
import type { Locale } from '../i18n/translations';

export type ProcessStep = {
  step: string;
  title: string;
  detail: string;
};

export type ProjectDetailContent = {
  summary: string;
  focus: string;
  highlights: readonly string[];
  process: readonly ProcessStep[];
};

type LocalizedProjectDetail = Record<Locale, ProjectDetailContent>;

const PROJECT_DETAILS_BY_TITLE: Record<string, LocalizedProjectDetail> = {
  ChatTime: {
    en: {
      summary:
        'A full-stack real-time messaging platform engineered for instant, low-latency conversations over WebSocket while keeping user accounts and sessions protected with JWT authentication.',
      focus:
        'Synchronizing live WebSocket message delivery with reliable MongoDB persistence and a clean, reusable React component architecture.',
      highlights: [
        'Built the bi-directional real-time messaging channel powered by WebSocket.',
        'Implemented stateless JWT authentication to protect user sessions and REST endpoints.',
        'Designed the modular ExpressJS REST API and structured MongoDB persistence.',
        'Developed the responsive ReactJS interface from reusable UI components.',
      ],
      process: [
        {
          step: '01',
          title: 'Data Modeling & Auth Flow',
          detail:
            'Designed MongoDB collections for users and messages, along with JWT token issuance and middleware verification.',
        },
        {
          step: '02',
          title: 'ExpressJS API & WebSocket Layer',
          detail:
            'Built clean REST endpoints for authentication and message history, wired to a live WebSocket server for instant delivery.',
        },
        {
          step: '03',
          title: 'Responsive React Interface',
          detail:
            'Crafted reusable chat views, message threads, and responsive layouts that adapt smoothly across desktop and mobile.',
        },
      ],
    },
    vi: {
      summary:
        'Nền tảng nhắn tin thời gian thực full-stack cho phép trò chuyện tức thì qua WebSocket, đồng thời bảo vệ phiên đăng nhập và tài khoản bằng xác thực JWT.',
      focus:
        'Đồng bộ luồng tin nhắn WebSocket tức thì với lưu trữ MongoDB ổn định và cấu trúc component ReactJS tái sử dụng.',
      highlights: [
        'Xây dựng kênh nhắn tin thời gian thực hai chiều qua WebSocket với độ trễ thấp.',
        'Triển khai xác thực JWT an toàn để bảo vệ phiên người dùng và các REST endpoint.',
        'Thiết kế REST API ExpressJS tách lớp rõ ràng cùng cấu trúc lưu trữ MongoDB.',
        'Phát triển giao diện ReactJS responsive từ các component tái sử dụng.',
      ],
      process: [
        {
          step: '01',
          title: 'Thiết kế Schema & Luồng xác thực',
          detail:
            'Xây dựng collection MongoDB cho người dùng và tin nhắn, kết hợp cơ chế cấp và kiểm tra JWT.',
        },
        {
          step: '02',
          title: 'REST API ExpressJS & WebSocket',
          detail:
            'Triển khai REST API cho xác thực, lịch sử hội thoại và kết nối WebSocket để đẩy tin nhắn tức thì.',
        },
        {
          step: '03',
          title: 'Giao diện React Responsive',
          detail:
            'Hoàn thiện các component khung chat tái sử dụng, tối ưu trải nghiệm sử dụng tự nhiên trên cả desktop và mobile.',
        },
      ],
    },
  },
  SmartChefAI: {
    en: {
      summary:
        'An end-to-end AI kitchen assistant that detects food ingredients from uploaded photos using YOLOv8 and recommends matching recipes within seconds.',
      focus:
        'Bridging a fast Python computer-vision inference pipeline with an intuitive ReactJS web experience.',
      highlights: [
        'Integrated the YOLOv8 computer-vision model to recognize food ingredients from images.',
        'Built the recipe matching and suggestion flow returning relevant dishes in seconds.',
        'Developed the Python computer-vision backend pipeline exposed to the web client.',
        'Created the interactive ReactJS frontend for photo uploads and recipe discovery.',
      ],
      process: [
        {
          step: '01',
          title: 'YOLOv8 Recognition Pipeline',
          detail:
            'Configured and integrated the YOLOv8 computer-vision model in Python to identify ingredients accurately from user photos.',
        },
        {
          step: '02',
          title: 'Recipe Matching Logic',
          detail:
            'Mapped detected ingredient sets to matching recipes so users immediately see practical dishes they can cook.',
        },
        {
          step: '03',
          title: 'ReactJS Frontend Integration',
          detail:
            'Built a clean ReactJS interface for uploading images, reviewing detected ingredients, and browsing suggested recipes.',
        },
      ],
    },
    vi: {
      summary:
        'Trợ lý bếp thông minh ứng dụng AI từ đầu đến cuối: nhận diện nguyên liệu thực phẩm từ ảnh chụp bằng YOLOv8 và gợi ý món ăn phù hợp chỉ trong vài giây.',
      focus:
        'Kết nối pipeline computer vision bằng Python với giao diện web ReactJS trực quan, dễ thao tác.',
      highlights: [
        'Tích hợp mô hình YOLOv8 để nhận diện tự động nguyên liệu thực phẩm từ ảnh chụp.',
        'Xây dựng luồng đối chiếu và gợi ý công thức món ăn phù hợp trong vài giây.',
        'Phát triển pipeline xử lý computer vision bằng Python kết nối với web client.',
        'Thiết kế giao diện ReactJS trực quan cho phép tải ảnh, xem kết quả và chọn món.',
      ],
      process: [
        {
          step: '01',
          title: 'Pipeline nhận diện YOLOv8',
          detail:
            'Tích hợp mô hình YOLOv8 trên Python để trích xuất danh sách nguyên liệu từ ảnh chụp thực phẩm.',
        },
        {
          step: '02',
          title: 'Đối chiếu & Gợi ý món ăn',
          detail:
            'Xây dựng logic ghép nhóm nguyên liệu nhận diện được với danh sách món ăn tương ứng.',
        },
        {
          step: '03',
          title: 'Kết nối giao diện ReactJS',
          detail:
            'Thiết kế giao diện tải ảnh, hiển thị nhãn nguyên liệu và trình bày công thức rõ ràng cho người dùng.',
        },
      ],
    },
  },
  'Task Manager': {
    en: {
      summary:
        'A role-based task management application featuring full CRUD workflows, JWT-secured Spring Boot APIs, predictable Zustand client state, MySQL persistence, and Docker containerization.',
      focus:
        'Maintaining strict role-based boundaries, clean state synchronization, and reproducible deployment across backend, database, and frontend.',
      highlights: [
        'Built role-based task boards with complete create, read, update, and delete flows.',
        'Developed the Java Spring Boot REST API secured with JWT authentication.',
        'Architected predictable frontend state management using ReactJS and Zustand.',
        'Configured MySQL persistence and containerized the full workflow with Docker.',
      ],
      process: [
        {
          step: '01',
          title: 'Relational Schema & Role Design',
          detail:
            'Modeled users, roles, and task boards in MySQL with clear ownership and permission rules.',
        },
        {
          step: '02',
          title: 'Spring Boot & JWT Security',
          detail:
            'Implemented RESTful CRUD endpoints in Java Spring Boot protected by stateless JWT validation.',
        },
        {
          step: '03',
          title: 'React + Zustand & Dockerization',
          detail:
            'Built predictable board state management with Zustand on ReactJS and packaged the full stack with Docker.',
        },
      ],
    },
    vi: {
      summary:
        'Ứng dụng quản lý công việc theo vai trò với đầy đủ luồng CRUD, API Java Spring Boot bảo mật JWT, quản lý state dự đoán được bằng Zustand, cơ sở dữ liệu MySQL và đóng gói trọn bộ bằng Docker.',
      focus:
        'Đảm bảo phân quyền theo vai trò chặt chẽ, đồng bộ state rõ ràng ở frontend và khả năng triển khai đồng nhất qua Docker.',
      highlights: [
        'Xây dựng bảng quản lý công việc theo vai trò với đầy đủ luồng Thêm / Xem / Sửa / Xóa.',
        'Phát triển REST API bằng Java Spring Boot bảo mật với xác thực JWT.',
        'Thiết kế quản lý state dự đoán được trên ReactJS kết hợp Zustand.',
        'Tổ chức cơ sở dữ liệu MySQL và đóng gói toàn bộ quy trình chạy bằng Docker.',
      ],
      process: [
        {
          step: '01',
          title: 'Thiết kế CSDL MySQL & Phân quyền',
          detail:
            'Tổ chức bảng dữ liệu người dùng, vai trò và công việc trong MySQL với ràng buộc rõ ràng.',
        },
        {
          step: '02',
          title: 'Backend Spring Boot & JWT',
          detail:
            'Xây dựng các REST API CRUD trên Java Spring Boot và lớp bảo mật xác thực qua JWT.',
        },
        {
          step: '03',
          title: 'Frontend Zustand & Đóng gói Docker',
          detail:
            'Phát triển giao diện ReactJS kết hợp Zustand để quản lý state gọn gàng và container hóa toàn hệ thống với Docker.',
        },
      ],
    },
  },
  'Bookstore with RAG-Based Semantic Search': {
    en: {
      summary:
        'An online bookstore built for a ~1,500-title catalog, combining full e-commerce operations with semantic search, a natural-language book advisor, and RAG-based document Q&A grounded in uploaded PDFs.',
      focus:
        'Keeping every AI answer grounded in real catalog and document context — with page citations, guarded responses, and atomic checkout that never oversells stock.',
      highlights: [
        'Implemented semantic book search over the catalog using Qdrant vectors and Spring AI embeddings.',
        'Built a natural-language advisor that explains each recommendation and links to the book detail page.',
        'Added PDF document Q&A with RAG retrieval and exact page citations readers can verify.',
        'Secured checkout with atomic stock locking and JWT role-based access control.',
        'Added guardrails against hallucination and copyright violations, with honest answers when context is missing.',
      ],
      process: [
        {
          step: '01',
          title: 'Modular Backend & Data Model',
          detail:
            'Split the Spring Boot 3.5 / Java 21 backend into business modules, modeled the bookstore schema, and managed every change through Flyway migrations.',
        },
        {
          step: '02',
          title: 'Vector Indexing & RAG Pipeline',
          detail:
            'Extracted PDF text with Apache PDFBox, chunked it into searchable passages, embedded them with Spring AI, and indexed the vectors in Qdrant for retrieval.',
        },
        {
          step: '03',
          title: 'Storefront, AI UI & Safe Checkout',
          detail:
            'Built the React 19 + TypeScript SPA with a streaming advisor chat and cited answers, then wired transactional order placement with stock locking.',
        },
      ],
    },
    vi: {
      summary:
        'Nhà sách trực tuyến phục vụ kho ~1.500 đầu sách, kết hợp đầy đủ nghiệp vụ thương mại điện tử với tìm kiếm ngữ nghĩa, trợ lý tư vấn sách bằng ngôn ngữ tự nhiên và hỏi đáp tài liệu PDF theo RAG.',
      focus:
        'Giữ mọi câu trả lời AI bám vào dữ liệu sách và tài liệu thật — có trích dẫn số trang, rào chắn an toàn và đặt hàng nguyên tử không bán vượt tồn kho.',
      highlights: [
        'Xây dựng tìm kiếm sách ngữ nghĩa trên toàn kho sách bằng véc-tơ Qdrant và embedding qua Spring AI.',
        'Phát triển trợ lý tư vấn bằng ngôn ngữ tự nhiên, giải thích lý do gợi ý và dẫn trực tiếp tới trang chi tiết sách.',
        'Bổ sung hỏi đáp tài liệu PDF với truy xuất RAG và trích dẫn số trang để độc giả đối chiếu.',
        'Bảo vệ luồng đặt hàng bằng giao dịch nguyên tử có khóa tồn kho và phân quyền JWT.',
        'Thêm rào chắn chống bịa đặt, vi phạm bản quyền và trả lời trung thực khi thiếu ngữ cảnh.',
      ],
      process: [
        {
          step: '01',
          title: 'Backend mô-đun & CSDL',
          detail:
            'Chia backend Spring Boot 3.5 / Java 21 thành các phân hệ theo miền nghiệp vụ, mô hình hóa CSDL nhà sách và quản lý thay đổi bằng Flyway.',
        },
        {
          step: '02',
          title: 'Đánh chỉ mục véc-tơ & RAG',
          detail:
            'Trích văn bản PDF bằng Apache PDFBox, chia đoạn, tạo embedding với Spring AI và nạp véc-tơ vào Qdrant để truy xuất ngữ nghĩa.',
        },
        {
          step: '03',
          title: 'Storefront, AI & Đặt hàng an toàn',
          detail:
            'Xây dựng SPA React 19 + TypeScript với khung chat streaming và câu trả lời có trích dẫn, kết nối đặt hàng giao dịch có khóa tồn kho.',
        },
      ],
    },
  },
};

export function getProjectDetailContent(
  project: ProjectDto,
  locale: Locale,
  localizedDescription: string,
): ProjectDetailContent {
  const entry = PROJECT_DETAILS_BY_TITLE[project.title];
  if (entry) return entry[locale];

  const stackItems = project.tech
    .split('•')
    .map((item) => item.trim())
    .filter(Boolean);

  if (locale === 'vi') {
    return {
      summary: localizedDescription,
      focus: `Phát triển trọn vẹn ứng dụng thuộc nhóm ${project.category} với trọng tâm vào API ổn định và giao diện dễ sử dụng.`,
      highlights: stackItems.map((item) => `Ứng dụng ${item} trong kiến trúc sản phẩm.`),
      process: [
        {
          step: '01',
          title: 'Phân tích & Thiết kế hệ thống',
          detail: 'Xác định cấu trúc dữ liệu, luồng nghiệp vụ và giao diện người dùng.',
        },
        {
          step: '02',
          title: 'Phát triển & Tích hợp',
          detail: `Xây dựng hoàn chỉnh các thành phần với ${project.tech}.`,
        },
      ],
    };
  }

  return {
    summary: localizedDescription,
    focus: `End-to-end delivery for a ${project.category} application focused on clean APIs and intuitive UI.`,
    highlights: stackItems.map((item) => `Built with ${item} across the application stack.`),
    process: [
      {
        step: '01',
        title: 'Architecture & Schema Design',
        detail: 'Defined data models, API contracts, and core user flows.',
      },
      {
        step: '02',
        title: 'Implementation & Delivery',
        detail: `Engineered and connected the full workflow using ${project.tech}.`,
      },
    ],
  };
}
