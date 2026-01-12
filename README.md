# Weather App

대한민국 주소 검색과 현재 위치 감지를 통해 날씨 정보를 제공하는 React 앱입니다.

## 프로젝트 실행 방법

1. 의존성 설치
   - `yarn install`
2. 환경 변수 설정
   - OpenWeather API 키가 필요합니다.
   - `.env` 파일에 `VITE_OPENWEATHER_API_KEY`를 설정하세요.
3. 개발 서버 실행
   - `yarn dev`
   - 또는 `npm run dev`
4. 테스트 실행
   - `yarn test`
   - 또는 `npm run test`

## 구현한 기능 설명

- OpenWeather API로 현재 기온, 최저/최고 기온, 시간대별 기온을 조회해 화면에 표시
- 앱 첫 진입 시 브라우저 위치 권한을 통해 현재 위치를 감지하고 날씨 표시
- 대한민국 행정구역(시/군/구/동) 단위까지 검색 가능, 검색 결과 리스트 제공
- 검색 결과가 없거나 날씨 데이터가 없는 경우 안내 메시지 표시
- 즐겨찾기 최대 6개까지 추가/삭제, 카드 UI로 목록 표시
- 즐겨찾기 별칭 수정 지원
- 즐겨찾기 카드 클릭 시 상세 페이지로 이동하여 전체 날씨 정보 표시

## 기술적 의사결정 및 이유

- `@tanstack/react-query` 사용: 데이터 패칭/캐싱/로딩 상태 관리를 단순화하고, 재시도 및 staleTime 설정으로 네트워크 부하를 줄이기 위해 선택
- 지역 검색을 로컬 인덱싱으로 처리: 대한민국 행정구역 JSON을 로컬에서 검색해 빠른 자동완성과 네트워크 의존성을 최소화
- 즐겨찾기 저장소를 `localStorage`로 구성: 별도 백엔드 없이도 사용자가 저장한 장소를 유지하고, `useSyncExternalStore`로 상태 일관성을 유지
- OpenWeather API의 Geocoding API와 Forecast API 조합: 역지오코딩으로 위치 이름을 얻고, 현재/시간대별 데이터를 분리 호출해 필요한 데이터만 요청

## 사용한 기술 스택

- React 19, TypeScript, Vite
- React Router v7
- TanStack Query v5
- Tailwind CSS v4
- Axios
- Vitest, Testing Library
