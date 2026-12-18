# Heat Pixel Demo

A React + Vite starter for a visual prototype of an adaptive radiant cooktop. The app is currently a clean placeholder; continue building the animation in Codespaces.

## Getting started

```sh
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the local development server
- `npm run build` — create a production build
- `npm run preview` — preview the production build


## Template

- 16:9 비율의 창 비율
- 창을 세로로 2등분하고, 왼쪽 부분을 다시 한번 가로로 2등분해, 좌상, 좌하, 우 총 3개의 부분의 애니메이션으로 이루어져 있다.
- 좌상, 그리고 좌하의 애니메이션은 오른쪽의 애니메이션 마우스 조작을 통해 영향을 받아 작용한다.

## Image Source and animation

- 하이라이트 화구를 표현할 16:9 비율의 검은 직사각형
    - 좌상과 좌하에 사용한다.

- 수직 위에서 바라본 후라이팬 애니메이션 이미지
    좌하 하이라이트 화구 위에 위치해 오른쪽의 애니메이션 조작을 통해 움직인다.

- 빨간 동그라미
    좌상 하이라이트 화구 위에 위치해 오른쪽의 애니메이션 조작을 통해 움직이며, 열원이 전달되는 부분을 표현한다. 좌하의 후라이팬 바닥에 대응된다.

- 하이라이트 화구에 놓아져 있는 후라이팬 (주방 상부장에서 바라본 카메라 시점)
    -후라이팬을 마우스로 클릭하고 움직이면 좌상과 좌하의 애니메이션이 반응해 작용한다.
