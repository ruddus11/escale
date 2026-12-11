# Escale 검증·안정화 컨텍스트 노트

## 2026-12-11 기준선
- 환경은 Node 22, TZ는 UTC. 모바일은 테스트 69파일 749건과 타입 검사가 모두 통과한다. 루트 타입 검사도 통과한다.
- 루트 `npm test`는 70파일 중 5파일, 536건 중 7건이 실패한다.

## 실패 원인 분류
### A. 시간대 의존 (6건) — `TZ=Asia/Seoul`로 돌리면 통과함을 확인
- `src/domain/time/format.test.ts` 2건. "기기 시간대와 무관하게"라는 이름과 달리 기기 시간대에 의존한다.
- `src/domain/workspace/tripForm.test.ts` 1건
- `src/features/schedule/RestaurantSheet.test.tsx` 1건
- `src/features/today/NextMoveCard.test.tsx` 2건
- 개발자 기기가 한국 시간대라서 드러나지 않은 것으로 보인다. 추정이며 커밋 이력으로 확인하지 않았다.
- 선택지 1. 테스트 환경에서 TZ를 고정한다. (vitest 설정 한 줄, 가장 단순)
- 선택지 2. 각 테스트가 시간대를 스스로 지정하게 고친다. 더 견고하지만 수정 범위가 크다.
- 주의. `format.test.ts`의 "기기 시간대와 무관" 테스트는 TZ를 고정하면 그 의도를 검증하지 못한다. 서로 다른 TZ에서 돌리는 방식이 필요할 수 있다.

### B. 낡은 테마 테스트 (1건)
- `src/theme/appTheme.test.ts`의 "matches the mobile brand colors"는 `mobile/src/theme/tokens.ts`에서 `const cream = "..."` 같은 소스 문자열을 찾는다.
- 모바일 토큰은 `mono`·`diary`·`stickerTone` 구조로 개편되어 그 문자열이 없다. 크림 `#F6F3EC`는 `stickerTone.paper`와 `mapAttribution.plate`에만 남아 있다.
- 웹 `appTheme.ts` 주석은 모바일의 cream·ink·gray와 같은 값이어야 한다고 적고 있지만, 모바일이 새 팔레트를 쓴다면 웹 쪽이 낡은 것일 수도 있다. 제품 결정이 필요하다.
