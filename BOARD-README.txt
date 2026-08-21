IDF 게시판 패치 v1

추가 파일
- pages/notice.html : 공지사항 게시판
- pages/community.html : 자유게시판
- pages/board-post.html : 글 상세보기 및 댓글
- pages/board-write.html : 자유게시판 글쓰기
- assets/css/board.css : 게시판 전용 디자인
- assets/js/board.js : 검색/조회/글쓰기/댓글 기능

현재 방식
- 별도 서버 없이 바로 테스트할 수 있도록 브라우저 localStorage를 사용합니다.
- 같은 브라우저에서는 글쓰기, 조회수, 댓글이 저장됩니다.
- 여러 방문자가 같은 게시글을 공유하는 '온라인 공용 게시판'으로 사용하려면 다음 단계에서 Supabase DB 연결이 필요합니다.

GitHub 업로드
위 파일들을 idf 저장소의 같은 경로에 업로드하면 됩니다.
