# Escale 검증·안정화 체크리스트

## Plan
목표는 `npm test`(루트) 실패 7건을 원인별로 정리해 전 구간(루트·모바일 테스트, 타입 검사)을 통과시키는 것이다.
모바일 749건, 두 타입 검사는 이미 통과한 상태다. 새 기능은 만들지 않는다.

## 작업
- [x] 의존성 설치 (`npm ci`, `npm ci --prefix mobile`)
- [x] 기준선 측정. 루트 7건 실패, 모바일 테스트·타입 검사 통과
- [x] 원인 분류. 6건은 시간대 의존, 1건은 낡은 테마 테스트
- [ ] 결정 대기. 시간대 가정 처리 방식 (context-notes.md 참고)
- [ ] 시간대 의존 테스트 6건 수정 → 검증 `TZ=UTC`와 `TZ=Asia/Seoul`에서 모두 `npm test` 통과
- [ ] 결정 대기. 테마 테스트 처리 방식 (context-notes.md 참고)
- [ ] 테마 테스트 1건 수정 → 검증 `npm test -- appTheme`
- [ ] 최종 확인 → `npm test`, `npm run typecheck`, `npm test --prefix mobile`, `npm run typecheck --prefix mobile` 전부 통과
- [ ] 논리 단위별 커밋
