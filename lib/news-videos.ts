/**
 * 소식 글에 붙는 영상.
 *
 * 소식 사진은 관리 화면에서 올리지만(버킷이 사진 형식만 받는다), 영상은 여기 적는다.
 * 대표님 휴대폰 영상은 HEVC 라 일부 브라우저에서 재생되지 않아, 받은 영상을 H.264(720p)로 바꾸고
 * 대표 장면(poster)을 뽑아 `public/video/news/` 에 넣은 뒤 글 id 에 묶는다.
 * 목록·공유 이미지는 글의 첫 사진이 맡으므로, 영상 글도 사진 한 장은 관리 화면에서 올린다.
 */
export type NewsVideo = {
  src: string;
  poster: string;
  /** 화면에 안 보이는 설명 — 무엇을 찍은 영상인지 한 줄. */
  label: string;
};

/** 글 id → 영상 목록. 글을 지우면 여기 항목도 지운다(남아 있어도 화면에는 나오지 않는다). */
export const newsVideos: Record<string, NewsVideo[]> = {};
