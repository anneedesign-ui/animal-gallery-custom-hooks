# 🐶🐱 Animal Gallery - Custom Hooks 이미지 갤러리

React의 Custom Hook을 사용하여 강아지와 고양이 이미지를 표시하는 갤러리 애플리케이션입니다.

## 📋 프로젝트 개요

이 프로젝트는 React의 Custom Hook인 `useFetch`를 구현하여 외부 API에서 동물 이미지를 가져와 표시하는 학습용 프로젝트입니다.

## ✨ 주요 기능

- **Custom Hook (useFetch)**: 데이터 fetching 로직을 재사용 가능한 Hook으로 분리
- **상태 관리**: useState를 사용한 data, loading, error 상태 관리  
- **API 연동**: Dog CEO API와 Cat API를 통한 랜덤 이미지 가져오기
- **에러 처리**: try-catch를 통한 안전한 에러 핸들링
- **반응형 UI**: 깔끔한 카드 레이아웃과 버튼 인터랙션

## 🛠️ 사용된 기술 스택

- **React** 18+
- **Vite** (빌드 툴)
- **JavaScript (ES6+)**
- **CSS3** (스타일링)
- **Fetch API** (HTTP 요청)

## 🌐 사용된 API

- **Dog CEO API**: `https://dog.ceo/api/breeds/image/random`
- **The Cat API**: `https://api.thecatapi.com/v1/images/search`

## 🚀 실행 방법

### 필요 환경
- Node.js 16+
- npm 또는 yarn

### 설치 및 실행

