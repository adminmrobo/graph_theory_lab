**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 그래프 이론 연구실 — 점과 선으로 관계를 보는 법

데이터와 코드를 처음 공부하는 분을 위한 **그래프 이론** 연구실 해설 시리즈예요. 인포그래픽 9장의 아홉 주제를 **9개 장**(장마다 2단계, 20~25분)과 **실전 연습장**으로 풀었고, 장마다 상담 · 데이터 시각화 조별발표 · 개인발표 · 토론 · 역할극 장면으로 개념이 어디에 쓰이는지 먼저 보여 줘요. 본문에는 코드가 없고, 궁금한 분만 「파이썬 코드로 보면」 접기 상자를 펼치면 돼요.

- 심판: 박사 · 1조 「꼭짓점조」: 조장 주판봇, 인턴 시아(인턴1), 조수 하루, 미공개 X1 · 2조 「연결선조」: 조장 초파리 연구원, 인턴 모아(인턴2), 미공개 X2, X3
- 장마다 두 조장이 「조장 대결」로 맞붙고, 심판 박사는 계산 결과로만 판정해요.

**바로 보기:** https://adminmrobo.github.io/graph_theory_lab/ (GitHub Pages를 켜면 열려요)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 목차

| 기둥 | 장 |
|---|---|
| 1 · 점과 선의 기초 | 01 그래프 기초(첫 상담 + 차수 막대그래프 발표) · 02 그래프 표현(행렬 열지도 vs 저장 공간 시각화 대결) · 03 경로와 연결(시아 개인발표 + 상담) |
| 2 · 길과 나무 | 04 트리(모아 상담 + X3 개인발표) · 05 오일러와 해밀턴(조별 토론) |
| 3 · 그리고 나누기 | 06 평면성과 색칠(노선도 vs 시간표 시각화 대결) · 07 매칭과 흐름(역할극 + 상담) |
| 4 · 가장 좋은 답과 숫자로 보기 | 08 최단 경로(하루 개인발표) · 09 스펙트럼 그래프 이론(상담 + 졸업 조별발표, 심화) |
| 연습 | 연습 문제 — 장마다 계산 문제 2개(18개), 숫자를 입력해 채점 |
| 마지막 장 | 실전 연습장 — 배달 길찾기 센터 · 시험 시간표 사무실 · 물류 관 증설 본부 |

## 구성

- `index.html`, `NN_*.html`, `practice/index.html` — 페이지 (외부 라이브러리 없음, 글꼴만 외부 요청, 브라우저 저장소 사용 안 함)
- `content/` — 장별 내용 데이터, `tools/build.py` — 조립 (`python3 tools/build.py`)
- `assets/` — 공용 스타일·캐릭터·퀴즈·대결(`lab.css`, `lab.js`, `sprites.js`), 그림 실험 20개(`src/g1~g3.js` → `widgets.js`), 실전 연습장(`practice.js`), 지식 색인·꾸러미(`js/kgx.js`)
- `img/source/` — 원자료 인포그래픽 9장, `img/cover/` — 표지 11장(16비트 픽셀아트, 1920×1080), `img/scene/` — 장면 그림 9장(각 장 1단계 비유 상자), `img/og/` — 공유 미리보기(표지에서 자름)
- `docs/IMG_specs.md` — 표지 11장 지시문(16비트 RPG 픽셀아트, 흰 배경)
- `docs/IMG_prompts.md` — 생성 도구에 붙여 넣는 영어 프롬프트(표지 11장 + 선택 장면 9장), 요청 꾸러미 순서, 저장 이름
- `docs/WORK_NOTES.md` — 독자 진단, 원자료 바로잡기, 검산, 교수법 자가 채점(21/21)
- `docs/TEACHER_GUIDE.md` — 강의자용 진행 가이드(75분 진행표, 조 역할 나누기, 장별 메모, 평가 기준, 진도 제안)
- `docs/PERSONA_REVIEW.md` — 페르소나 검사(데이터·코드를 처음 배우는 학생 중심)와 반영 내역
- 검사 도구: `tools/check.py`(390·1280px 화면), `tools/test_duels.py`(조장 대결), `tools/test_practice.py`(계산 검산 + 실전 연습장 미션), `tools/test_exercise.py`(연습 문제 채점), `tools/make_og.py`

## 원자료와 다른 곳

원자료 표지의 스펙트럼 {−2, −1, 0, 0, 1, 3}은 {−2, −1.17, 0, 0.69, 2.48}로, 7장의 「흐름 보존」 식은 「용량 제한」으로 바꿔 썼어요. 자세한 내용은 각 단계의 「원자료 인포그래픽 보기」 상자와 `docs/WORK_NOTES.md`에 있어요.

---

글 · 안상선 ([소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · (주)M-Robo 대표
원자료 인포그래픽: @eeanimation (사용자 제공). 캐릭터 그림은 연구실 캐릭터 팩(adminmrobo/fruitfly-lab-expressions)을 쓰며 허락 없이 다시 쓸 수 없습니다.

---

<a id="en"></a>

# Graph Theory Lab — Seeing relationships as points and lines

This is a commentary series for people learning data and code from scratch, the **Graph Theory** lab. The nine topics of the nine-sheet infographic are covered in **9 chapters** (2 stages each, 20–25 minutes) plus **practice halls**, and each chapter first shows where the concept is used through consultation, data visualization team presentations, individual presentations, discussions, and role-play scenes. The main text has no code; if you're curious, open the "See it in Python code" collapsible box.

- Judge: the Doctor · Team 1 "Corner-point team": team leader AbaBot, intern Sia (Intern 1), assistant Haru, secret X1 · Team 2 "Connecting-line team": team leader Fruit Fly Researcher, intern Moa (Intern 2), secret X2, X3
- In each chapter the two team leaders face off in a "Team Leader Showdown," and the Doctor judges only by the results of the calculations.

**View it here:** https://adminmrobo.github.io/graph_theory_lab/index.en.html (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and in 6 translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switching: on your first visit to the Korean page, if your browser language is a supported one, you're moved to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (or similar) to the end of the address to open directly in that language.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Pillar | Chapter |
|---|---|
| 1 · Basics of points and lines | 01 Graph basics (first consultation + degree bar-chart presentation) · 02 Graph representations (adjacency-matrix heatmap vs storage-size visualization showdown) · 03 Paths and connectivity (Sia's individual presentation + consultation) |
| 2 · Routes and trees | 04 Trees (Moa's consultation + X3's individual presentation) · 05 Euler and Hamilton (team discussion) |
| 3 · Dividing and sorting | 06 Planarity and coloring (transit map vs timetable visualization showdown) · 07 Matching and flow (role play + consultation) |
| 4 · The best answer, seen through numbers | 08 Shortest paths (Haru's individual presentation) · 09 Spectral graph theory (consultation + graduation team presentation, advanced) |
| Exercises | Exercises — two calculation problems per chapter (18 total), graded by entering numbers |
| Final chapter | Practice halls — delivery route center · exam timetable office · logistics pipeline expansion HQ |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are loaded externally; no browser storage used)
- `content/` — per-chapter content data; `tools/build.py` — assembly (`python3 tools/build.py`)
- `assets/` — shared styles, characters, quizzes, and showdowns (`lab.css`, `lab.js`, `sprites.js`); 20 picture experiments (`src/g1~g3.js` → `widgets.js`); practice halls (`practice.js`); knowledge index and bundle (`js/kgx.js`)
- `img/source/` — the nine original infographic sheets; `img/cover/` — 11 cover images (16-bit pixel art, 1920×1080); `img/scene/` — 9 scene images (one analogy box per chapter's Stage 1); `img/og/` — share previews (cropped from the covers)
- `docs/IMG_specs.md` — instructions for the 11 cover images (16-bit RPG pixel art, white background)
- `docs/IMG_prompts.md` — English prompts to paste into the generation tool (11 covers + 9 optional scene images), request bundle order, and save names
- `docs/WORK_NOTES.md` — reader diagnosis, corrections to the original, cross-checks, and teaching self-score (21/21)
- `docs/TEACHER_GUIDE.md` — instructor guide (75-minute schedule, team role split, per-chapter notes, grading criteria, pacing suggestions)
- `docs/PERSONA_REVIEW.md` — persona review (centered on students learning data and code for the first time) and changes made
- Check tools: `tools/check.py` (390 and 1280px screens), `tools/test_duels.py` (team leader showdowns), `tools/test_practice.py` (calculation cross-checks + practice hall missions), `tools/test_exercise.py` (exercise grading), `tools/make_og.py`

## Where this differs from the original

The original cover's spectrum {−2, −1, 0, 0, 1, 3} was rewritten as {−2, −1.17, 0, 0.69, 2.48}, and the "flow conservation" equation in Chapter 7 was rewritten as "capacity limit." For details, see the "View the original infographic" box in each stage and `docs/WORK_NOTES.md`.

---

Written by Ahn Sangsun ([about](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Original infographic: @eeanimation (provided by the user). Character art uses the lab's character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# 图论实验室 —— 用点和线看关系的方法

这是为初次学习数据和代码的人准备的**图论**实验室讲解系列。信息图的9张内容分成**9章**（每章2个阶段，20~25分钟）和**实战练习场**来讲解，每章通过咨询 · 数据可视化小组发表 · 个人发表 · 讨论 · 角色扮演场景，先展示概念的用途。正文中没有代码，想看的人展开「用Python代码看」折叠框即可。

- 审判：博士 · 第1组「顶点组」：组长周判官、实习生西娅（实习1）、助手哈鲁、未公开 X1 · 第2组「连线组」：组长果蝇研究员、实习生茉雅（实习2）、未公开 X2、X3
- 每章两位组长通过「组长对决」交锋，审判博士只根据计算结果判定。

**直接查看：** https://adminmrobo.github.io/graph_theory_lab/index.zh.html （开启 GitHub Pages 后可打开）

## 语言

本系列提供韩语原版和6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到对应语言版。通过翻译版网址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 支柱 | 章 |
|---|---|
| 1 · 点与线的基础 | 01 图的基础（首次咨询 + 度数柱状图发表）· 02 图的表示（矩阵热力图 vs 存储空间可视化对决）· 03 路径与连通（西娅个人发表 + 咨询） |
| 2 · 路径与树 | 04 树（茉雅咨询 + X3 个人发表）· 05 欧拉与哈密顿（小组讨论） |
| 3 · 划分与着色 | 06 平面性与着色（路线图 vs 时间表可视化对决）· 07 匹配与流（角色扮演 + 咨询） |
| 4 · 用最优解和数字来看 | 08 最短路径（哈鲁个人发表）· 09 谱图论（咨询 + 毕业小组发表，进阶） |
| 练习 | 练习题 —— 每章2道计算题（共18道），输入数字评分 |
| 最后一章 | 实战练习场 —— 配送路线中心 · 考试时间表办公室 · 物流管扩建总部 |

## 构成

- `index.html`、`NN_*.html`、`practice/index.html` —— 页面（不使用外部库，仅外部请求字体，不使用浏览器存储）
- `content/` —— 各章内容数据，`tools/build.py` —— 组装（`python3 tools/build.py`）
- `assets/` —— 共用样式·角色·测验·对决（`lab.css`、`lab.js`、`sprites.js`），20个图示实验（`src/g1~g3.js` → `widgets.js`），实战练习场（`practice.js`），知识索引·资料包（`js/kgx.js`）
- `img/source/` —— 原始信息图9张，`img/cover/` —— 封面11张（16位像素风，1920×1080），`img/scene/` —— 场景图9张（每章第1阶段的比喻框），`img/og/` —— 分享预览（从封面裁切）
- `docs/IMG_specs.md` —— 封面11张的指示文（16位RPG像素风，白色背景）
- `docs/IMG_prompts.md` —— 粘贴到生成工具中的英文提示词（封面11张 + 可选场景9张）、请求顺序、保存文件名
- `docs/WORK_NOTES.md` —— 读者诊断、原始资料修正、验算、教学法自评（21/21）
- `docs/TEACHER_GUIDE.md` —— 讲师用进行指南（75分钟进度表、小组角色分配、各章备注、评分标准、进度建议）
- `docs/PERSONA_REVIEW.md` —— 角色检验（以初学数据和代码的学生为中心）及修改记录
- 检验工具：`tools/check.py`（390·1280px 屏幕）、`tools/test_duels.py`（组长对决）、`tools/test_practice.py`（计算验算 + 实战练习场任务）、`tools/test_exercise.py`（练习题评分）、`tools/make_og.py`

## 与原始资料不同之处

原始封面的谱 {−2, −1, 0, 0, 1, 3} 改为 {−2, −1.17, 0, 0.69, 2.48}，第7章的「流量守恒」公式改写为「容量限制」。详见各阶段的「查看原始信息图」框及 `docs/WORK_NOTES.md`。

---

撰文 · 安相善（[介绍](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · M-Robo 公司 CEO
原始信息图：@eeanimation（用户提供）。角色图使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# グラフ理論研究室 — 点と線で関係を見る方法

データとコードを初めて学ぶ方のための **グラフ理論** 研究室の解説シリーズです。元の図解9枚にある9つのテーマを **9つの章**（章ごとに2段階、20〜25分）と **実践演習場** で扱いました。章ごとに相談・データ可視化の班発表・個人発表・討論・ロールプレイの場面で、概念がどこで使われるかを先に見せます。本文にはコードはありません。気になる方は「Pythonコードで見る」の折りたたみを開いてください。

- 審判：博士 · 1班「頂点班」：班長 主判（アバボット）、インターンのシア（インターン1）、助手のハル、未公開 X1 · 2班「辺班」：班長 ショウジョウバエ研究員、インターンのモア（インターン2）、未公開 X2、X3
- 章ごとに二人の班長が「班長対決」で競い、審判の博士は計算結果だけで判定します。

**すぐ見る:** https://adminmrobo.github.io/graph_theory_lab/index.ja.html （GitHub Pages を有効にすると開きます）

## 言語

このシリーズは韓国語の原本と、外国語版6種で見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版へ移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 柱 | 章 |
|---|---|
| 1 · 点と線の基礎 | 01 グラフの基礎（初回の相談 + 次数の棒グラフ発表） · 02 グラフの表現（行列のヒートマップ vs 保存容量の可視化対決） · 03 経路と連結（シアの個人発表 + 相談） |
| 2 · 道と木 | 04 木（モアの相談 + X3 の個人発表） · 05 オイラーとハミルトン（班の討論） |
| 3 · そして分ける | 06 平面性と彩色（路線図 vs 時間割の可視化対決） · 07 マッチングとフロー（ロールプレイ + 相談） |
| 4 · 最良の答えと数で見る | 08 最短経路（ハルの個人発表） · 09 スペクトルグラフ理論（相談 + 卒業の班発表、発展） |
| 練習 | 練習問題 — 章ごとに計算問題2問（18問）、数字を入力して採点 |
| 最後の章 | 実践演習場 — 配達ルート案内センター · 試験時間割事務所 · 物流の管増強本部 |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部から取得、ブラウザの保存領域は使わない）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立て（`python3 tools/build.py`）
- `assets/` — 共通のスタイル・キャラクター・クイズ・対決（`lab.css`、`lab.js`、`sprites.js`）、図の実験20種（`src/g1~g3.js` → `widgets.js`）、実践演習場（`practice.js`）、知識索引・パッケージ（`js/kgx.js`）
- `img/source/` — 元の図解9枚、`img/cover/` — 表紙11枚（16ビットのドット絵、1920×1080）、`img/scene/` — 場面の絵9枚（各章の段階1のたとえの枠）、`img/og/` — 共有プレビュー（表紙から切り出し）
- `docs/IMG_specs.md` — 表紙11枚の指示（16ビットRPGのドット絵、白背景）
- `docs/IMG_prompts.md` — 生成ツールに貼る英語のプロンプト（表紙11枚＋選択した場面9枚）、依頼の順番、保存名
- `docs/WORK_NOTES.md` — 読者の分析、元の図解の訂正、検算、教授法の自己採点（21/21）
- `docs/TEACHER_GUIDE.md` — 講師向けの進行ガイド（75分の進行表、班の役割分担、章ごとのメモ、評価基準、進度の提案）
- `docs/PERSONA_REVIEW.md` — ペルソナによる検査（データ・コードを初めて学ぶ学生が中心）と反映の記録
- 検査ツール: `tools/check.py`（390・1280pxの画面）、`tools/test_duels.py`（班長対決）、`tools/test_practice.py`（計算の検算＋実践演習場のミッション）、`tools/test_exercise.py`（練習問題の採点）、`tools/make_og.py`

## 元の図解と異なる点

元の表紙のスペクトル {−2, −1, 0, 0, 1, 3} は {−2, −1.17, 0, 0.69, 2.48} に、7章の「流れの保存」の式は「容量の制限」に書き換えています。詳しくは各段階の「元の図解を見る」の枠と `docs/WORK_NOTES.md` を参照してください。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · (株)M-Robo 代表
元の図解：@eeanimation（ユーザー提供）。キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Grafik nazariyasi laboratoriyasi — nuqta va chiziqlar bilan bogʻlanishni koʻrish

Maʼlumot va kodni endi oʻrganayotganlar uchun **grafik nazariyasi** boʻyicha tushuntirish seriyasi. Infografikadagi 9 varaq 9 ta bobga boʻlingan (har bobda 2 bosqich, 20–25 daqiqa) va amaliy mashq maydoni bilan ochilgan. Har bobda maslahat, maʼlumot vizualizatsiyasi guruh taqdimoti, yakkaqoʻl taqdimot, muhokama, rolli oʻyin sahnalari orqali tushuncha qayerda ishlatilishi avval koʻrsatiladi. Asosiy matnda kod yoʻq; qiziqsangiz «Python kodi bilan koʻring» qutisini oching.

- Hakam: Doktor · 1-guruh «Uchi nuqtalar guruhi»: sardor Juchtakbot, aʼzo Sia (1-stajyor), yordamchi Haru, yashirin X1 · 2-guruh «Chiziqlar guruhi»: sardor Meva pashshasi tadqiqotchisi, aʼzo Moa (2-stajyor), yashirin X2, X3
- Har bobda ikki sardor «Sardorlar duelida» bellashadi; hakam Doktor faqat hisob natijasiga qarab hukm chiqaradi.

**Tez koʻrish:** https://adminmrobo.github.io/graph_theory_lab/index.uz.html (GitHub Pages yoqilgan boʻlsa ochiladi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjima varianti bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxati yoki pastki oʻng burchakdagi 🌐 belgidan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys tilidagi sahifaga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi variantga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayllari `nom.til-kodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Tez koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Ustun | Bob |
|---|---|
| 1 · Nuqta va chiziqlar asoslari | 01 Grafik asoslari (birinchi maslahat + daraja ustunli diagramma taqdimoti) · 02 Grafikni ifodalash (matritsa issiqlik xaritasi va xotira hajmi vizualizatsiya duel) · 03 Yoʻllar va bogʻlanish (Sia yakkaqoʻl taqdimoti + maslahat) |
| 2 · Yoʻllar va daraxtlar | 04 Daraxtlar (Moa maslahati + X3 yakkaqoʻl taqdimoti) · 05 Eyler va Hamilton (guruhiy muhokama) |
| 3 · Boʻlish va ajratish | 06 Tekislik va boʻyash (liniya xaritasi va jadval vizualizatsiyasi duel) · 07 Juftlash va oqim (rolli oʻyin + maslahat) |
| 4 · Eng yaxshi javob va sonlar bilan koʻrish | 08 Eng qisqa yoʻl (Haru yakkaqoʻl taqdimoti) · 09 Spektral grafik nazariyasi (maslahat + yakuniy guruh taqdimoti, ilgʻor) |
| Mashqlar | Mashqlar — har bobda 2 ta hisoblash masalasi (jami 18 ta), javobni kiritib tekshirish |
| Oxirgi bob | Amaliy mashq maydoni — yetkazib berish yoʻl topish markazi · imtihon jadvali ofisi · logistika tarmogʻini kengaytirish shtabi |

## Tuzilishi

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yoʻq, faqat shrift tashqaridan yuklanadi, brauzer xotirasi ishlatilmaydi)
- `content/` — boblar maʼlumoti, `tools/build.py` — yigʻish (`python3 tools/build.py`)
- `assets/` — umumiy uslub, personajlar, test va duel (`lab.css`, `lab.js`, `sprites.js`), 20 ta rasmli tajriba (`src/g1~g3.js` → `widgets.js`), amaliy mashq maydoni (`practice.js`), bilimlar indeksi va toʻplam (`js/kgx.js`)
- `img/source/` — asl infografika 9 varaq, `img/cover/` — 11 muqova (16-bit piksel art, 1920×1080), `img/scene/` — 9 sahna rasmi (har bobning 1-bosqich oʻxshatish qutisi), `img/og/` — ulashish uchun oldindan koʻrinish (muqovadan kesilgan)
- `docs/IMG_specs.md` — 11 muqova uchun koʻrsatma (16-bit RPG piksel art, oq fon)
- `docs/IMG_prompts.md` — yaratish vositasiga qoʻyiladigan ingliz tilidagi soʻrovlar (11 muqova + 9 tanlangan sahna), soʻrov toʻplami tartibi, saqlash nomlari
- `docs/WORK_NOTES.md` — oʻquvchi tashxisi, asl infografikadagi tuzatishlar, tekshiruv va oʻqitish usullari boʻyicha oʻz-oʻzini baholash (21/21)
- `docs/TEACHER_GUIDE.md` — oʻqituvchi uchun yoʻriqnoma (75 daqiqalik reja, guruh rollari, boblar boʻyicha eslatmalar, baholash mezonlari, dars taklifi)
- `docs/PERSONA_REVIEW.md` — persona tekshiruvi (maʼlumot va kodni endi oʻrganayotgan talaba nuqtai nazaridan) va kiritilgan oʻzgarishlar
- Tekshiruv vositalari: `tools/check.py` (390 va 1280px ekran), `tools/test_duels.py` (sardorlar duel), `tools/test_practice.py` (hisob tekshiruvi + amaliy mashq vazifalari), `tools/test_exercise.py` (mashqlarni baholash), `tools/make_og.py`

## Asl manbadan farqlar

Asl muqovadagi spektr {−2, −1, 0, 0, 1, 3} qiymatlari {−2, −1.17, 0, 0.69, 2.48} bilan, 7-bobdagi «oqim saqlanishi» tenglamasi «sigʻim cheklovi» bilan almashtirildi. Batafsil maʼlumot har bosqichdagi «Asl infografikani koʻrish» qutisida va `docs/WORK_NOTES.md` faylida.

---

Muallif · Ahn Sangsun ([tanishtiruv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Asl infografika: @eeanimation (siz taqdim etgan). Personaj rasmlari laboratoriya personaj toʻplamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatilmaydi.

---

<a id="ru"></a>

# Лаборатория теории графов — как видеть связи через точки и линии

Серия пояснений **теории графов** для тех, кто впервые знакомится с данными и кодом. Девять инфографик по теме разбиты на **9 глав** (в каждой два шага, 20–25 минут) и **практический полигон**. В каждой главе сцены консультации, групповой презентации, индивидуального доклада, дискуссии и ролевой игры сначала показывают, где применяется понятие. В основном тексте кода нет — кому интересно, раскройте блок «Смотрим на Python».

- Судья: Доктор · Группа 1 «Вершинная»: капитан Джупан-бот, стажёрка Сия (стажёр 1), помощница Хару, засекреченный X1 · Группа 2 «Рёберная»: капитан Исследователь-дрозофила, стажёрка Моа (стажёр 2), засекреченные X2, X3
- В каждой главе два капитана сражаются в «Дуэли капитанов», а Доктор-судья выносит решение только по результатам вычислений.

**Открыть:** https://adminmrobo.github.io/graph_theory_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Этот цикл доступен на корейском оригинале и на шести иностранных языках.

- Как выбрать: в верхнем меню — список 🌐 Язык или нижний баннер 🌐 в правом углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, вы переходите на соответствующую версию. Если открыт адрес перевода, он открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Оглавление

| Опора | Глава |
|---|---|
| 1 · Основы точек и линий | 01 Основы графов (первая консультация + столбчатая диаграмма степеней) · 02 Способы представления (дуэль: тепловая карта матрицы против визуализации объёма памяти) · 03 Пути и связность (индивидуальный доклад Сии + консультация) |
| 2 · Пути и деревья | 04 Деревья (консультация Моа + индивидуальный доклад X3) · 05 Эйлер и Гамильтон (групповая дискуссия) |
| 3 · Раскрасить и разделить | 06 Планарность и раскраска (дуэль: схема маршрутов против визуализации расписания) · 07 Паросочетание и потоки (ролевая игра + консультация) |
| 4 · Лучший ответ и числа | 08 Кратчайшие пути (индивидуальный доклад Хару) · 09 Спектральная теория графов (консультация + итоговая групповая презентация, углублённая) |
| Упражнения | Упражнения — по 2 вычислительные задачи в каждой главе (18), вводите числа для проверки |
| Финальная глава | Практический полигон — центр доставки · кабинет расписания экзаменов · штаб расширения склада |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешний запрос только для шрифта, хранилище браузера не используется)
- `content/` — данные глав, `tools/build.py` — сборка (`python3 tools/build.py`)
- `assets/` — общие стили, персонажи, квизы и дуэли (`lab.css`, `lab.js`, `sprites.js`), 20 опытов с рисунками (`src/g1~g3.js` → `widgets.js`), практический полигон (`practice.js`), указатель знаний и набор (`js/kgx.js`)
- `img/source/` — 9 исходных инфографик, `img/cover/` — 11 обложек (пиксель-арт 16-бит, 1920×1080), `img/scene/` — 9 сценических иллюстраций (блок аналогии в шаге 1 каждой главы), `img/og/` — превью для шеринга (вырезано из обложек)
- `docs/IMG_specs.md` — описания 11 обложек (16-бит RPG пиксель-арт, белый фон)
- `docs/IMG_prompts.md` — английские промпты для генераторов (11 обложек + выбранные 9 сцен), порядок запросов, имена файлов
- `docs/WORK_NOTES.md` — диагноз читателя, исправления исходных данных, проверки, самооценка педагогики (21/21)
- `docs/TEACHER_GUIDE.md` — руководство для преподавателя (план на 75 минут, роли в группах, заметки по главам, критерии оценки, предложения по темпу)
- `docs/PERSONA_REVIEW.md` — проверка персонажем (ориентация на студента, впервые изучающего данные и код) и внесённые изменения
- Инструменты проверки: `tools/check.py` (экраны 390 и 1280 px), `tools/test_duels.py` (дуэли капитанов), `tools/test_practice.py` (проверка вычислений + миссии полигона), `tools/test_exercise.py` (проверка упражнений), `tools/make_og.py`

## Отличия от исходного материала

Спектр {−2, −1, 0, 0, 1, 3} из исходной обложки заменён на {−2, −1.17, 0, 0.69, 2.48}, а формула «сохранения потока» в главе 7 — на «ограничение пропускной способности». Подробнее — в блоках «Исходная инфографика» каждого шага и в `docs/WORK_NOTES.md`.

---

Автор · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Исходная инфографика: @eeanimation (предоставлена пользователем). Изображения персонажей взяты из набора персонажей лаборатории (adminmrobo/fruitfly-lab-expressions) и без разрешения повторно использоваться не могут.

---

<a id="vi"></a>

# Phòng thí nghiệm lý thuyết đồ thị — Cách nhìn quan hệ bằng điểm và cạnh

Loạt bài giải thích **lý thuyết đồ thị** dành cho người mới học dữ liệu và lập trình. Chín chủ đề trong infographic được trình bày thành **9 chương** (mỗi chương 2 bước, khoảng 20–25 phút) và **sân luyện thực chiến**. Mỗi chương mở đầu bằng tình huống tư vấn, thuyết trình trực quan hóa dữ liệu, thuyết trình cá nhân, tranh luận hay đóng vai để thấy khái niệm dùng ở đâu. Phần chính không có mã nguồn; ai muốn xem thì mở hộp "Xem bằng mã Python".

- Giám khảo: Tiến sĩ · Nhóm 1 "Nhóm đỉnh": đội trưởng Chủ bàn tính, thực tập sinh Sia (thực tập 1), trợ lý Haru, X1 bí mật · Nhóm 2 "Nhóm nối cạnh": đội trưởng Nhà nghiên cứu Ruồi giấm, thực tập sinh Moa (thực tập 2), X2 và X3 bí mật
- Ở mỗi chương, hai đội trưởng đấu với nhau trong "Đối đầu đội trưởng", và Tiến sĩ chỉ chấm điểm dựa trên kết quả tính toán.

**Xem ngay:** https://adminmrobo.github.io/graph_theory_lab/index.vi.html (bật GitHub Pages để mở)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu bạn vào bằng địa chỉ bản dịch thì trang sẽ mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Trụ cột | Chương |
|---|---|
| 1 · Nền tảng điểm và cạnh | 01 Nhập môn đồ thị (tư vấn đầu tiên + thuyết trình biểu đồ bậc) · 02 Cách biểu diễn đồ thị (đấu trực quan hóa bản đồ nhiệt ma trận vs dung lượng lưu trữ) · 03 Đường đi và liên thông (thuyết trình cá nhân của Sia + tư vấn) |
| 2 · Đường đi và cây | 04 Cây (tư vấn của Moa + thuyết trình cá nhân của X3) · 05 Euler và Hamilton (tranh luận theo nhóm) |
| 3 · Vẽ không cắt và chia nhóm | 06 Tính phẳng và tô màu (đấu trực quan hóa sơ đồ tuyến và thời khóa biểu) · 07 Ghép cặp và luồng (đóng vai + tư vấn) |
| 4 · Lời giải tối ưu và nhìn bằng số | 08 Đường đi ngắn nhất (thuyết trình cá nhân của Haru) · 09 Lý thuyết phổ đồ thị (tư vấn + thuyết trình tốt nghiệp theo nhóm, nâng cao) |
| Luyện tập | Bài tập — mỗi chương 2 bài tính (18 bài), nhập số để chấm điểm |
| Chương cuối | Sân luyện thực chiến — Trung tâm tìm đường giao hàng · Văn phòng thời khóa biểu thi · Trụ sở mở rộng logistics |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — lắp ráp (`python3 tools/build.py`)
- `assets/` — kiểu dáng, nhân vật, quiz, đấu dùng chung (`lab.css`, `lab.js`, `sprites.js`), 20 thí nghiệm hình ảnh (`src/g1~g3.js` → `widgets.js`), sân luyện thực chiến (`practice.js`), chỉ mục tri thức và gói dữ liệu (`js/kgx.js`)
- `img/source/` — 9 infographic gốc, `img/cover/` — 11 ảnh bìa (pixel art 16-bit, 1920×1080), `img/scene/` — 9 ảnh tình huống (hộp ví von ở bước 1 mỗi chương), `img/og/` — ảnh xem trước khi chia sẻ (cắt từ ảnh bìa)
- `docs/IMG_specs.md` — mô tả 11 ảnh bìa (pixel art RPG 16-bit, nền trắng)
- `docs/IMG_prompts.md` — prompt tiếng Anh để dán vào công cụ tạo ảnh (11 ảnh bìa + 9 ảnh tình huống tùy chọn), thứ tự yêu cầu, tên tệp lưu
- `docs/WORK_NOTES.md` — chân dung người đọc, chỉnh sửa infographic gốc, kiểm tra lại tính toán, tự chấm phương pháp giảng dạy (21/21)
- `docs/TEACHER_GUIDE.md` — hướng dẫn cho người giảng (lịch 75 phút, phân vai nhóm, ghi chú từng chương, tiêu chí đánh giá, gợi ý tiến độ)
- `docs/PERSONA_REVIEW.md` — rà soát theo chân dung (lấy học sinh mới học dữ liệu và lập trình làm trung tâm) và nội dung đã sửa
- Công cụ kiểm tra: `tools/check.py` (màn hình 390·1280px), `tools/test_duels.py` (đấu đội trưởng), `tools/test_practice.py` (kiểm tra tính toán + nhiệm vụ sân luyện thực chiến), `tools/test_exercise.py` (chấm bài tập), `tools/make_og.py`

## Chỗ khác với bản gốc

Giá trị phổ {−2, −1, 0, 0, 1, 3} trong infographic gốc được đổi thành {−2, −1.17, 0, 0.69, 2.48}, và công thức "bảo toàn luồng" ở chương 7 được viết lại thành "giới hạn sức chứa". Chi tiết xem trong hộp "Xem infographic gốc" của từng bước và `docs/WORK_NOTES.md`.

---

Biên soạn · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Infographic gốc: @eeanimation (do người dùng cung cấp). Hình nhân vật dùng bộ nhân vật của phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions), không được tái sử dụng khi chưa có sự cho phép.

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Graph Theory Lab — Seeing relationships as points and lines

This is a commentary series for people learning data and code from scratch, the **Graph Theory** lab. The nine topics of the nine-sheet infographic are covered in **9 chapters** (2 stages each, 20–25 minutes) plus **practice halls**, and each chapter first shows where the concept is used through consultation, data visualization team presentations, individual presentations, discussions, and role-play scenes. The main text has no code; if you're curious, open the "See it in Python code" collapsible box.

- Judge: the Doctor · Team 1 "Corner-point team": team leader AbaBot, intern Sia (Intern 1), assistant Haru, secret X1 · Team 2 "Connecting-line team": team leader Fruit Fly Researcher, intern Moa (Intern 2), secret X2, X3
- In each chapter the two team leaders face off in a "Team Leader Showdown," and the Doctor judges only by the results of the calculations.

**View it here:** https://adminmrobo.github.io/graph_theory_lab/index.en.html (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and in 6 translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switching: on your first visit to the Korean page, if your browser language is a supported one, you're moved to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (or similar) to the end of the address to open directly in that language.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Pillar | Chapter |
|---|---|
| 1 · Basics of points and lines | 01 Graph basics (first consultation + degree bar-chart presentation) · 02 Graph representations (adjacency-matrix heatmap vs storage-size visualization showdown) · 03 Paths and connectivity (Sia's individual presentation + consultation) |
| 2 · Routes and trees | 04 Trees (Moa's consultation + X3's individual presentation) · 05 Euler and Hamilton (team discussion) |
| 3 · Dividing and sorting | 06 Planarity and coloring (transit map vs timetable visualization showdown) · 07 Matching and flow (role play + consultation) |
| 4 · The best answer, seen through numbers | 08 Shortest paths (Haru's individual presentation) · 09 Spectral graph theory (consultation + graduation team presentation, advanced) |
| Exercises | Exercises — two calculation problems per chapter (18 total), graded by entering numbers |
| Final chapter | Practice halls — delivery route center · exam timetable office · logistics pipeline expansion HQ |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are loaded externally; no browser storage used)
- `content/` — per-chapter content data; `tools/build.py` — assembly (`python3 tools/build.py`)
- `assets/` — shared styles, characters, quizzes, and showdowns (`lab.css`, `lab.js`, `sprites.js`); 20 picture experiments (`src/g1~g3.js` → `widgets.js`); practice halls (`practice.js`); knowledge index and bundle (`js/kgx.js`)
- `img/source/` — the nine original infographic sheets; `img/cover/` — 11 cover images (16-bit pixel art, 1920×1080); `img/scene/` — 9 scene images (one analogy box per chapter's Stage 1); `img/og/` — share previews (cropped from the covers)
- `docs/IMG_specs.md` — instructions for the 11 cover images (16-bit RPG pixel art, white background)
- `docs/IMG_prompts.md` — English prompts to paste into the generation tool (11 covers + 9 optional scene images), request bundle order, and save names
- `docs/WORK_NOTES.md` — reader diagnosis, corrections to the original, cross-checks, and teaching self-score (21/21)
- `docs/TEACHER_GUIDE.md` — instructor guide (75-minute schedule, team role split, per-chapter notes, grading criteria, pacing suggestions)
- `docs/PERSONA_REVIEW.md` — persona review (centered on students learning data and code for the first time) and changes made
- Check tools: `tools/check.py` (390 and 1280px screens), `tools/test_duels.py` (team leader showdowns), `tools/test_practice.py` (calculation cross-checks + practice hall missions), `tools/test_exercise.py` (exercise grading), `tools/make_og.py`

## Where this differs from the original

The original cover's spectrum {−2, −1, 0, 0, 1, 3} was rewritten as {−2, −1.17, 0, 0.69, 2.48}, and the "flow conservation" equation in Chapter 7 was rewritten as "capacity limit." For details, see the "View the original infographic" box in each stage and `docs/WORK_NOTES.md`.

---

Written by Ahn Sangsun ([about](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Original infographic: @eeanimation (provided by the user). Character art uses the lab's character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="en"></a>

# Graph Theory Lab — Seeing relationships as points and lines

This is a commentary series for people learning data and code from scratch, the **Graph Theory** lab. The nine topics of the nine-sheet infographic are covered in **9 chapters** (2 stages each, 20–25 minutes) plus **practice halls**, and each chapter first shows where the concept is used through consultation, data visualization team presentations, individual presentations, discussions, and role-play scenes. The main text has no code; if you're curious, open the "See it in Python code" collapsible box.

- Judge: the Doctor · Team 1 "Corner-point team": team leader AbaBot, intern Sia (Intern 1), assistant Haru, secret X1 · Team 2 "Connecting-line team": team leader Fruit Fly Researcher, intern Moa (Intern 2), secret X2, X3
- In each chapter the two team leaders face off in a "Team Leader Showdown," and the Doctor judges only by the results of the calculations.

**View it here:** https://adminmrobo.github.io/graph_theory_lab/index.en.html (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and in 6 translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switching: on your first visit to the Korean page, if your browser language is a supported one, you're moved to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (or similar) to the end of the address to open directly in that language.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Pillar | Chapter |
|---|---|
| 1 · Basics of points and lines | 01 Graph basics (first consultation + degree bar-chart presentation) · 02 Graph representations (adjacency-matrix heatmap vs storage-size visualization showdown) · 03 Paths and connectivity (Sia's individual presentation + consultation) |
| 2 · Routes and trees | 04 Trees (Moa's consultation + X3's individual presentation) · 05 Euler and Hamilton (team discussion) |
| 3 · Dividing and sorting | 06 Planarity and coloring (transit map vs timetable visualization showdown) · 07 Matching and flow (role play + consultation) |
| 4 · The best answer, seen through numbers | 08 Shortest paths (Haru's individual presentation) · 09 Spectral graph theory (consultation + graduation team presentation, advanced) |
| Exercises | Exercises — two calculation problems per chapter (18 total), graded by entering numbers |
| Final chapter | Practice halls — delivery route center · exam timetable office · logistics pipeline expansion HQ |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are loaded externally; no browser storage used)
- `content/` — per-chapter content data; `tools/build.py` — assembly (`python3 tools/build.py`)
- `assets/` — shared styles, characters, quizzes, and showdowns (`lab.css`, `lab.js`, `sprites.js`); 20 picture experiments (`src/g1~g3.js` → `widgets.js`); practice halls (`practice.js`); knowledge index and bundle (`js/kgx.js`)
- `img/source/` — the nine original infographic sheets; `img/cover/` — 11 cover images (16-bit pixel art, 1920×1080); `img/scene/` — 9 scene images (one analogy box per chapter's Stage 1); `img/og/` — share previews (cropped from the covers)
- `docs/IMG_specs.md` — instructions for the 11 cover images (16-bit RPG pixel art, white background)
- `docs/IMG_prompts.md` — English prompts to paste into the generation tool (11 covers + 9 optional scene images), request bundle order, and save names
- `docs/WORK_NOTES.md` — reader diagnosis, corrections to the original, cross-checks, and teaching self-score (21/21)
- `docs/TEACHER_GUIDE.md` — instructor guide (75-minute schedule, team role split, per-chapter notes, grading criteria, pacing suggestions)
- `docs/PERSONA_REVIEW.md` — persona review (centered on students learning data and code for the first time) and changes made
- Check tools: `tools/check.py` (390 and 1280px screens), `tools/test_duels.py` (team leader showdowns), `tools/test_practice.py` (calculation cross-checks + practice hall missions), `tools/test_exercise.py` (exercise grading), `tools/make_og.py`

## Where this differs from the original

The original cover's spectrum {−2, −1, 0, 0, 1, 3} was rewritten as {−2, −1.17, 0, 0.69, 2.48}, and the "flow conservation" equation in Chapter 7 was rewritten as "capacity limit." For details, see the "View the original infographic" box in each stage and `docs/WORK_NOTES.md`.

---

Written by Ahn Sangsun ([about](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Original infographic: @eeanimation (provided by the user). Character art uses the lab's character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# 图论实验室 —— 用点和线看关系的方法

这是为初次学习数据和代码的人准备的**图论**实验室讲解系列。信息图的9张内容分成**9章**（每章2个阶段，20~25分钟）和**实战练习场**来讲解，每章通过咨询 · 数据可视化小组发表 · 个人发表 · 讨论 · 角色扮演场景，先展示概念的用途。正文中没有代码，想看的人展开「用Python代码看」折叠框即可。

- 审判：博士 · 第1组「顶点组」：组长周判官、实习生西娅（实习1）、助手哈鲁、未公开 X1 · 第2组「连线组」：组长果蝇研究员、实习生茉雅（实习2）、未公开 X2、X3
- 每章两位组长通过「组长对决」交锋，审判博士只根据计算结果判定。

**直接查看：** https://adminmrobo.github.io/graph_theory_lab/index.zh.html （开启 GitHub Pages 后可打开）

## 语言

本系列提供韩语原版和6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到对应语言版。通过翻译版网址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 支柱 | 章 |
|---|---|
| 1 · 点与线的基础 | 01 图的基础（首次咨询 + 度数柱状图发表）· 02 图的表示（矩阵热力图 vs 存储空间可视化对决）· 03 路径与连通（西娅个人发表 + 咨询） |
| 2 · 路径与树 | 04 树（茉雅咨询 + X3 个人发表）· 05 欧拉与哈密顿（小组讨论） |
| 3 · 划分与着色 | 06 平面性与着色（路线图 vs 时间表可视化对决）· 07 匹配与流（角色扮演 + 咨询） |
| 4 · 用最优解和数字来看 | 08 最短路径（哈鲁个人发表）· 09 谱图论（咨询 + 毕业小组发表，进阶） |
| 练习 | 练习题 —— 每章2道计算题（共18道），输入数字评分 |
| 最后一章 | 实战练习场 —— 配送路线中心 · 考试时间表办公室 · 物流管扩建总部 |

## 构成

- `index.html`、`NN_*.html`、`practice/index.html` —— 页面（不使用外部库，仅外部请求字体，不使用浏览器存储）
- `content/` —— 各章内容数据，`tools/build.py` —— 组装（`python3 tools/build.py`）
- `assets/` —— 共用样式·角色·测验·对决（`lab.css`、`lab.js`、`sprites.js`），20个图示实验（`src/g1~g3.js` → `widgets.js`），实战练习场（`practice.js`），知识索引·资料包（`js/kgx.js`）
- `img/source/` —— 原始信息图9张，`img/cover/` —— 封面11张（16位像素风，1920×1080），`img/scene/` —— 场景图9张（每章第1阶段的比喻框），`img/og/` —— 分享预览（从封面裁切）
- `docs/IMG_specs.md` —— 封面11张的指示文（16位RPG像素风，白色背景）
- `docs/IMG_prompts.md` —— 粘贴到生成工具中的英文提示词（封面11张 + 可选场景9张）、请求顺序、保存文件名
- `docs/WORK_NOTES.md` —— 读者诊断、原始资料修正、验算、教学法自评（21/21）
- `docs/TEACHER_GUIDE.md` —— 讲师用进行指南（75分钟进度表、小组角色分配、各章备注、评分标准、进度建议）
- `docs/PERSONA_REVIEW.md` —— 角色检验（以初学数据和代码的学生为中心）及修改记录
- 检验工具：`tools/check.py`（390·1280px 屏幕）、`tools/test_duels.py`（组长对决）、`tools/test_practice.py`（计算验算 + 实战练习场任务）、`tools/test_exercise.py`（练习题评分）、`tools/make_og.py`

## 与原始资料不同之处

原始封面的谱 {−2, −1, 0, 0, 1, 3} 改为 {−2, −1.17, 0, 0.69, 2.48}，第7章的「流量守恒」公式改写为「容量限制」。详见各阶段的「查看原始信息图」框及 `docs/WORK_NOTES.md`。

---

撰文 · 安相善（[介绍](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · M-Robo 公司 CEO
原始信息图：@eeanimation（用户提供）。角色图使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# グラフ理論研究室 — 点と線で関係を見る方法

データとコードを初めて学ぶ方のための **グラフ理論** 研究室の解説シリーズです。元の図解9枚にある9つのテーマを **9つの章**（章ごとに2段階、20〜25分）と **実践演習場** で扱いました。章ごとに相談・データ可視化の班発表・個人発表・討論・ロールプレイの場面で、概念がどこで使われるかを先に見せます。本文にはコードはありません。気になる方は「Pythonコードで見る」の折りたたみを開いてください。

- 審判：博士 · 1班「頂点班」：班長 主判（アバボット）、インターンのシア（インターン1）、助手のハル、未公開 X1 · 2班「辺班」：班長 ショウジョウバエ研究員、インターンのモア（インターン2）、未公開 X2、X3
- 章ごとに二人の班長が「班長対決」で競い、審判の博士は計算結果だけで判定します。

**すぐ見る:** https://adminmrobo.github.io/graph_theory_lab/index.ja.html （GitHub Pages を有効にすると開きます）

## 言語

このシリーズは韓国語の原本と、外国語版6種で見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版へ移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 柱 | 章 |
|---|---|
| 1 · 点と線の基礎 | 01 グラフの基礎（初回の相談 + 次数の棒グラフ発表） · 02 グラフの表現（行列のヒートマップ vs 保存容量の可視化対決） · 03 経路と連結（シアの個人発表 + 相談） |
| 2 · 道と木 | 04 木（モアの相談 + X3 の個人発表） · 05 オイラーとハミルトン（班の討論） |
| 3 · そして分ける | 06 平面性と彩色（路線図 vs 時間割の可視化対決） · 07 マッチングとフロー（ロールプレイ + 相談） |
| 4 · 最良の答えと数で見る | 08 最短経路（ハルの個人発表） · 09 スペクトルグラフ理論（相談 + 卒業の班発表、発展） |
| 練習 | 練習問題 — 章ごとに計算問題2問（18問）、数字を入力して採点 |
| 最後の章 | 実践演習場 — 配達ルート案内センター · 試験時間割事務所 · 物流の管増強本部 |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部から取得、ブラウザの保存領域は使わない）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立て（`python3 tools/build.py`）
- `assets/` — 共通のスタイル・キャラクター・クイズ・対決（`lab.css`、`lab.js`、`sprites.js`）、図の実験20種（`src/g1~g3.js` → `widgets.js`）、実践演習場（`practice.js`）、知識索引・パッケージ（`js/kgx.js`）
- `img/source/` — 元の図解9枚、`img/cover/` — 表紙11枚（16ビットのドット絵、1920×1080）、`img/scene/` — 場面の絵9枚（各章の段階1のたとえの枠）、`img/og/` — 共有プレビュー（表紙から切り出し）
- `docs/IMG_specs.md` — 表紙11枚の指示（16ビットRPGのドット絵、白背景）
- `docs/IMG_prompts.md` — 生成ツールに貼る英語のプロンプト（表紙11枚＋選択した場面9枚）、依頼の順番、保存名
- `docs/WORK_NOTES.md` — 読者の分析、元の図解の訂正、検算、教授法の自己採点（21/21）
- `docs/TEACHER_GUIDE.md` — 講師向けの進行ガイド（75分の進行表、班の役割分担、章ごとのメモ、評価基準、進度の提案）
- `docs/PERSONA_REVIEW.md` — ペルソナによる検査（データ・コードを初めて学ぶ学生が中心）と反映の記録
- 検査ツール: `tools/check.py`（390・1280pxの画面）、`tools/test_duels.py`（班長対決）、`tools/test_practice.py`（計算の検算＋実践演習場のミッション）、`tools/test_exercise.py`（練習問題の採点）、`tools/make_og.py`

## 元の図解と異なる点

元の表紙のスペクトル {−2, −1, 0, 0, 1, 3} は {−2, −1.17, 0, 0.69, 2.48} に、7章の「流れの保存」の式は「容量の制限」に書き換えています。詳しくは各段階の「元の図解を見る」の枠と `docs/WORK_NOTES.md` を参照してください。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · (株)M-Robo 代表
元の図解：@eeanimation（ユーザー提供）。キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Grafik nazariyasi laboratoriyasi — nuqta va chiziqlar bilan bogʻlanishni koʻrish

Maʼlumot va kodni endi oʻrganayotganlar uchun **grafik nazariyasi** boʻyicha tushuntirish seriyasi. Infografikadagi 9 varaq 9 ta bobga boʻlingan (har bobda 2 bosqich, 20–25 daqiqa) va amaliy mashq maydoni bilan ochilgan. Har bobda maslahat, maʼlumot vizualizatsiyasi guruh taqdimoti, yakkaqoʻl taqdimot, muhokama, rolli oʻyin sahnalari orqali tushuncha qayerda ishlatilishi avval koʻrsatiladi. Asosiy matnda kod yoʻq; qiziqsangiz «Python kodi bilan koʻring» qutisini oching.

- Hakam: Doktor · 1-guruh «Uchi nuqtalar guruhi»: sardor Juchtakbot, aʼzo Sia (1-stajyor), yordamchi Haru, yashirin X1 · 2-guruh «Chiziqlar guruhi»: sardor Meva pashshasi tadqiqotchisi, aʼzo Moa (2-stajyor), yashirin X2, X3
- Har bobda ikki sardor «Sardorlar duelida» bellashadi; hakam Doktor faqat hisob natijasiga qarab hukm chiqaradi.

**Tez koʻrish:** https://adminmrobo.github.io/graph_theory_lab/index.uz.html (GitHub Pages yoqilgan boʻlsa ochiladi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjima varianti bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxati yoki pastki oʻng burchakdagi 🌐 belgidan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys tilidagi sahifaga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi variantga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayllari `nom.til-kodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Tez koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Ustun | Bob |
|---|---|
| 1 · Nuqta va chiziqlar asoslari | 01 Grafik asoslari (birinchi maslahat + daraja ustunli diagramma taqdimoti) · 02 Grafikni ifodalash (matritsa issiqlik xaritasi va xotira hajmi vizualizatsiya duel) · 03 Yoʻllar va bogʻlanish (Sia yakkaqoʻl taqdimoti + maslahat) |
| 2 · Yoʻllar va daraxtlar | 04 Daraxtlar (Moa maslahati + X3 yakkaqoʻl taqdimoti) · 05 Eyler va Hamilton (guruhiy muhokama) |
| 3 · Boʻlish va ajratish | 06 Tekislik va boʻyash (liniya xaritasi va jadval vizualizatsiyasi duel) · 07 Juftlash va oqim (rolli oʻyin + maslahat) |
| 4 · Eng yaxshi javob va sonlar bilan koʻrish | 08 Eng qisqa yoʻl (Haru yakkaqoʻl taqdimoti) · 09 Spektral grafik nazariyasi (maslahat + yakuniy guruh taqdimoti, ilgʻor) |
| Mashqlar | Mashqlar — har bobda 2 ta hisoblash masalasi (jami 18 ta), javobni kiritib tekshirish |
| Oxirgi bob | Amaliy mashq maydoni — yetkazib berish yoʻl topish markazi · imtihon jadvali ofisi · logistika tarmogʻini kengaytirish shtabi |

## Tuzilishi

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yoʻq, faqat shrift tashqaridan yuklanadi, brauzer xotirasi ishlatilmaydi)
- `content/` — boblar maʼlumoti, `tools/build.py` — yigʻish (`python3 tools/build.py`)
- `assets/` — umumiy uslub, personajlar, test va duel (`lab.css`, `lab.js`, `sprites.js`), 20 ta rasmli tajriba (`src/g1~g3.js` → `widgets.js`), amaliy mashq maydoni (`practice.js`), bilimlar indeksi va toʻplam (`js/kgx.js`)
- `img/source/` — asl infografika 9 varaq, `img/cover/` — 11 muqova (16-bit piksel art, 1920×1080), `img/scene/` — 9 sahna rasmi (har bobning 1-bosqich oʻxshatish qutisi), `img/og/` — ulashish uchun oldindan koʻrinish (muqovadan kesilgan)
- `docs/IMG_specs.md` — 11 muqova uchun koʻrsatma (16-bit RPG piksel art, oq fon)
- `docs/IMG_prompts.md` — yaratish vositasiga qoʻyiladigan ingliz tilidagi soʻrovlar (11 muqova + 9 tanlangan sahna), soʻrov toʻplami tartibi, saqlash nomlari
- `docs/WORK_NOTES.md` — oʻquvchi tashxisi, asl infografikadagi tuzatishlar, tekshiruv va oʻqitish usullari boʻyicha oʻz-oʻzini baholash (21/21)
- `docs/TEACHER_GUIDE.md` — oʻqituvchi uchun yoʻriqnoma (75 daqiqalik reja, guruh rollari, boblar boʻyicha eslatmalar, baholash mezonlari, dars taklifi)
- `docs/PERSONA_REVIEW.md` — persona tekshiruvi (maʼlumot va kodni endi oʻrganayotgan talaba nuqtai nazaridan) va kiritilgan oʻzgarishlar
- Tekshiruv vositalari: `tools/check.py` (390 va 1280px ekran), `tools/test_duels.py` (sardorlar duel), `tools/test_practice.py` (hisob tekshiruvi + amaliy mashq vazifalari), `tools/test_exercise.py` (mashqlarni baholash), `tools/make_og.py`

## Asl manbadan farqlar

Asl muqovadagi spektr {−2, −1, 0, 0, 1, 3} qiymatlari {−2, −1.17, 0, 0.69, 2.48} bilan, 7-bobdagi «oqim saqlanishi» tenglamasi «sigʻim cheklovi» bilan almashtirildi. Batafsil maʼlumot har bosqichdagi «Asl infografikani koʻrish» qutisida va `docs/WORK_NOTES.md` faylida.

---

Muallif · Ahn Sangsun ([tanishtiruv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Asl infografika: @eeanimation (siz taqdim etgan). Personaj rasmlari laboratoriya personaj toʻplamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatilmaydi.

---

<a id="ru"></a>

# Лаборатория теории графов — как видеть связи через точки и линии

Серия пояснений **теории графов** для тех, кто впервые знакомится с данными и кодом. Девять инфографик по теме разбиты на **9 глав** (в каждой два шага, 20–25 минут) и **практический полигон**. В каждой главе сцены консультации, групповой презентации, индивидуального доклада, дискуссии и ролевой игры сначала показывают, где применяется понятие. В основном тексте кода нет — кому интересно, раскройте блок «Смотрим на Python».

- Судья: Доктор · Группа 1 «Вершинная»: капитан Джупан-бот, стажёрка Сия (стажёр 1), помощница Хару, засекреченный X1 · Группа 2 «Рёберная»: капитан Исследователь-дрозофила, стажёрка Моа (стажёр 2), засекреченные X2, X3
- В каждой главе два капитана сражаются в «Дуэли капитанов», а Доктор-судья выносит решение только по результатам вычислений.

**Открыть:** https://adminmrobo.github.io/graph_theory_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Этот цикл доступен на корейском оригинале и на шести иностранных языках.

- Как выбрать: в верхнем меню — список 🌐 Язык или нижний баннер 🌐 в правом углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, вы переходите на соответствующую версию. Если открыт адрес перевода, он открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Оглавление

| Опора | Глава |
|---|---|
| 1 · Основы точек и линий | 01 Основы графов (первая консультация + столбчатая диаграмма степеней) · 02 Способы представления (дуэль: тепловая карта матрицы против визуализации объёма памяти) · 03 Пути и связность (индивидуальный доклад Сии + консультация) |
| 2 · Пути и деревья | 04 Деревья (консультация Моа + индивидуальный доклад X3) · 05 Эйлер и Гамильтон (групповая дискуссия) |
| 3 · Раскрасить и разделить | 06 Планарность и раскраска (дуэль: схема маршрутов против визуализации расписания) · 07 Паросочетание и потоки (ролевая игра + консультация) |
| 4 · Лучший ответ и числа | 08 Кратчайшие пути (индивидуальный доклад Хару) · 09 Спектральная теория графов (консультация + итоговая групповая презентация, углублённая) |
| Упражнения | Упражнения — по 2 вычислительные задачи в каждой главе (18), вводите числа для проверки |
| Финальная глава | Практический полигон — центр доставки · кабинет расписания экзаменов · штаб расширения склада |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешний запрос только для шрифта, хранилище браузера не используется)
- `content/` — данные глав, `tools/build.py` — сборка (`python3 tools/build.py`)
- `assets/` — общие стили, персонажи, квизы и дуэли (`lab.css`, `lab.js`, `sprites.js`), 20 опытов с рисунками (`src/g1~g3.js` → `widgets.js`), практический полигон (`practice.js`), указатель знаний и набор (`js/kgx.js`)
- `img/source/` — 9 исходных инфографик, `img/cover/` — 11 обложек (пиксель-арт 16-бит, 1920×1080), `img/scene/` — 9 сценических иллюстраций (блок аналогии в шаге 1 каждой главы), `img/og/` — превью для шеринга (вырезано из обложек)
- `docs/IMG_specs.md` — описания 11 обложек (16-бит RPG пиксель-арт, белый фон)
- `docs/IMG_prompts.md` — английские промпты для генераторов (11 обложек + выбранные 9 сцен), порядок запросов, имена файлов
- `docs/WORK_NOTES.md` — диагноз читателя, исправления исходных данных, проверки, самооценка педагогики (21/21)
- `docs/TEACHER_GUIDE.md` — руководство для преподавателя (план на 75 минут, роли в группах, заметки по главам, критерии оценки, предложения по темпу)
- `docs/PERSONA_REVIEW.md` — проверка персонажем (ориентация на студента, впервые изучающего данные и код) и внесённые изменения
- Инструменты проверки: `tools/check.py` (экраны 390 и 1280 px), `tools/test_duels.py` (дуэли капитанов), `tools/test_practice.py` (проверка вычислений + миссии полигона), `tools/test_exercise.py` (проверка упражнений), `tools/make_og.py`

## Отличия от исходного материала

Спектр {−2, −1, 0, 0, 1, 3} из исходной обложки заменён на {−2, −1.17, 0, 0.69, 2.48}, а формула «сохранения потока» в главе 7 — на «ограничение пропускной способности». Подробнее — в блоках «Исходная инфографика» каждого шага и в `docs/WORK_NOTES.md`.

---

Автор · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Исходная инфографика: @eeanimation (предоставлена пользователем). Изображения персонажей взяты из набора персонажей лаборатории (adminmrobo/fruitfly-lab-expressions) и без разрешения повторно использоваться не могут.

---

<a id="vi"></a>

# Phòng thí nghiệm lý thuyết đồ thị — Cách nhìn quan hệ bằng điểm và cạnh

Loạt bài giải thích **lý thuyết đồ thị** dành cho người mới học dữ liệu và lập trình. Chín chủ đề trong infographic được trình bày thành **9 chương** (mỗi chương 2 bước, khoảng 20–25 phút) và **sân luyện thực chiến**. Mỗi chương mở đầu bằng tình huống tư vấn, thuyết trình trực quan hóa dữ liệu, thuyết trình cá nhân, tranh luận hay đóng vai để thấy khái niệm dùng ở đâu. Phần chính không có mã nguồn; ai muốn xem thì mở hộp "Xem bằng mã Python".

- Giám khảo: Tiến sĩ · Nhóm 1 "Nhóm đỉnh": đội trưởng Chủ bàn tính, thực tập sinh Sia (thực tập 1), trợ lý Haru, X1 bí mật · Nhóm 2 "Nhóm nối cạnh": đội trưởng Nhà nghiên cứu Ruồi giấm, thực tập sinh Moa (thực tập 2), X2 và X3 bí mật
- Ở mỗi chương, hai đội trưởng đấu với nhau trong "Đối đầu đội trưởng", và Tiến sĩ chỉ chấm điểm dựa trên kết quả tính toán.

**Xem ngay:** https://adminmrobo.github.io/graph_theory_lab/index.vi.html (bật GitHub Pages để mở)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu bạn vào bằng địa chỉ bản dịch thì trang sẽ mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Trụ cột | Chương |
|---|---|
| 1 · Nền tảng điểm và cạnh | 01 Nhập môn đồ thị (tư vấn đầu tiên + thuyết trình biểu đồ bậc) · 02 Cách biểu diễn đồ thị (đấu trực quan hóa bản đồ nhiệt ma trận vs dung lượng lưu trữ) · 03 Đường đi và liên thông (thuyết trình cá nhân của Sia + tư vấn) |
| 2 · Đường đi và cây | 04 Cây (tư vấn của Moa + thuyết trình cá nhân của X3) · 05 Euler và Hamilton (tranh luận theo nhóm) |
| 3 · Vẽ không cắt và chia nhóm | 06 Tính phẳng và tô màu (đấu trực quan hóa sơ đồ tuyến và thời khóa biểu) · 07 Ghép cặp và luồng (đóng vai + tư vấn) |
| 4 · Lời giải tối ưu và nhìn bằng số | 08 Đường đi ngắn nhất (thuyết trình cá nhân của Haru) · 09 Lý thuyết phổ đồ thị (tư vấn + thuyết trình tốt nghiệp theo nhóm, nâng cao) |
| Luyện tập | Bài tập — mỗi chương 2 bài tính (18 bài), nhập số để chấm điểm |
| Chương cuối | Sân luyện thực chiến — Trung tâm tìm đường giao hàng · Văn phòng thời khóa biểu thi · Trụ sở mở rộng logistics |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — lắp ráp (`python3 tools/build.py`)
- `assets/` — kiểu dáng, nhân vật, quiz, đấu dùng chung (`lab.css`, `lab.js`, `sprites.js`), 20 thí nghiệm hình ảnh (`src/g1~g3.js` → `widgets.js`), sân luyện thực chiến (`practice.js`), chỉ mục tri thức và gói dữ liệu (`js/kgx.js`)
- `img/source/` — 9 infographic gốc, `img/cover/` — 11 ảnh bìa (pixel art 16-bit, 1920×1080), `img/scene/` — 9 ảnh tình huống (hộp ví von ở bước 1 mỗi chương), `img/og/` — ảnh xem trước khi chia sẻ (cắt từ ảnh bìa)
- `docs/IMG_specs.md` — mô tả 11 ảnh bìa (pixel art RPG 16-bit, nền trắng)
- `docs/IMG_prompts.md` — prompt tiếng Anh để dán vào công cụ tạo ảnh (11 ảnh bìa + 9 ảnh tình huống tùy chọn), thứ tự yêu cầu, tên tệp lưu
- `docs/WORK_NOTES.md` — chân dung người đọc, chỉnh sửa infographic gốc, kiểm tra lại tính toán, tự chấm phương pháp giảng dạy (21/21)
- `docs/TEACHER_GUIDE.md` — hướng dẫn cho người giảng (lịch 75 phút, phân vai nhóm, ghi chú từng chương, tiêu chí đánh giá, gợi ý tiến độ)
- `docs/PERSONA_REVIEW.md` — rà soát theo chân dung (lấy học sinh mới học dữ liệu và lập trình làm trung tâm) và nội dung đã sửa
- Công cụ kiểm tra: `tools/check.py` (màn hình 390·1280px), `tools/test_duels.py` (đấu đội trưởng), `tools/test_practice.py` (kiểm tra tính toán + nhiệm vụ sân luyện thực chiến), `tools/test_exercise.py` (chấm bài tập), `tools/make_og.py`

## Chỗ khác với bản gốc

Giá trị phổ {−2, −1, 0, 0, 1, 3} trong infographic gốc được đổi thành {−2, −1.17, 0, 0.69, 2.48}, và công thức "bảo toàn luồng" ở chương 7 được viết lại thành "giới hạn sức chứa". Chi tiết xem trong hộp "Xem infographic gốc" của từng bước và `docs/WORK_NOTES.md`.

---

Biên soạn · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Infographic gốc: @eeanimation (do người dùng cung cấp). Hình nhân vật dùng bộ nhân vật của phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions), không được tái sử dụng khi chưa có sự cho phép.

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 图论实验室 —— 用点和线看关系的方法

这是为初次学习数据和代码的人准备的**图论**实验室讲解系列。信息图的9张内容分成**9章**（每章2个阶段，20~25分钟）和**实战练习场**来讲解，每章通过咨询 · 数据可视化小组发表 · 个人发表 · 讨论 · 角色扮演场景，先展示概念的用途。正文中没有代码，想看的人展开「用Python代码看」折叠框即可。

- 审判：博士 · 第1组「顶点组」：组长周判官、实习生西娅（实习1）、助手哈鲁、未公开 X1 · 第2组「连线组」：组长果蝇研究员、实习生茉雅（实习2）、未公开 X2、X3
- 每章两位组长通过「组长对决」交锋，审判博士只根据计算结果判定。

**直接查看：** https://adminmrobo.github.io/graph_theory_lab/index.zh.html （开启 GitHub Pages 后可打开）

## 语言

本系列提供韩语原版和6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到对应语言版。通过翻译版网址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 支柱 | 章 |
|---|---|
| 1 · 点与线的基础 | 01 图的基础（首次咨询 + 度数柱状图发表）· 02 图的表示（矩阵热力图 vs 存储空间可视化对决）· 03 路径与连通（西娅个人发表 + 咨询） |
| 2 · 路径与树 | 04 树（茉雅咨询 + X3 个人发表）· 05 欧拉与哈密顿（小组讨论） |
| 3 · 划分与着色 | 06 平面性与着色（路线图 vs 时间表可视化对决）· 07 匹配与流（角色扮演 + 咨询） |
| 4 · 用最优解和数字来看 | 08 最短路径（哈鲁个人发表）· 09 谱图论（咨询 + 毕业小组发表，进阶） |
| 练习 | 练习题 —— 每章2道计算题（共18道），输入数字评分 |
| 最后一章 | 实战练习场 —— 配送路线中心 · 考试时间表办公室 · 物流管扩建总部 |

## 构成

- `index.html`、`NN_*.html`、`practice/index.html` —— 页面（不使用外部库，仅外部请求字体，不使用浏览器存储）
- `content/` —— 各章内容数据，`tools/build.py` —— 组装（`python3 tools/build.py`）
- `assets/` —— 共用样式·角色·测验·对决（`lab.css`、`lab.js`、`sprites.js`），20个图示实验（`src/g1~g3.js` → `widgets.js`），实战练习场（`practice.js`），知识索引·资料包（`js/kgx.js`）
- `img/source/` —— 原始信息图9张，`img/cover/` —— 封面11张（16位像素风，1920×1080），`img/scene/` —— 场景图9张（每章第1阶段的比喻框），`img/og/` —— 分享预览（从封面裁切）
- `docs/IMG_specs.md` —— 封面11张的指示文（16位RPG像素风，白色背景）
- `docs/IMG_prompts.md` —— 粘贴到生成工具中的英文提示词（封面11张 + 可选场景9张）、请求顺序、保存文件名
- `docs/WORK_NOTES.md` —— 读者诊断、原始资料修正、验算、教学法自评（21/21）
- `docs/TEACHER_GUIDE.md` —— 讲师用进行指南（75分钟进度表、小组角色分配、各章备注、评分标准、进度建议）
- `docs/PERSONA_REVIEW.md` —— 角色检验（以初学数据和代码的学生为中心）及修改记录
- 检验工具：`tools/check.py`（390·1280px 屏幕）、`tools/test_duels.py`（组长对决）、`tools/test_practice.py`（计算验算 + 实战练习场任务）、`tools/test_exercise.py`（练习题评分）、`tools/make_og.py`

## 与原始资料不同之处

原始封面的谱 {−2, −1, 0, 0, 1, 3} 改为 {−2, −1.17, 0, 0.69, 2.48}，第7章的「流量守恒」公式改写为「容量限制」。详见各阶段的「查看原始信息图」框及 `docs/WORK_NOTES.md`。

---

撰文 · 安相善（[介绍](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · M-Robo 公司 CEO
原始信息图：@eeanimation（用户提供）。角色图使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="en"></a>

# Graph Theory Lab — Seeing relationships as points and lines

This is a commentary series for people learning data and code from scratch, the **Graph Theory** lab. The nine topics of the nine-sheet infographic are covered in **9 chapters** (2 stages each, 20–25 minutes) plus **practice halls**, and each chapter first shows where the concept is used through consultation, data visualization team presentations, individual presentations, discussions, and role-play scenes. The main text has no code; if you're curious, open the "See it in Python code" collapsible box.

- Judge: the Doctor · Team 1 "Corner-point team": team leader AbaBot, intern Sia (Intern 1), assistant Haru, secret X1 · Team 2 "Connecting-line team": team leader Fruit Fly Researcher, intern Moa (Intern 2), secret X2, X3
- In each chapter the two team leaders face off in a "Team Leader Showdown," and the Doctor judges only by the results of the calculations.

**View it here:** https://adminmrobo.github.io/graph_theory_lab/index.en.html (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and in 6 translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switching: on your first visit to the Korean page, if your browser language is a supported one, you're moved to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (or similar) to the end of the address to open directly in that language.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Pillar | Chapter |
|---|---|
| 1 · Basics of points and lines | 01 Graph basics (first consultation + degree bar-chart presentation) · 02 Graph representations (adjacency-matrix heatmap vs storage-size visualization showdown) · 03 Paths and connectivity (Sia's individual presentation + consultation) |
| 2 · Routes and trees | 04 Trees (Moa's consultation + X3's individual presentation) · 05 Euler and Hamilton (team discussion) |
| 3 · Dividing and sorting | 06 Planarity and coloring (transit map vs timetable visualization showdown) · 07 Matching and flow (role play + consultation) |
| 4 · The best answer, seen through numbers | 08 Shortest paths (Haru's individual presentation) · 09 Spectral graph theory (consultation + graduation team presentation, advanced) |
| Exercises | Exercises — two calculation problems per chapter (18 total), graded by entering numbers |
| Final chapter | Practice halls — delivery route center · exam timetable office · logistics pipeline expansion HQ |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are loaded externally; no browser storage used)
- `content/` — per-chapter content data; `tools/build.py` — assembly (`python3 tools/build.py`)
- `assets/` — shared styles, characters, quizzes, and showdowns (`lab.css`, `lab.js`, `sprites.js`); 20 picture experiments (`src/g1~g3.js` → `widgets.js`); practice halls (`practice.js`); knowledge index and bundle (`js/kgx.js`)
- `img/source/` — the nine original infographic sheets; `img/cover/` — 11 cover images (16-bit pixel art, 1920×1080); `img/scene/` — 9 scene images (one analogy box per chapter's Stage 1); `img/og/` — share previews (cropped from the covers)
- `docs/IMG_specs.md` — instructions for the 11 cover images (16-bit RPG pixel art, white background)
- `docs/IMG_prompts.md` — English prompts to paste into the generation tool (11 covers + 9 optional scene images), request bundle order, and save names
- `docs/WORK_NOTES.md` — reader diagnosis, corrections to the original, cross-checks, and teaching self-score (21/21)
- `docs/TEACHER_GUIDE.md` — instructor guide (75-minute schedule, team role split, per-chapter notes, grading criteria, pacing suggestions)
- `docs/PERSONA_REVIEW.md` — persona review (centered on students learning data and code for the first time) and changes made
- Check tools: `tools/check.py` (390 and 1280px screens), `tools/test_duels.py` (team leader showdowns), `tools/test_practice.py` (calculation cross-checks + practice hall missions), `tools/test_exercise.py` (exercise grading), `tools/make_og.py`

## Where this differs from the original

The original cover's spectrum {−2, −1, 0, 0, 1, 3} was rewritten as {−2, −1.17, 0, 0.69, 2.48}, and the "flow conservation" equation in Chapter 7 was rewritten as "capacity limit." For details, see the "View the original infographic" box in each stage and `docs/WORK_NOTES.md`.

---

Written by Ahn Sangsun ([about](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Original infographic: @eeanimation (provided by the user). Character art uses the lab's character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# 图论实验室 —— 用点和线看关系的方法

这是为初次学习数据和代码的人准备的**图论**实验室讲解系列。信息图的9张内容分成**9章**（每章2个阶段，20~25分钟）和**实战练习场**来讲解，每章通过咨询 · 数据可视化小组发表 · 个人发表 · 讨论 · 角色扮演场景，先展示概念的用途。正文中没有代码，想看的人展开「用Python代码看」折叠框即可。

- 审判：博士 · 第1组「顶点组」：组长周判官、实习生西娅（实习1）、助手哈鲁、未公开 X1 · 第2组「连线组」：组长果蝇研究员、实习生茉雅（实习2）、未公开 X2、X3
- 每章两位组长通过「组长对决」交锋，审判博士只根据计算结果判定。

**直接查看：** https://adminmrobo.github.io/graph_theory_lab/index.zh.html （开启 GitHub Pages 后可打开）

## 语言

本系列提供韩语原版和6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到对应语言版。通过翻译版网址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 支柱 | 章 |
|---|---|
| 1 · 点与线的基础 | 01 图的基础（首次咨询 + 度数柱状图发表）· 02 图的表示（矩阵热力图 vs 存储空间可视化对决）· 03 路径与连通（西娅个人发表 + 咨询） |
| 2 · 路径与树 | 04 树（茉雅咨询 + X3 个人发表）· 05 欧拉与哈密顿（小组讨论） |
| 3 · 划分与着色 | 06 平面性与着色（路线图 vs 时间表可视化对决）· 07 匹配与流（角色扮演 + 咨询） |
| 4 · 用最优解和数字来看 | 08 最短路径（哈鲁个人发表）· 09 谱图论（咨询 + 毕业小组发表，进阶） |
| 练习 | 练习题 —— 每章2道计算题（共18道），输入数字评分 |
| 最后一章 | 实战练习场 —— 配送路线中心 · 考试时间表办公室 · 物流管扩建总部 |

## 构成

- `index.html`、`NN_*.html`、`practice/index.html` —— 页面（不使用外部库，仅外部请求字体，不使用浏览器存储）
- `content/` —— 各章内容数据，`tools/build.py` —— 组装（`python3 tools/build.py`）
- `assets/` —— 共用样式·角色·测验·对决（`lab.css`、`lab.js`、`sprites.js`），20个图示实验（`src/g1~g3.js` → `widgets.js`），实战练习场（`practice.js`），知识索引·资料包（`js/kgx.js`）
- `img/source/` —— 原始信息图9张，`img/cover/` —— 封面11张（16位像素风，1920×1080），`img/scene/` —— 场景图9张（每章第1阶段的比喻框），`img/og/` —— 分享预览（从封面裁切）
- `docs/IMG_specs.md` —— 封面11张的指示文（16位RPG像素风，白色背景）
- `docs/IMG_prompts.md` —— 粘贴到生成工具中的英文提示词（封面11张 + 可选场景9张）、请求顺序、保存文件名
- `docs/WORK_NOTES.md` —— 读者诊断、原始资料修正、验算、教学法自评（21/21）
- `docs/TEACHER_GUIDE.md` —— 讲师用进行指南（75分钟进度表、小组角色分配、各章备注、评分标准、进度建议）
- `docs/PERSONA_REVIEW.md` —— 角色检验（以初学数据和代码的学生为中心）及修改记录
- 检验工具：`tools/check.py`（390·1280px 屏幕）、`tools/test_duels.py`（组长对决）、`tools/test_practice.py`（计算验算 + 实战练习场任务）、`tools/test_exercise.py`（练习题评分）、`tools/make_og.py`

## 与原始资料不同之处

原始封面的谱 {−2, −1, 0, 0, 1, 3} 改为 {−2, −1.17, 0, 0.69, 2.48}，第7章的「流量守恒」公式改写为「容量限制」。详见各阶段的「查看原始信息图」框及 `docs/WORK_NOTES.md`。

---

撰文 · 安相善（[介绍](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · M-Robo 公司 CEO
原始信息图：@eeanimation（用户提供）。角色图使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# グラフ理論研究室 — 点と線で関係を見る方法

データとコードを初めて学ぶ方のための **グラフ理論** 研究室の解説シリーズです。元の図解9枚にある9つのテーマを **9つの章**（章ごとに2段階、20〜25分）と **実践演習場** で扱いました。章ごとに相談・データ可視化の班発表・個人発表・討論・ロールプレイの場面で、概念がどこで使われるかを先に見せます。本文にはコードはありません。気になる方は「Pythonコードで見る」の折りたたみを開いてください。

- 審判：博士 · 1班「頂点班」：班長 主判（アバボット）、インターンのシア（インターン1）、助手のハル、未公開 X1 · 2班「辺班」：班長 ショウジョウバエ研究員、インターンのモア（インターン2）、未公開 X2、X3
- 章ごとに二人の班長が「班長対決」で競い、審判の博士は計算結果だけで判定します。

**すぐ見る:** https://adminmrobo.github.io/graph_theory_lab/index.ja.html （GitHub Pages を有効にすると開きます）

## 言語

このシリーズは韓国語の原本と、外国語版6種で見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版へ移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 柱 | 章 |
|---|---|
| 1 · 点と線の基礎 | 01 グラフの基礎（初回の相談 + 次数の棒グラフ発表） · 02 グラフの表現（行列のヒートマップ vs 保存容量の可視化対決） · 03 経路と連結（シアの個人発表 + 相談） |
| 2 · 道と木 | 04 木（モアの相談 + X3 の個人発表） · 05 オイラーとハミルトン（班の討論） |
| 3 · そして分ける | 06 平面性と彩色（路線図 vs 時間割の可視化対決） · 07 マッチングとフロー（ロールプレイ + 相談） |
| 4 · 最良の答えと数で見る | 08 最短経路（ハルの個人発表） · 09 スペクトルグラフ理論（相談 + 卒業の班発表、発展） |
| 練習 | 練習問題 — 章ごとに計算問題2問（18問）、数字を入力して採点 |
| 最後の章 | 実践演習場 — 配達ルート案内センター · 試験時間割事務所 · 物流の管増強本部 |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部から取得、ブラウザの保存領域は使わない）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立て（`python3 tools/build.py`）
- `assets/` — 共通のスタイル・キャラクター・クイズ・対決（`lab.css`、`lab.js`、`sprites.js`）、図の実験20種（`src/g1~g3.js` → `widgets.js`）、実践演習場（`practice.js`）、知識索引・パッケージ（`js/kgx.js`）
- `img/source/` — 元の図解9枚、`img/cover/` — 表紙11枚（16ビットのドット絵、1920×1080）、`img/scene/` — 場面の絵9枚（各章の段階1のたとえの枠）、`img/og/` — 共有プレビュー（表紙から切り出し）
- `docs/IMG_specs.md` — 表紙11枚の指示（16ビットRPGのドット絵、白背景）
- `docs/IMG_prompts.md` — 生成ツールに貼る英語のプロンプト（表紙11枚＋選択した場面9枚）、依頼の順番、保存名
- `docs/WORK_NOTES.md` — 読者の分析、元の図解の訂正、検算、教授法の自己採点（21/21）
- `docs/TEACHER_GUIDE.md` — 講師向けの進行ガイド（75分の進行表、班の役割分担、章ごとのメモ、評価基準、進度の提案）
- `docs/PERSONA_REVIEW.md` — ペルソナによる検査（データ・コードを初めて学ぶ学生が中心）と反映の記録
- 検査ツール: `tools/check.py`（390・1280pxの画面）、`tools/test_duels.py`（班長対決）、`tools/test_practice.py`（計算の検算＋実践演習場のミッション）、`tools/test_exercise.py`（練習問題の採点）、`tools/make_og.py`

## 元の図解と異なる点

元の表紙のスペクトル {−2, −1, 0, 0, 1, 3} は {−2, −1.17, 0, 0.69, 2.48} に、7章の「流れの保存」の式は「容量の制限」に書き換えています。詳しくは各段階の「元の図解を見る」の枠と `docs/WORK_NOTES.md` を参照してください。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · (株)M-Robo 代表
元の図解：@eeanimation（ユーザー提供）。キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Grafik nazariyasi laboratoriyasi — nuqta va chiziqlar bilan bogʻlanishni koʻrish

Maʼlumot va kodni endi oʻrganayotganlar uchun **grafik nazariyasi** boʻyicha tushuntirish seriyasi. Infografikadagi 9 varaq 9 ta bobga boʻlingan (har bobda 2 bosqich, 20–25 daqiqa) va amaliy mashq maydoni bilan ochilgan. Har bobda maslahat, maʼlumot vizualizatsiyasi guruh taqdimoti, yakkaqoʻl taqdimot, muhokama, rolli oʻyin sahnalari orqali tushuncha qayerda ishlatilishi avval koʻrsatiladi. Asosiy matnda kod yoʻq; qiziqsangiz «Python kodi bilan koʻring» qutisini oching.

- Hakam: Doktor · 1-guruh «Uchi nuqtalar guruhi»: sardor Juchtakbot, aʼzo Sia (1-stajyor), yordamchi Haru, yashirin X1 · 2-guruh «Chiziqlar guruhi»: sardor Meva pashshasi tadqiqotchisi, aʼzo Moa (2-stajyor), yashirin X2, X3
- Har bobda ikki sardor «Sardorlar duelida» bellashadi; hakam Doktor faqat hisob natijasiga qarab hukm chiqaradi.

**Tez koʻrish:** https://adminmrobo.github.io/graph_theory_lab/index.uz.html (GitHub Pages yoqilgan boʻlsa ochiladi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjima varianti bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxati yoki pastki oʻng burchakdagi 🌐 belgidan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys tilidagi sahifaga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi variantga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayllari `nom.til-kodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Tez koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Ustun | Bob |
|---|---|
| 1 · Nuqta va chiziqlar asoslari | 01 Grafik asoslari (birinchi maslahat + daraja ustunli diagramma taqdimoti) · 02 Grafikni ifodalash (matritsa issiqlik xaritasi va xotira hajmi vizualizatsiya duel) · 03 Yoʻllar va bogʻlanish (Sia yakkaqoʻl taqdimoti + maslahat) |
| 2 · Yoʻllar va daraxtlar | 04 Daraxtlar (Moa maslahati + X3 yakkaqoʻl taqdimoti) · 05 Eyler va Hamilton (guruhiy muhokama) |
| 3 · Boʻlish va ajratish | 06 Tekislik va boʻyash (liniya xaritasi va jadval vizualizatsiyasi duel) · 07 Juftlash va oqim (rolli oʻyin + maslahat) |
| 4 · Eng yaxshi javob va sonlar bilan koʻrish | 08 Eng qisqa yoʻl (Haru yakkaqoʻl taqdimoti) · 09 Spektral grafik nazariyasi (maslahat + yakuniy guruh taqdimoti, ilgʻor) |
| Mashqlar | Mashqlar — har bobda 2 ta hisoblash masalasi (jami 18 ta), javobni kiritib tekshirish |
| Oxirgi bob | Amaliy mashq maydoni — yetkazib berish yoʻl topish markazi · imtihon jadvali ofisi · logistika tarmogʻini kengaytirish shtabi |

## Tuzilishi

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yoʻq, faqat shrift tashqaridan yuklanadi, brauzer xotirasi ishlatilmaydi)
- `content/` — boblar maʼlumoti, `tools/build.py` — yigʻish (`python3 tools/build.py`)
- `assets/` — umumiy uslub, personajlar, test va duel (`lab.css`, `lab.js`, `sprites.js`), 20 ta rasmli tajriba (`src/g1~g3.js` → `widgets.js`), amaliy mashq maydoni (`practice.js`), bilimlar indeksi va toʻplam (`js/kgx.js`)
- `img/source/` — asl infografika 9 varaq, `img/cover/` — 11 muqova (16-bit piksel art, 1920×1080), `img/scene/` — 9 sahna rasmi (har bobning 1-bosqich oʻxshatish qutisi), `img/og/` — ulashish uchun oldindan koʻrinish (muqovadan kesilgan)
- `docs/IMG_specs.md` — 11 muqova uchun koʻrsatma (16-bit RPG piksel art, oq fon)
- `docs/IMG_prompts.md` — yaratish vositasiga qoʻyiladigan ingliz tilidagi soʻrovlar (11 muqova + 9 tanlangan sahna), soʻrov toʻplami tartibi, saqlash nomlari
- `docs/WORK_NOTES.md` — oʻquvchi tashxisi, asl infografikadagi tuzatishlar, tekshiruv va oʻqitish usullari boʻyicha oʻz-oʻzini baholash (21/21)
- `docs/TEACHER_GUIDE.md` — oʻqituvchi uchun yoʻriqnoma (75 daqiqalik reja, guruh rollari, boblar boʻyicha eslatmalar, baholash mezonlari, dars taklifi)
- `docs/PERSONA_REVIEW.md` — persona tekshiruvi (maʼlumot va kodni endi oʻrganayotgan talaba nuqtai nazaridan) va kiritilgan oʻzgarishlar
- Tekshiruv vositalari: `tools/check.py` (390 va 1280px ekran), `tools/test_duels.py` (sardorlar duel), `tools/test_practice.py` (hisob tekshiruvi + amaliy mashq vazifalari), `tools/test_exercise.py` (mashqlarni baholash), `tools/make_og.py`

## Asl manbadan farqlar

Asl muqovadagi spektr {−2, −1, 0, 0, 1, 3} qiymatlari {−2, −1.17, 0, 0.69, 2.48} bilan, 7-bobdagi «oqim saqlanishi» tenglamasi «sigʻim cheklovi» bilan almashtirildi. Batafsil maʼlumot har bosqichdagi «Asl infografikani koʻrish» qutisida va `docs/WORK_NOTES.md` faylida.

---

Muallif · Ahn Sangsun ([tanishtiruv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Asl infografika: @eeanimation (siz taqdim etgan). Personaj rasmlari laboratoriya personaj toʻplamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatilmaydi.

---

<a id="ru"></a>

# Лаборатория теории графов — как видеть связи через точки и линии

Серия пояснений **теории графов** для тех, кто впервые знакомится с данными и кодом. Девять инфографик по теме разбиты на **9 глав** (в каждой два шага, 20–25 минут) и **практический полигон**. В каждой главе сцены консультации, групповой презентации, индивидуального доклада, дискуссии и ролевой игры сначала показывают, где применяется понятие. В основном тексте кода нет — кому интересно, раскройте блок «Смотрим на Python».

- Судья: Доктор · Группа 1 «Вершинная»: капитан Джупан-бот, стажёрка Сия (стажёр 1), помощница Хару, засекреченный X1 · Группа 2 «Рёберная»: капитан Исследователь-дрозофила, стажёрка Моа (стажёр 2), засекреченные X2, X3
- В каждой главе два капитана сражаются в «Дуэли капитанов», а Доктор-судья выносит решение только по результатам вычислений.

**Открыть:** https://adminmrobo.github.io/graph_theory_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Этот цикл доступен на корейском оригинале и на шести иностранных языках.

- Как выбрать: в верхнем меню — список 🌐 Язык или нижний баннер 🌐 в правом углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, вы переходите на соответствующую версию. Если открыт адрес перевода, он открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Оглавление

| Опора | Глава |
|---|---|
| 1 · Основы точек и линий | 01 Основы графов (первая консультация + столбчатая диаграмма степеней) · 02 Способы представления (дуэль: тепловая карта матрицы против визуализации объёма памяти) · 03 Пути и связность (индивидуальный доклад Сии + консультация) |
| 2 · Пути и деревья | 04 Деревья (консультация Моа + индивидуальный доклад X3) · 05 Эйлер и Гамильтон (групповая дискуссия) |
| 3 · Раскрасить и разделить | 06 Планарность и раскраска (дуэль: схема маршрутов против визуализации расписания) · 07 Паросочетание и потоки (ролевая игра + консультация) |
| 4 · Лучший ответ и числа | 08 Кратчайшие пути (индивидуальный доклад Хару) · 09 Спектральная теория графов (консультация + итоговая групповая презентация, углублённая) |
| Упражнения | Упражнения — по 2 вычислительные задачи в каждой главе (18), вводите числа для проверки |
| Финальная глава | Практический полигон — центр доставки · кабинет расписания экзаменов · штаб расширения склада |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешний запрос только для шрифта, хранилище браузера не используется)
- `content/` — данные глав, `tools/build.py` — сборка (`python3 tools/build.py`)
- `assets/` — общие стили, персонажи, квизы и дуэли (`lab.css`, `lab.js`, `sprites.js`), 20 опытов с рисунками (`src/g1~g3.js` → `widgets.js`), практический полигон (`practice.js`), указатель знаний и набор (`js/kgx.js`)
- `img/source/` — 9 исходных инфографик, `img/cover/` — 11 обложек (пиксель-арт 16-бит, 1920×1080), `img/scene/` — 9 сценических иллюстраций (блок аналогии в шаге 1 каждой главы), `img/og/` — превью для шеринга (вырезано из обложек)
- `docs/IMG_specs.md` — описания 11 обложек (16-бит RPG пиксель-арт, белый фон)
- `docs/IMG_prompts.md` — английские промпты для генераторов (11 обложек + выбранные 9 сцен), порядок запросов, имена файлов
- `docs/WORK_NOTES.md` — диагноз читателя, исправления исходных данных, проверки, самооценка педагогики (21/21)
- `docs/TEACHER_GUIDE.md` — руководство для преподавателя (план на 75 минут, роли в группах, заметки по главам, критерии оценки, предложения по темпу)
- `docs/PERSONA_REVIEW.md` — проверка персонажем (ориентация на студента, впервые изучающего данные и код) и внесённые изменения
- Инструменты проверки: `tools/check.py` (экраны 390 и 1280 px), `tools/test_duels.py` (дуэли капитанов), `tools/test_practice.py` (проверка вычислений + миссии полигона), `tools/test_exercise.py` (проверка упражнений), `tools/make_og.py`

## Отличия от исходного материала

Спектр {−2, −1, 0, 0, 1, 3} из исходной обложки заменён на {−2, −1.17, 0, 0.69, 2.48}, а формула «сохранения потока» в главе 7 — на «ограничение пропускной способности». Подробнее — в блоках «Исходная инфографика» каждого шага и в `docs/WORK_NOTES.md`.

---

Автор · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Исходная инфографика: @eeanimation (предоставлена пользователем). Изображения персонажей взяты из набора персонажей лаборатории (adminmrobo/fruitfly-lab-expressions) и без разрешения повторно использоваться не могут.

---

<a id="vi"></a>

# Phòng thí nghiệm lý thuyết đồ thị — Cách nhìn quan hệ bằng điểm và cạnh

Loạt bài giải thích **lý thuyết đồ thị** dành cho người mới học dữ liệu và lập trình. Chín chủ đề trong infographic được trình bày thành **9 chương** (mỗi chương 2 bước, khoảng 20–25 phút) và **sân luyện thực chiến**. Mỗi chương mở đầu bằng tình huống tư vấn, thuyết trình trực quan hóa dữ liệu, thuyết trình cá nhân, tranh luận hay đóng vai để thấy khái niệm dùng ở đâu. Phần chính không có mã nguồn; ai muốn xem thì mở hộp "Xem bằng mã Python".

- Giám khảo: Tiến sĩ · Nhóm 1 "Nhóm đỉnh": đội trưởng Chủ bàn tính, thực tập sinh Sia (thực tập 1), trợ lý Haru, X1 bí mật · Nhóm 2 "Nhóm nối cạnh": đội trưởng Nhà nghiên cứu Ruồi giấm, thực tập sinh Moa (thực tập 2), X2 và X3 bí mật
- Ở mỗi chương, hai đội trưởng đấu với nhau trong "Đối đầu đội trưởng", và Tiến sĩ chỉ chấm điểm dựa trên kết quả tính toán.

**Xem ngay:** https://adminmrobo.github.io/graph_theory_lab/index.vi.html (bật GitHub Pages để mở)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu bạn vào bằng địa chỉ bản dịch thì trang sẽ mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Trụ cột | Chương |
|---|---|
| 1 · Nền tảng điểm và cạnh | 01 Nhập môn đồ thị (tư vấn đầu tiên + thuyết trình biểu đồ bậc) · 02 Cách biểu diễn đồ thị (đấu trực quan hóa bản đồ nhiệt ma trận vs dung lượng lưu trữ) · 03 Đường đi và liên thông (thuyết trình cá nhân của Sia + tư vấn) |
| 2 · Đường đi và cây | 04 Cây (tư vấn của Moa + thuyết trình cá nhân của X3) · 05 Euler và Hamilton (tranh luận theo nhóm) |
| 3 · Vẽ không cắt và chia nhóm | 06 Tính phẳng và tô màu (đấu trực quan hóa sơ đồ tuyến và thời khóa biểu) · 07 Ghép cặp và luồng (đóng vai + tư vấn) |
| 4 · Lời giải tối ưu và nhìn bằng số | 08 Đường đi ngắn nhất (thuyết trình cá nhân của Haru) · 09 Lý thuyết phổ đồ thị (tư vấn + thuyết trình tốt nghiệp theo nhóm, nâng cao) |
| Luyện tập | Bài tập — mỗi chương 2 bài tính (18 bài), nhập số để chấm điểm |
| Chương cuối | Sân luyện thực chiến — Trung tâm tìm đường giao hàng · Văn phòng thời khóa biểu thi · Trụ sở mở rộng logistics |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — lắp ráp (`python3 tools/build.py`)
- `assets/` — kiểu dáng, nhân vật, quiz, đấu dùng chung (`lab.css`, `lab.js`, `sprites.js`), 20 thí nghiệm hình ảnh (`src/g1~g3.js` → `widgets.js`), sân luyện thực chiến (`practice.js`), chỉ mục tri thức và gói dữ liệu (`js/kgx.js`)
- `img/source/` — 9 infographic gốc, `img/cover/` — 11 ảnh bìa (pixel art 16-bit, 1920×1080), `img/scene/` — 9 ảnh tình huống (hộp ví von ở bước 1 mỗi chương), `img/og/` — ảnh xem trước khi chia sẻ (cắt từ ảnh bìa)
- `docs/IMG_specs.md` — mô tả 11 ảnh bìa (pixel art RPG 16-bit, nền trắng)
- `docs/IMG_prompts.md` — prompt tiếng Anh để dán vào công cụ tạo ảnh (11 ảnh bìa + 9 ảnh tình huống tùy chọn), thứ tự yêu cầu, tên tệp lưu
- `docs/WORK_NOTES.md` — chân dung người đọc, chỉnh sửa infographic gốc, kiểm tra lại tính toán, tự chấm phương pháp giảng dạy (21/21)
- `docs/TEACHER_GUIDE.md` — hướng dẫn cho người giảng (lịch 75 phút, phân vai nhóm, ghi chú từng chương, tiêu chí đánh giá, gợi ý tiến độ)
- `docs/PERSONA_REVIEW.md` — rà soát theo chân dung (lấy học sinh mới học dữ liệu và lập trình làm trung tâm) và nội dung đã sửa
- Công cụ kiểm tra: `tools/check.py` (màn hình 390·1280px), `tools/test_duels.py` (đấu đội trưởng), `tools/test_practice.py` (kiểm tra tính toán + nhiệm vụ sân luyện thực chiến), `tools/test_exercise.py` (chấm bài tập), `tools/make_og.py`

## Chỗ khác với bản gốc

Giá trị phổ {−2, −1, 0, 0, 1, 3} trong infographic gốc được đổi thành {−2, −1.17, 0, 0.69, 2.48}, và công thức "bảo toàn luồng" ở chương 7 được viết lại thành "giới hạn sức chứa". Chi tiết xem trong hộp "Xem infographic gốc" của từng bước và `docs/WORK_NOTES.md`.

---

Biên soạn · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Infographic gốc: @eeanimation (do người dùng cung cấp). Hình nhân vật dùng bộ nhân vật của phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions), không được tái sử dụng khi chưa có sự cho phép.

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# グラフ理論研究室 — 点と線で関係を見る方法

データとコードを初めて学ぶ方のための **グラフ理論** 研究室の解説シリーズです。元の図解9枚にある9つのテーマを **9つの章**（章ごとに2段階、20〜25分）と **実践演習場** で扱いました。章ごとに相談・データ可視化の班発表・個人発表・討論・ロールプレイの場面で、概念がどこで使われるかを先に見せます。本文にはコードはありません。気になる方は「Pythonコードで見る」の折りたたみを開いてください。

- 審判：博士 · 1班「頂点班」：班長 主判（アバボット）、インターンのシア（インターン1）、助手のハル、未公開 X1 · 2班「辺班」：班長 ショウジョウバエ研究員、インターンのモア（インターン2）、未公開 X2、X3
- 章ごとに二人の班長が「班長対決」で競い、審判の博士は計算結果だけで判定します。

**すぐ見る:** https://adminmrobo.github.io/graph_theory_lab/index.ja.html （GitHub Pages を有効にすると開きます）

## 言語

このシリーズは韓国語の原本と、外国語版6種で見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版へ移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 柱 | 章 |
|---|---|
| 1 · 点と線の基礎 | 01 グラフの基礎（初回の相談 + 次数の棒グラフ発表） · 02 グラフの表現（行列のヒートマップ vs 保存容量の可視化対決） · 03 経路と連結（シアの個人発表 + 相談） |
| 2 · 道と木 | 04 木（モアの相談 + X3 の個人発表） · 05 オイラーとハミルトン（班の討論） |
| 3 · そして分ける | 06 平面性と彩色（路線図 vs 時間割の可視化対決） · 07 マッチングとフロー（ロールプレイ + 相談） |
| 4 · 最良の答えと数で見る | 08 最短経路（ハルの個人発表） · 09 スペクトルグラフ理論（相談 + 卒業の班発表、発展） |
| 練習 | 練習問題 — 章ごとに計算問題2問（18問）、数字を入力して採点 |
| 最後の章 | 実践演習場 — 配達ルート案内センター · 試験時間割事務所 · 物流の管増強本部 |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部から取得、ブラウザの保存領域は使わない）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立て（`python3 tools/build.py`）
- `assets/` — 共通のスタイル・キャラクター・クイズ・対決（`lab.css`、`lab.js`、`sprites.js`）、図の実験20種（`src/g1~g3.js` → `widgets.js`）、実践演習場（`practice.js`）、知識索引・パッケージ（`js/kgx.js`）
- `img/source/` — 元の図解9枚、`img/cover/` — 表紙11枚（16ビットのドット絵、1920×1080）、`img/scene/` — 場面の絵9枚（各章の段階1のたとえの枠）、`img/og/` — 共有プレビュー（表紙から切り出し）
- `docs/IMG_specs.md` — 表紙11枚の指示（16ビットRPGのドット絵、白背景）
- `docs/IMG_prompts.md` — 生成ツールに貼る英語のプロンプト（表紙11枚＋選択した場面9枚）、依頼の順番、保存名
- `docs/WORK_NOTES.md` — 読者の分析、元の図解の訂正、検算、教授法の自己採点（21/21）
- `docs/TEACHER_GUIDE.md` — 講師向けの進行ガイド（75分の進行表、班の役割分担、章ごとのメモ、評価基準、進度の提案）
- `docs/PERSONA_REVIEW.md` — ペルソナによる検査（データ・コードを初めて学ぶ学生が中心）と反映の記録
- 検査ツール: `tools/check.py`（390・1280pxの画面）、`tools/test_duels.py`（班長対決）、`tools/test_practice.py`（計算の検算＋実践演習場のミッション）、`tools/test_exercise.py`（練習問題の採点）、`tools/make_og.py`

## 元の図解と異なる点

元の表紙のスペクトル {−2, −1, 0, 0, 1, 3} は {−2, −1.17, 0, 0.69, 2.48} に、7章の「流れの保存」の式は「容量の制限」に書き換えています。詳しくは各段階の「元の図解を見る」の枠と `docs/WORK_NOTES.md` を参照してください。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · (株)M-Robo 代表
元の図解：@eeanimation（ユーザー提供）。キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="en"></a>

# Graph Theory Lab — Seeing relationships as points and lines

This is a commentary series for people learning data and code from scratch, the **Graph Theory** lab. The nine topics of the nine-sheet infographic are covered in **9 chapters** (2 stages each, 20–25 minutes) plus **practice halls**, and each chapter first shows where the concept is used through consultation, data visualization team presentations, individual presentations, discussions, and role-play scenes. The main text has no code; if you're curious, open the "See it in Python code" collapsible box.

- Judge: the Doctor · Team 1 "Corner-point team": team leader AbaBot, intern Sia (Intern 1), assistant Haru, secret X1 · Team 2 "Connecting-line team": team leader Fruit Fly Researcher, intern Moa (Intern 2), secret X2, X3
- In each chapter the two team leaders face off in a "Team Leader Showdown," and the Doctor judges only by the results of the calculations.

**View it here:** https://adminmrobo.github.io/graph_theory_lab/index.en.html (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and in 6 translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switching: on your first visit to the Korean page, if your browser language is a supported one, you're moved to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (or similar) to the end of the address to open directly in that language.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Pillar | Chapter |
|---|---|
| 1 · Basics of points and lines | 01 Graph basics (first consultation + degree bar-chart presentation) · 02 Graph representations (adjacency-matrix heatmap vs storage-size visualization showdown) · 03 Paths and connectivity (Sia's individual presentation + consultation) |
| 2 · Routes and trees | 04 Trees (Moa's consultation + X3's individual presentation) · 05 Euler and Hamilton (team discussion) |
| 3 · Dividing and sorting | 06 Planarity and coloring (transit map vs timetable visualization showdown) · 07 Matching and flow (role play + consultation) |
| 4 · The best answer, seen through numbers | 08 Shortest paths (Haru's individual presentation) · 09 Spectral graph theory (consultation + graduation team presentation, advanced) |
| Exercises | Exercises — two calculation problems per chapter (18 total), graded by entering numbers |
| Final chapter | Practice halls — delivery route center · exam timetable office · logistics pipeline expansion HQ |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are loaded externally; no browser storage used)
- `content/` — per-chapter content data; `tools/build.py` — assembly (`python3 tools/build.py`)
- `assets/` — shared styles, characters, quizzes, and showdowns (`lab.css`, `lab.js`, `sprites.js`); 20 picture experiments (`src/g1~g3.js` → `widgets.js`); practice halls (`practice.js`); knowledge index and bundle (`js/kgx.js`)
- `img/source/` — the nine original infographic sheets; `img/cover/` — 11 cover images (16-bit pixel art, 1920×1080); `img/scene/` — 9 scene images (one analogy box per chapter's Stage 1); `img/og/` — share previews (cropped from the covers)
- `docs/IMG_specs.md` — instructions for the 11 cover images (16-bit RPG pixel art, white background)
- `docs/IMG_prompts.md` — English prompts to paste into the generation tool (11 covers + 9 optional scene images), request bundle order, and save names
- `docs/WORK_NOTES.md` — reader diagnosis, corrections to the original, cross-checks, and teaching self-score (21/21)
- `docs/TEACHER_GUIDE.md` — instructor guide (75-minute schedule, team role split, per-chapter notes, grading criteria, pacing suggestions)
- `docs/PERSONA_REVIEW.md` — persona review (centered on students learning data and code for the first time) and changes made
- Check tools: `tools/check.py` (390 and 1280px screens), `tools/test_duels.py` (team leader showdowns), `tools/test_practice.py` (calculation cross-checks + practice hall missions), `tools/test_exercise.py` (exercise grading), `tools/make_og.py`

## Where this differs from the original

The original cover's spectrum {−2, −1, 0, 0, 1, 3} was rewritten as {−2, −1.17, 0, 0.69, 2.48}, and the "flow conservation" equation in Chapter 7 was rewritten as "capacity limit." For details, see the "View the original infographic" box in each stage and `docs/WORK_NOTES.md`.

---

Written by Ahn Sangsun ([about](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Original infographic: @eeanimation (provided by the user). Character art uses the lab's character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# 图论实验室 —— 用点和线看关系的方法

这是为初次学习数据和代码的人准备的**图论**实验室讲解系列。信息图的9张内容分成**9章**（每章2个阶段，20~25分钟）和**实战练习场**来讲解，每章通过咨询 · 数据可视化小组发表 · 个人发表 · 讨论 · 角色扮演场景，先展示概念的用途。正文中没有代码，想看的人展开「用Python代码看」折叠框即可。

- 审判：博士 · 第1组「顶点组」：组长周判官、实习生西娅（实习1）、助手哈鲁、未公开 X1 · 第2组「连线组」：组长果蝇研究员、实习生茉雅（实习2）、未公开 X2、X3
- 每章两位组长通过「组长对决」交锋，审判博士只根据计算结果判定。

**直接查看：** https://adminmrobo.github.io/graph_theory_lab/index.zh.html （开启 GitHub Pages 后可打开）

## 语言

本系列提供韩语原版和6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到对应语言版。通过翻译版网址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 支柱 | 章 |
|---|---|
| 1 · 点与线的基础 | 01 图的基础（首次咨询 + 度数柱状图发表）· 02 图的表示（矩阵热力图 vs 存储空间可视化对决）· 03 路径与连通（西娅个人发表 + 咨询） |
| 2 · 路径与树 | 04 树（茉雅咨询 + X3 个人发表）· 05 欧拉与哈密顿（小组讨论） |
| 3 · 划分与着色 | 06 平面性与着色（路线图 vs 时间表可视化对决）· 07 匹配与流（角色扮演 + 咨询） |
| 4 · 用最优解和数字来看 | 08 最短路径（哈鲁个人发表）· 09 谱图论（咨询 + 毕业小组发表，进阶） |
| 练习 | 练习题 —— 每章2道计算题（共18道），输入数字评分 |
| 最后一章 | 实战练习场 —— 配送路线中心 · 考试时间表办公室 · 物流管扩建总部 |

## 构成

- `index.html`、`NN_*.html`、`practice/index.html` —— 页面（不使用外部库，仅外部请求字体，不使用浏览器存储）
- `content/` —— 各章内容数据，`tools/build.py` —— 组装（`python3 tools/build.py`）
- `assets/` —— 共用样式·角色·测验·对决（`lab.css`、`lab.js`、`sprites.js`），20个图示实验（`src/g1~g3.js` → `widgets.js`），实战练习场（`practice.js`），知识索引·资料包（`js/kgx.js`）
- `img/source/` —— 原始信息图9张，`img/cover/` —— 封面11张（16位像素风，1920×1080），`img/scene/` —— 场景图9张（每章第1阶段的比喻框），`img/og/` —— 分享预览（从封面裁切）
- `docs/IMG_specs.md` —— 封面11张的指示文（16位RPG像素风，白色背景）
- `docs/IMG_prompts.md` —— 粘贴到生成工具中的英文提示词（封面11张 + 可选场景9张）、请求顺序、保存文件名
- `docs/WORK_NOTES.md` —— 读者诊断、原始资料修正、验算、教学法自评（21/21）
- `docs/TEACHER_GUIDE.md` —— 讲师用进行指南（75分钟进度表、小组角色分配、各章备注、评分标准、进度建议）
- `docs/PERSONA_REVIEW.md` —— 角色检验（以初学数据和代码的学生为中心）及修改记录
- 检验工具：`tools/check.py`（390·1280px 屏幕）、`tools/test_duels.py`（组长对决）、`tools/test_practice.py`（计算验算 + 实战练习场任务）、`tools/test_exercise.py`（练习题评分）、`tools/make_og.py`

## 与原始资料不同之处

原始封面的谱 {−2, −1, 0, 0, 1, 3} 改为 {−2, −1.17, 0, 0.69, 2.48}，第7章的「流量守恒」公式改写为「容量限制」。详见各阶段的「查看原始信息图」框及 `docs/WORK_NOTES.md`。

---

撰文 · 安相善（[介绍](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · M-Robo 公司 CEO
原始信息图：@eeanimation（用户提供）。角色图使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# グラフ理論研究室 — 点と線で関係を見る方法

データとコードを初めて学ぶ方のための **グラフ理論** 研究室の解説シリーズです。元の図解9枚にある9つのテーマを **9つの章**（章ごとに2段階、20〜25分）と **実践演習場** で扱いました。章ごとに相談・データ可視化の班発表・個人発表・討論・ロールプレイの場面で、概念がどこで使われるかを先に見せます。本文にはコードはありません。気になる方は「Pythonコードで見る」の折りたたみを開いてください。

- 審判：博士 · 1班「頂点班」：班長 主判（アバボット）、インターンのシア（インターン1）、助手のハル、未公開 X1 · 2班「辺班」：班長 ショウジョウバエ研究員、インターンのモア（インターン2）、未公開 X2、X3
- 章ごとに二人の班長が「班長対決」で競い、審判の博士は計算結果だけで判定します。

**すぐ見る:** https://adminmrobo.github.io/graph_theory_lab/index.ja.html （GitHub Pages を有効にすると開きます）

## 言語

このシリーズは韓国語の原本と、外国語版6種で見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版へ移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 柱 | 章 |
|---|---|
| 1 · 点と線の基礎 | 01 グラフの基礎（初回の相談 + 次数の棒グラフ発表） · 02 グラフの表現（行列のヒートマップ vs 保存容量の可視化対決） · 03 経路と連結（シアの個人発表 + 相談） |
| 2 · 道と木 | 04 木（モアの相談 + X3 の個人発表） · 05 オイラーとハミルトン（班の討論） |
| 3 · そして分ける | 06 平面性と彩色（路線図 vs 時間割の可視化対決） · 07 マッチングとフロー（ロールプレイ + 相談） |
| 4 · 最良の答えと数で見る | 08 最短経路（ハルの個人発表） · 09 スペクトルグラフ理論（相談 + 卒業の班発表、発展） |
| 練習 | 練習問題 — 章ごとに計算問題2問（18問）、数字を入力して採点 |
| 最後の章 | 実践演習場 — 配達ルート案内センター · 試験時間割事務所 · 物流の管増強本部 |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部から取得、ブラウザの保存領域は使わない）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立て（`python3 tools/build.py`）
- `assets/` — 共通のスタイル・キャラクター・クイズ・対決（`lab.css`、`lab.js`、`sprites.js`）、図の実験20種（`src/g1~g3.js` → `widgets.js`）、実践演習場（`practice.js`）、知識索引・パッケージ（`js/kgx.js`）
- `img/source/` — 元の図解9枚、`img/cover/` — 表紙11枚（16ビットのドット絵、1920×1080）、`img/scene/` — 場面の絵9枚（各章の段階1のたとえの枠）、`img/og/` — 共有プレビュー（表紙から切り出し）
- `docs/IMG_specs.md` — 表紙11枚の指示（16ビットRPGのドット絵、白背景）
- `docs/IMG_prompts.md` — 生成ツールに貼る英語のプロンプト（表紙11枚＋選択した場面9枚）、依頼の順番、保存名
- `docs/WORK_NOTES.md` — 読者の分析、元の図解の訂正、検算、教授法の自己採点（21/21）
- `docs/TEACHER_GUIDE.md` — 講師向けの進行ガイド（75分の進行表、班の役割分担、章ごとのメモ、評価基準、進度の提案）
- `docs/PERSONA_REVIEW.md` — ペルソナによる検査（データ・コードを初めて学ぶ学生が中心）と反映の記録
- 検査ツール: `tools/check.py`（390・1280pxの画面）、`tools/test_duels.py`（班長対決）、`tools/test_practice.py`（計算の検算＋実践演習場のミッション）、`tools/test_exercise.py`（練習問題の採点）、`tools/make_og.py`

## 元の図解と異なる点

元の表紙のスペクトル {−2, −1, 0, 0, 1, 3} は {−2, −1.17, 0, 0.69, 2.48} に、7章の「流れの保存」の式は「容量の制限」に書き換えています。詳しくは各段階の「元の図解を見る」の枠と `docs/WORK_NOTES.md` を参照してください。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · (株)M-Robo 代表
元の図解：@eeanimation（ユーザー提供）。キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Grafik nazariyasi laboratoriyasi — nuqta va chiziqlar bilan bogʻlanishni koʻrish

Maʼlumot va kodni endi oʻrganayotganlar uchun **grafik nazariyasi** boʻyicha tushuntirish seriyasi. Infografikadagi 9 varaq 9 ta bobga boʻlingan (har bobda 2 bosqich, 20–25 daqiqa) va amaliy mashq maydoni bilan ochilgan. Har bobda maslahat, maʼlumot vizualizatsiyasi guruh taqdimoti, yakkaqoʻl taqdimot, muhokama, rolli oʻyin sahnalari orqali tushuncha qayerda ishlatilishi avval koʻrsatiladi. Asosiy matnda kod yoʻq; qiziqsangiz «Python kodi bilan koʻring» qutisini oching.

- Hakam: Doktor · 1-guruh «Uchi nuqtalar guruhi»: sardor Juchtakbot, aʼzo Sia (1-stajyor), yordamchi Haru, yashirin X1 · 2-guruh «Chiziqlar guruhi»: sardor Meva pashshasi tadqiqotchisi, aʼzo Moa (2-stajyor), yashirin X2, X3
- Har bobda ikki sardor «Sardorlar duelida» bellashadi; hakam Doktor faqat hisob natijasiga qarab hukm chiqaradi.

**Tez koʻrish:** https://adminmrobo.github.io/graph_theory_lab/index.uz.html (GitHub Pages yoqilgan boʻlsa ochiladi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjima varianti bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxati yoki pastki oʻng burchakdagi 🌐 belgidan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys tilidagi sahifaga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi variantga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayllari `nom.til-kodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Tez koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Ustun | Bob |
|---|---|
| 1 · Nuqta va chiziqlar asoslari | 01 Grafik asoslari (birinchi maslahat + daraja ustunli diagramma taqdimoti) · 02 Grafikni ifodalash (matritsa issiqlik xaritasi va xotira hajmi vizualizatsiya duel) · 03 Yoʻllar va bogʻlanish (Sia yakkaqoʻl taqdimoti + maslahat) |
| 2 · Yoʻllar va daraxtlar | 04 Daraxtlar (Moa maslahati + X3 yakkaqoʻl taqdimoti) · 05 Eyler va Hamilton (guruhiy muhokama) |
| 3 · Boʻlish va ajratish | 06 Tekislik va boʻyash (liniya xaritasi va jadval vizualizatsiyasi duel) · 07 Juftlash va oqim (rolli oʻyin + maslahat) |
| 4 · Eng yaxshi javob va sonlar bilan koʻrish | 08 Eng qisqa yoʻl (Haru yakkaqoʻl taqdimoti) · 09 Spektral grafik nazariyasi (maslahat + yakuniy guruh taqdimoti, ilgʻor) |
| Mashqlar | Mashqlar — har bobda 2 ta hisoblash masalasi (jami 18 ta), javobni kiritib tekshirish |
| Oxirgi bob | Amaliy mashq maydoni — yetkazib berish yoʻl topish markazi · imtihon jadvali ofisi · logistika tarmogʻini kengaytirish shtabi |

## Tuzilishi

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yoʻq, faqat shrift tashqaridan yuklanadi, brauzer xotirasi ishlatilmaydi)
- `content/` — boblar maʼlumoti, `tools/build.py` — yigʻish (`python3 tools/build.py`)
- `assets/` — umumiy uslub, personajlar, test va duel (`lab.css`, `lab.js`, `sprites.js`), 20 ta rasmli tajriba (`src/g1~g3.js` → `widgets.js`), amaliy mashq maydoni (`practice.js`), bilimlar indeksi va toʻplam (`js/kgx.js`)
- `img/source/` — asl infografika 9 varaq, `img/cover/` — 11 muqova (16-bit piksel art, 1920×1080), `img/scene/` — 9 sahna rasmi (har bobning 1-bosqich oʻxshatish qutisi), `img/og/` — ulashish uchun oldindan koʻrinish (muqovadan kesilgan)
- `docs/IMG_specs.md` — 11 muqova uchun koʻrsatma (16-bit RPG piksel art, oq fon)
- `docs/IMG_prompts.md` — yaratish vositasiga qoʻyiladigan ingliz tilidagi soʻrovlar (11 muqova + 9 tanlangan sahna), soʻrov toʻplami tartibi, saqlash nomlari
- `docs/WORK_NOTES.md` — oʻquvchi tashxisi, asl infografikadagi tuzatishlar, tekshiruv va oʻqitish usullari boʻyicha oʻz-oʻzini baholash (21/21)
- `docs/TEACHER_GUIDE.md` — oʻqituvchi uchun yoʻriqnoma (75 daqiqalik reja, guruh rollari, boblar boʻyicha eslatmalar, baholash mezonlari, dars taklifi)
- `docs/PERSONA_REVIEW.md` — persona tekshiruvi (maʼlumot va kodni endi oʻrganayotgan talaba nuqtai nazaridan) va kiritilgan oʻzgarishlar
- Tekshiruv vositalari: `tools/check.py` (390 va 1280px ekran), `tools/test_duels.py` (sardorlar duel), `tools/test_practice.py` (hisob tekshiruvi + amaliy mashq vazifalari), `tools/test_exercise.py` (mashqlarni baholash), `tools/make_og.py`

## Asl manbadan farqlar

Asl muqovadagi spektr {−2, −1, 0, 0, 1, 3} qiymatlari {−2, −1.17, 0, 0.69, 2.48} bilan, 7-bobdagi «oqim saqlanishi» tenglamasi «sigʻim cheklovi» bilan almashtirildi. Batafsil maʼlumot har bosqichdagi «Asl infografikani koʻrish» qutisida va `docs/WORK_NOTES.md` faylida.

---

Muallif · Ahn Sangsun ([tanishtiruv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Asl infografika: @eeanimation (siz taqdim etgan). Personaj rasmlari laboratoriya personaj toʻplamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatilmaydi.

---

<a id="ru"></a>

# Лаборатория теории графов — как видеть связи через точки и линии

Серия пояснений **теории графов** для тех, кто впервые знакомится с данными и кодом. Девять инфографик по теме разбиты на **9 глав** (в каждой два шага, 20–25 минут) и **практический полигон**. В каждой главе сцены консультации, групповой презентации, индивидуального доклада, дискуссии и ролевой игры сначала показывают, где применяется понятие. В основном тексте кода нет — кому интересно, раскройте блок «Смотрим на Python».

- Судья: Доктор · Группа 1 «Вершинная»: капитан Джупан-бот, стажёрка Сия (стажёр 1), помощница Хару, засекреченный X1 · Группа 2 «Рёберная»: капитан Исследователь-дрозофила, стажёрка Моа (стажёр 2), засекреченные X2, X3
- В каждой главе два капитана сражаются в «Дуэли капитанов», а Доктор-судья выносит решение только по результатам вычислений.

**Открыть:** https://adminmrobo.github.io/graph_theory_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Этот цикл доступен на корейском оригинале и на шести иностранных языках.

- Как выбрать: в верхнем меню — список 🌐 Язык или нижний баннер 🌐 в правом углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, вы переходите на соответствующую версию. Если открыт адрес перевода, он открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Оглавление

| Опора | Глава |
|---|---|
| 1 · Основы точек и линий | 01 Основы графов (первая консультация + столбчатая диаграмма степеней) · 02 Способы представления (дуэль: тепловая карта матрицы против визуализации объёма памяти) · 03 Пути и связность (индивидуальный доклад Сии + консультация) |
| 2 · Пути и деревья | 04 Деревья (консультация Моа + индивидуальный доклад X3) · 05 Эйлер и Гамильтон (групповая дискуссия) |
| 3 · Раскрасить и разделить | 06 Планарность и раскраска (дуэль: схема маршрутов против визуализации расписания) · 07 Паросочетание и потоки (ролевая игра + консультация) |
| 4 · Лучший ответ и числа | 08 Кратчайшие пути (индивидуальный доклад Хару) · 09 Спектральная теория графов (консультация + итоговая групповая презентация, углублённая) |
| Упражнения | Упражнения — по 2 вычислительные задачи в каждой главе (18), вводите числа для проверки |
| Финальная глава | Практический полигон — центр доставки · кабинет расписания экзаменов · штаб расширения склада |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешний запрос только для шрифта, хранилище браузера не используется)
- `content/` — данные глав, `tools/build.py` — сборка (`python3 tools/build.py`)
- `assets/` — общие стили, персонажи, квизы и дуэли (`lab.css`, `lab.js`, `sprites.js`), 20 опытов с рисунками (`src/g1~g3.js` → `widgets.js`), практический полигон (`practice.js`), указатель знаний и набор (`js/kgx.js`)
- `img/source/` — 9 исходных инфографик, `img/cover/` — 11 обложек (пиксель-арт 16-бит, 1920×1080), `img/scene/` — 9 сценических иллюстраций (блок аналогии в шаге 1 каждой главы), `img/og/` — превью для шеринга (вырезано из обложек)
- `docs/IMG_specs.md` — описания 11 обложек (16-бит RPG пиксель-арт, белый фон)
- `docs/IMG_prompts.md` — английские промпты для генераторов (11 обложек + выбранные 9 сцен), порядок запросов, имена файлов
- `docs/WORK_NOTES.md` — диагноз читателя, исправления исходных данных, проверки, самооценка педагогики (21/21)
- `docs/TEACHER_GUIDE.md` — руководство для преподавателя (план на 75 минут, роли в группах, заметки по главам, критерии оценки, предложения по темпу)
- `docs/PERSONA_REVIEW.md` — проверка персонажем (ориентация на студента, впервые изучающего данные и код) и внесённые изменения
- Инструменты проверки: `tools/check.py` (экраны 390 и 1280 px), `tools/test_duels.py` (дуэли капитанов), `tools/test_practice.py` (проверка вычислений + миссии полигона), `tools/test_exercise.py` (проверка упражнений), `tools/make_og.py`

## Отличия от исходного материала

Спектр {−2, −1, 0, 0, 1, 3} из исходной обложки заменён на {−2, −1.17, 0, 0.69, 2.48}, а формула «сохранения потока» в главе 7 — на «ограничение пропускной способности». Подробнее — в блоках «Исходная инфографика» каждого шага и в `docs/WORK_NOTES.md`.

---

Автор · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Исходная инфографика: @eeanimation (предоставлена пользователем). Изображения персонажей взяты из набора персонажей лаборатории (adminmrobo/fruitfly-lab-expressions) и без разрешения повторно использоваться не могут.

---

<a id="vi"></a>

# Phòng thí nghiệm lý thuyết đồ thị — Cách nhìn quan hệ bằng điểm và cạnh

Loạt bài giải thích **lý thuyết đồ thị** dành cho người mới học dữ liệu và lập trình. Chín chủ đề trong infographic được trình bày thành **9 chương** (mỗi chương 2 bước, khoảng 20–25 phút) và **sân luyện thực chiến**. Mỗi chương mở đầu bằng tình huống tư vấn, thuyết trình trực quan hóa dữ liệu, thuyết trình cá nhân, tranh luận hay đóng vai để thấy khái niệm dùng ở đâu. Phần chính không có mã nguồn; ai muốn xem thì mở hộp "Xem bằng mã Python".

- Giám khảo: Tiến sĩ · Nhóm 1 "Nhóm đỉnh": đội trưởng Chủ bàn tính, thực tập sinh Sia (thực tập 1), trợ lý Haru, X1 bí mật · Nhóm 2 "Nhóm nối cạnh": đội trưởng Nhà nghiên cứu Ruồi giấm, thực tập sinh Moa (thực tập 2), X2 và X3 bí mật
- Ở mỗi chương, hai đội trưởng đấu với nhau trong "Đối đầu đội trưởng", và Tiến sĩ chỉ chấm điểm dựa trên kết quả tính toán.

**Xem ngay:** https://adminmrobo.github.io/graph_theory_lab/index.vi.html (bật GitHub Pages để mở)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu bạn vào bằng địa chỉ bản dịch thì trang sẽ mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Trụ cột | Chương |
|---|---|
| 1 · Nền tảng điểm và cạnh | 01 Nhập môn đồ thị (tư vấn đầu tiên + thuyết trình biểu đồ bậc) · 02 Cách biểu diễn đồ thị (đấu trực quan hóa bản đồ nhiệt ma trận vs dung lượng lưu trữ) · 03 Đường đi và liên thông (thuyết trình cá nhân của Sia + tư vấn) |
| 2 · Đường đi và cây | 04 Cây (tư vấn của Moa + thuyết trình cá nhân của X3) · 05 Euler và Hamilton (tranh luận theo nhóm) |
| 3 · Vẽ không cắt và chia nhóm | 06 Tính phẳng và tô màu (đấu trực quan hóa sơ đồ tuyến và thời khóa biểu) · 07 Ghép cặp và luồng (đóng vai + tư vấn) |
| 4 · Lời giải tối ưu và nhìn bằng số | 08 Đường đi ngắn nhất (thuyết trình cá nhân của Haru) · 09 Lý thuyết phổ đồ thị (tư vấn + thuyết trình tốt nghiệp theo nhóm, nâng cao) |
| Luyện tập | Bài tập — mỗi chương 2 bài tính (18 bài), nhập số để chấm điểm |
| Chương cuối | Sân luyện thực chiến — Trung tâm tìm đường giao hàng · Văn phòng thời khóa biểu thi · Trụ sở mở rộng logistics |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — lắp ráp (`python3 tools/build.py`)
- `assets/` — kiểu dáng, nhân vật, quiz, đấu dùng chung (`lab.css`, `lab.js`, `sprites.js`), 20 thí nghiệm hình ảnh (`src/g1~g3.js` → `widgets.js`), sân luyện thực chiến (`practice.js`), chỉ mục tri thức và gói dữ liệu (`js/kgx.js`)
- `img/source/` — 9 infographic gốc, `img/cover/` — 11 ảnh bìa (pixel art 16-bit, 1920×1080), `img/scene/` — 9 ảnh tình huống (hộp ví von ở bước 1 mỗi chương), `img/og/` — ảnh xem trước khi chia sẻ (cắt từ ảnh bìa)
- `docs/IMG_specs.md` — mô tả 11 ảnh bìa (pixel art RPG 16-bit, nền trắng)
- `docs/IMG_prompts.md` — prompt tiếng Anh để dán vào công cụ tạo ảnh (11 ảnh bìa + 9 ảnh tình huống tùy chọn), thứ tự yêu cầu, tên tệp lưu
- `docs/WORK_NOTES.md` — chân dung người đọc, chỉnh sửa infographic gốc, kiểm tra lại tính toán, tự chấm phương pháp giảng dạy (21/21)
- `docs/TEACHER_GUIDE.md` — hướng dẫn cho người giảng (lịch 75 phút, phân vai nhóm, ghi chú từng chương, tiêu chí đánh giá, gợi ý tiến độ)
- `docs/PERSONA_REVIEW.md` — rà soát theo chân dung (lấy học sinh mới học dữ liệu và lập trình làm trung tâm) và nội dung đã sửa
- Công cụ kiểm tra: `tools/check.py` (màn hình 390·1280px), `tools/test_duels.py` (đấu đội trưởng), `tools/test_practice.py` (kiểm tra tính toán + nhiệm vụ sân luyện thực chiến), `tools/test_exercise.py` (chấm bài tập), `tools/make_og.py`

## Chỗ khác với bản gốc

Giá trị phổ {−2, −1, 0, 0, 1, 3} trong infographic gốc được đổi thành {−2, −1.17, 0, 0.69, 2.48}, và công thức "bảo toàn luồng" ở chương 7 được viết lại thành "giới hạn sức chứa". Chi tiết xem trong hộp "Xem infographic gốc" của từng bước và `docs/WORK_NOTES.md`.

---

Biên soạn · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Infographic gốc: @eeanimation (do người dùng cung cấp). Hình nhân vật dùng bộ nhân vật của phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions), không được tái sử dụng khi chưa có sự cho phép.

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Grafik nazariyasi laboratoriyasi — nuqta va chiziqlar bilan bogʻlanishni koʻrish

Maʼlumot va kodni endi oʻrganayotganlar uchun **grafik nazariyasi** boʻyicha tushuntirish seriyasi. Infografikadagi 9 varaq 9 ta bobga boʻlingan (har bobda 2 bosqich, 20–25 daqiqa) va amaliy mashq maydoni bilan ochilgan. Har bobda maslahat, maʼlumot vizualizatsiyasi guruh taqdimoti, yakkaqoʻl taqdimot, muhokama, rolli oʻyin sahnalari orqali tushuncha qayerda ishlatilishi avval koʻrsatiladi. Asosiy matnda kod yoʻq; qiziqsangiz «Python kodi bilan koʻring» qutisini oching.

- Hakam: Doktor · 1-guruh «Uchi nuqtalar guruhi»: sardor Juchtakbot, aʼzo Sia (1-stajyor), yordamchi Haru, yashirin X1 · 2-guruh «Chiziqlar guruhi»: sardor Meva pashshasi tadqiqotchisi, aʼzo Moa (2-stajyor), yashirin X2, X3
- Har bobda ikki sardor «Sardorlar duelida» bellashadi; hakam Doktor faqat hisob natijasiga qarab hukm chiqaradi.

**Tez koʻrish:** https://adminmrobo.github.io/graph_theory_lab/index.uz.html (GitHub Pages yoqilgan boʻlsa ochiladi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjima varianti bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxati yoki pastki oʻng burchakdagi 🌐 belgidan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys tilidagi sahifaga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi variantga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayllari `nom.til-kodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Tez koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Ustun | Bob |
|---|---|
| 1 · Nuqta va chiziqlar asoslari | 01 Grafik asoslari (birinchi maslahat + daraja ustunli diagramma taqdimoti) · 02 Grafikni ifodalash (matritsa issiqlik xaritasi va xotira hajmi vizualizatsiya duel) · 03 Yoʻllar va bogʻlanish (Sia yakkaqoʻl taqdimoti + maslahat) |
| 2 · Yoʻllar va daraxtlar | 04 Daraxtlar (Moa maslahati + X3 yakkaqoʻl taqdimoti) · 05 Eyler va Hamilton (guruhiy muhokama) |
| 3 · Boʻlish va ajratish | 06 Tekislik va boʻyash (liniya xaritasi va jadval vizualizatsiyasi duel) · 07 Juftlash va oqim (rolli oʻyin + maslahat) |
| 4 · Eng yaxshi javob va sonlar bilan koʻrish | 08 Eng qisqa yoʻl (Haru yakkaqoʻl taqdimoti) · 09 Spektral grafik nazariyasi (maslahat + yakuniy guruh taqdimoti, ilgʻor) |
| Mashqlar | Mashqlar — har bobda 2 ta hisoblash masalasi (jami 18 ta), javobni kiritib tekshirish |
| Oxirgi bob | Amaliy mashq maydoni — yetkazib berish yoʻl topish markazi · imtihon jadvali ofisi · logistika tarmogʻini kengaytirish shtabi |

## Tuzilishi

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yoʻq, faqat shrift tashqaridan yuklanadi, brauzer xotirasi ishlatilmaydi)
- `content/` — boblar maʼlumoti, `tools/build.py` — yigʻish (`python3 tools/build.py`)
- `assets/` — umumiy uslub, personajlar, test va duel (`lab.css`, `lab.js`, `sprites.js`), 20 ta rasmli tajriba (`src/g1~g3.js` → `widgets.js`), amaliy mashq maydoni (`practice.js`), bilimlar indeksi va toʻplam (`js/kgx.js`)
- `img/source/` — asl infografika 9 varaq, `img/cover/` — 11 muqova (16-bit piksel art, 1920×1080), `img/scene/` — 9 sahna rasmi (har bobning 1-bosqich oʻxshatish qutisi), `img/og/` — ulashish uchun oldindan koʻrinish (muqovadan kesilgan)
- `docs/IMG_specs.md` — 11 muqova uchun koʻrsatma (16-bit RPG piksel art, oq fon)
- `docs/IMG_prompts.md` — yaratish vositasiga qoʻyiladigan ingliz tilidagi soʻrovlar (11 muqova + 9 tanlangan sahna), soʻrov toʻplami tartibi, saqlash nomlari
- `docs/WORK_NOTES.md` — oʻquvchi tashxisi, asl infografikadagi tuzatishlar, tekshiruv va oʻqitish usullari boʻyicha oʻz-oʻzini baholash (21/21)
- `docs/TEACHER_GUIDE.md` — oʻqituvchi uchun yoʻriqnoma (75 daqiqalik reja, guruh rollari, boblar boʻyicha eslatmalar, baholash mezonlari, dars taklifi)
- `docs/PERSONA_REVIEW.md` — persona tekshiruvi (maʼlumot va kodni endi oʻrganayotgan talaba nuqtai nazaridan) va kiritilgan oʻzgarishlar
- Tekshiruv vositalari: `tools/check.py` (390 va 1280px ekran), `tools/test_duels.py` (sardorlar duel), `tools/test_practice.py` (hisob tekshiruvi + amaliy mashq vazifalari), `tools/test_exercise.py` (mashqlarni baholash), `tools/make_og.py`

## Asl manbadan farqlar

Asl muqovadagi spektr {−2, −1, 0, 0, 1, 3} qiymatlari {−2, −1.17, 0, 0.69, 2.48} bilan, 7-bobdagi «oqim saqlanishi» tenglamasi «sigʻim cheklovi» bilan almashtirildi. Batafsil maʼlumot har bosqichdagi «Asl infografikani koʻrish» qutisida va `docs/WORK_NOTES.md` faylida.

---

Muallif · Ahn Sangsun ([tanishtiruv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Asl infografika: @eeanimation (siz taqdim etgan). Personaj rasmlari laboratoriya personaj toʻplamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatilmaydi.

---

<a id="en"></a>

# Graph Theory Lab — Seeing relationships as points and lines

This is a commentary series for people learning data and code from scratch, the **Graph Theory** lab. The nine topics of the nine-sheet infographic are covered in **9 chapters** (2 stages each, 20–25 minutes) plus **practice halls**, and each chapter first shows where the concept is used through consultation, data visualization team presentations, individual presentations, discussions, and role-play scenes. The main text has no code; if you're curious, open the "See it in Python code" collapsible box.

- Judge: the Doctor · Team 1 "Corner-point team": team leader AbaBot, intern Sia (Intern 1), assistant Haru, secret X1 · Team 2 "Connecting-line team": team leader Fruit Fly Researcher, intern Moa (Intern 2), secret X2, X3
- In each chapter the two team leaders face off in a "Team Leader Showdown," and the Doctor judges only by the results of the calculations.

**View it here:** https://adminmrobo.github.io/graph_theory_lab/index.en.html (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and in 6 translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switching: on your first visit to the Korean page, if your browser language is a supported one, you're moved to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (or similar) to the end of the address to open directly in that language.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Pillar | Chapter |
|---|---|
| 1 · Basics of points and lines | 01 Graph basics (first consultation + degree bar-chart presentation) · 02 Graph representations (adjacency-matrix heatmap vs storage-size visualization showdown) · 03 Paths and connectivity (Sia's individual presentation + consultation) |
| 2 · Routes and trees | 04 Trees (Moa's consultation + X3's individual presentation) · 05 Euler and Hamilton (team discussion) |
| 3 · Dividing and sorting | 06 Planarity and coloring (transit map vs timetable visualization showdown) · 07 Matching and flow (role play + consultation) |
| 4 · The best answer, seen through numbers | 08 Shortest paths (Haru's individual presentation) · 09 Spectral graph theory (consultation + graduation team presentation, advanced) |
| Exercises | Exercises — two calculation problems per chapter (18 total), graded by entering numbers |
| Final chapter | Practice halls — delivery route center · exam timetable office · logistics pipeline expansion HQ |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are loaded externally; no browser storage used)
- `content/` — per-chapter content data; `tools/build.py` — assembly (`python3 tools/build.py`)
- `assets/` — shared styles, characters, quizzes, and showdowns (`lab.css`, `lab.js`, `sprites.js`); 20 picture experiments (`src/g1~g3.js` → `widgets.js`); practice halls (`practice.js`); knowledge index and bundle (`js/kgx.js`)
- `img/source/` — the nine original infographic sheets; `img/cover/` — 11 cover images (16-bit pixel art, 1920×1080); `img/scene/` — 9 scene images (one analogy box per chapter's Stage 1); `img/og/` — share previews (cropped from the covers)
- `docs/IMG_specs.md` — instructions for the 11 cover images (16-bit RPG pixel art, white background)
- `docs/IMG_prompts.md` — English prompts to paste into the generation tool (11 covers + 9 optional scene images), request bundle order, and save names
- `docs/WORK_NOTES.md` — reader diagnosis, corrections to the original, cross-checks, and teaching self-score (21/21)
- `docs/TEACHER_GUIDE.md` — instructor guide (75-minute schedule, team role split, per-chapter notes, grading criteria, pacing suggestions)
- `docs/PERSONA_REVIEW.md` — persona review (centered on students learning data and code for the first time) and changes made
- Check tools: `tools/check.py` (390 and 1280px screens), `tools/test_duels.py` (team leader showdowns), `tools/test_practice.py` (calculation cross-checks + practice hall missions), `tools/test_exercise.py` (exercise grading), `tools/make_og.py`

## Where this differs from the original

The original cover's spectrum {−2, −1, 0, 0, 1, 3} was rewritten as {−2, −1.17, 0, 0.69, 2.48}, and the "flow conservation" equation in Chapter 7 was rewritten as "capacity limit." For details, see the "View the original infographic" box in each stage and `docs/WORK_NOTES.md`.

---

Written by Ahn Sangsun ([about](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Original infographic: @eeanimation (provided by the user). Character art uses the lab's character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# 图论实验室 —— 用点和线看关系的方法

这是为初次学习数据和代码的人准备的**图论**实验室讲解系列。信息图的9张内容分成**9章**（每章2个阶段，20~25分钟）和**实战练习场**来讲解，每章通过咨询 · 数据可视化小组发表 · 个人发表 · 讨论 · 角色扮演场景，先展示概念的用途。正文中没有代码，想看的人展开「用Python代码看」折叠框即可。

- 审判：博士 · 第1组「顶点组」：组长周判官、实习生西娅（实习1）、助手哈鲁、未公开 X1 · 第2组「连线组」：组长果蝇研究员、实习生茉雅（实习2）、未公开 X2、X3
- 每章两位组长通过「组长对决」交锋，审判博士只根据计算结果判定。

**直接查看：** https://adminmrobo.github.io/graph_theory_lab/index.zh.html （开启 GitHub Pages 后可打开）

## 语言

本系列提供韩语原版和6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到对应语言版。通过翻译版网址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 支柱 | 章 |
|---|---|
| 1 · 点与线的基础 | 01 图的基础（首次咨询 + 度数柱状图发表）· 02 图的表示（矩阵热力图 vs 存储空间可视化对决）· 03 路径与连通（西娅个人发表 + 咨询） |
| 2 · 路径与树 | 04 树（茉雅咨询 + X3 个人发表）· 05 欧拉与哈密顿（小组讨论） |
| 3 · 划分与着色 | 06 平面性与着色（路线图 vs 时间表可视化对决）· 07 匹配与流（角色扮演 + 咨询） |
| 4 · 用最优解和数字来看 | 08 最短路径（哈鲁个人发表）· 09 谱图论（咨询 + 毕业小组发表，进阶） |
| 练习 | 练习题 —— 每章2道计算题（共18道），输入数字评分 |
| 最后一章 | 实战练习场 —— 配送路线中心 · 考试时间表办公室 · 物流管扩建总部 |

## 构成

- `index.html`、`NN_*.html`、`practice/index.html` —— 页面（不使用外部库，仅外部请求字体，不使用浏览器存储）
- `content/` —— 各章内容数据，`tools/build.py` —— 组装（`python3 tools/build.py`）
- `assets/` —— 共用样式·角色·测验·对决（`lab.css`、`lab.js`、`sprites.js`），20个图示实验（`src/g1~g3.js` → `widgets.js`），实战练习场（`practice.js`），知识索引·资料包（`js/kgx.js`）
- `img/source/` —— 原始信息图9张，`img/cover/` —— 封面11张（16位像素风，1920×1080），`img/scene/` —— 场景图9张（每章第1阶段的比喻框），`img/og/` —— 分享预览（从封面裁切）
- `docs/IMG_specs.md` —— 封面11张的指示文（16位RPG像素风，白色背景）
- `docs/IMG_prompts.md` —— 粘贴到生成工具中的英文提示词（封面11张 + 可选场景9张）、请求顺序、保存文件名
- `docs/WORK_NOTES.md` —— 读者诊断、原始资料修正、验算、教学法自评（21/21）
- `docs/TEACHER_GUIDE.md` —— 讲师用进行指南（75分钟进度表、小组角色分配、各章备注、评分标准、进度建议）
- `docs/PERSONA_REVIEW.md` —— 角色检验（以初学数据和代码的学生为中心）及修改记录
- 检验工具：`tools/check.py`（390·1280px 屏幕）、`tools/test_duels.py`（组长对决）、`tools/test_practice.py`（计算验算 + 实战练习场任务）、`tools/test_exercise.py`（练习题评分）、`tools/make_og.py`

## 与原始资料不同之处

原始封面的谱 {−2, −1, 0, 0, 1, 3} 改为 {−2, −1.17, 0, 0.69, 2.48}，第7章的「流量守恒」公式改写为「容量限制」。详见各阶段的「查看原始信息图」框及 `docs/WORK_NOTES.md`。

---

撰文 · 安相善（[介绍](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · M-Robo 公司 CEO
原始信息图：@eeanimation（用户提供）。角色图使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# グラフ理論研究室 — 点と線で関係を見る方法

データとコードを初めて学ぶ方のための **グラフ理論** 研究室の解説シリーズです。元の図解9枚にある9つのテーマを **9つの章**（章ごとに2段階、20〜25分）と **実践演習場** で扱いました。章ごとに相談・データ可視化の班発表・個人発表・討論・ロールプレイの場面で、概念がどこで使われるかを先に見せます。本文にはコードはありません。気になる方は「Pythonコードで見る」の折りたたみを開いてください。

- 審判：博士 · 1班「頂点班」：班長 主判（アバボット）、インターンのシア（インターン1）、助手のハル、未公開 X1 · 2班「辺班」：班長 ショウジョウバエ研究員、インターンのモア（インターン2）、未公開 X2、X3
- 章ごとに二人の班長が「班長対決」で競い、審判の博士は計算結果だけで判定します。

**すぐ見る:** https://adminmrobo.github.io/graph_theory_lab/index.ja.html （GitHub Pages を有効にすると開きます）

## 言語

このシリーズは韓国語の原本と、外国語版6種で見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版へ移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 柱 | 章 |
|---|---|
| 1 · 点と線の基礎 | 01 グラフの基礎（初回の相談 + 次数の棒グラフ発表） · 02 グラフの表現（行列のヒートマップ vs 保存容量の可視化対決） · 03 経路と連結（シアの個人発表 + 相談） |
| 2 · 道と木 | 04 木（モアの相談 + X3 の個人発表） · 05 オイラーとハミルトン（班の討論） |
| 3 · そして分ける | 06 平面性と彩色（路線図 vs 時間割の可視化対決） · 07 マッチングとフロー（ロールプレイ + 相談） |
| 4 · 最良の答えと数で見る | 08 最短経路（ハルの個人発表） · 09 スペクトルグラフ理論（相談 + 卒業の班発表、発展） |
| 練習 | 練習問題 — 章ごとに計算問題2問（18問）、数字を入力して採点 |
| 最後の章 | 実践演習場 — 配達ルート案内センター · 試験時間割事務所 · 物流の管増強本部 |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部から取得、ブラウザの保存領域は使わない）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立て（`python3 tools/build.py`）
- `assets/` — 共通のスタイル・キャラクター・クイズ・対決（`lab.css`、`lab.js`、`sprites.js`）、図の実験20種（`src/g1~g3.js` → `widgets.js`）、実践演習場（`practice.js`）、知識索引・パッケージ（`js/kgx.js`）
- `img/source/` — 元の図解9枚、`img/cover/` — 表紙11枚（16ビットのドット絵、1920×1080）、`img/scene/` — 場面の絵9枚（各章の段階1のたとえの枠）、`img/og/` — 共有プレビュー（表紙から切り出し）
- `docs/IMG_specs.md` — 表紙11枚の指示（16ビットRPGのドット絵、白背景）
- `docs/IMG_prompts.md` — 生成ツールに貼る英語のプロンプト（表紙11枚＋選択した場面9枚）、依頼の順番、保存名
- `docs/WORK_NOTES.md` — 読者の分析、元の図解の訂正、検算、教授法の自己採点（21/21）
- `docs/TEACHER_GUIDE.md` — 講師向けの進行ガイド（75分の進行表、班の役割分担、章ごとのメモ、評価基準、進度の提案）
- `docs/PERSONA_REVIEW.md` — ペルソナによる検査（データ・コードを初めて学ぶ学生が中心）と反映の記録
- 検査ツール: `tools/check.py`（390・1280pxの画面）、`tools/test_duels.py`（班長対決）、`tools/test_practice.py`（計算の検算＋実践演習場のミッション）、`tools/test_exercise.py`（練習問題の採点）、`tools/make_og.py`

## 元の図解と異なる点

元の表紙のスペクトル {−2, −1, 0, 0, 1, 3} は {−2, −1.17, 0, 0.69, 2.48} に、7章の「流れの保存」の式は「容量の制限」に書き換えています。詳しくは各段階の「元の図解を見る」の枠と `docs/WORK_NOTES.md` を参照してください。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · (株)M-Robo 代表
元の図解：@eeanimation（ユーザー提供）。キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Grafik nazariyasi laboratoriyasi — nuqta va chiziqlar bilan bogʻlanishni koʻrish

Maʼlumot va kodni endi oʻrganayotganlar uchun **grafik nazariyasi** boʻyicha tushuntirish seriyasi. Infografikadagi 9 varaq 9 ta bobga boʻlingan (har bobda 2 bosqich, 20–25 daqiqa) va amaliy mashq maydoni bilan ochilgan. Har bobda maslahat, maʼlumot vizualizatsiyasi guruh taqdimoti, yakkaqoʻl taqdimot, muhokama, rolli oʻyin sahnalari orqali tushuncha qayerda ishlatilishi avval koʻrsatiladi. Asosiy matnda kod yoʻq; qiziqsangiz «Python kodi bilan koʻring» qutisini oching.

- Hakam: Doktor · 1-guruh «Uchi nuqtalar guruhi»: sardor Juchtakbot, aʼzo Sia (1-stajyor), yordamchi Haru, yashirin X1 · 2-guruh «Chiziqlar guruhi»: sardor Meva pashshasi tadqiqotchisi, aʼzo Moa (2-stajyor), yashirin X2, X3
- Har bobda ikki sardor «Sardorlar duelida» bellashadi; hakam Doktor faqat hisob natijasiga qarab hukm chiqaradi.

**Tez koʻrish:** https://adminmrobo.github.io/graph_theory_lab/index.uz.html (GitHub Pages yoqilgan boʻlsa ochiladi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjima varianti bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxati yoki pastki oʻng burchakdagi 🌐 belgidan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys tilidagi sahifaga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi variantga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayllari `nom.til-kodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Tez koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Ustun | Bob |
|---|---|
| 1 · Nuqta va chiziqlar asoslari | 01 Grafik asoslari (birinchi maslahat + daraja ustunli diagramma taqdimoti) · 02 Grafikni ifodalash (matritsa issiqlik xaritasi va xotira hajmi vizualizatsiya duel) · 03 Yoʻllar va bogʻlanish (Sia yakkaqoʻl taqdimoti + maslahat) |
| 2 · Yoʻllar va daraxtlar | 04 Daraxtlar (Moa maslahati + X3 yakkaqoʻl taqdimoti) · 05 Eyler va Hamilton (guruhiy muhokama) |
| 3 · Boʻlish va ajratish | 06 Tekislik va boʻyash (liniya xaritasi va jadval vizualizatsiyasi duel) · 07 Juftlash va oqim (rolli oʻyin + maslahat) |
| 4 · Eng yaxshi javob va sonlar bilan koʻrish | 08 Eng qisqa yoʻl (Haru yakkaqoʻl taqdimoti) · 09 Spektral grafik nazariyasi (maslahat + yakuniy guruh taqdimoti, ilgʻor) |
| Mashqlar | Mashqlar — har bobda 2 ta hisoblash masalasi (jami 18 ta), javobni kiritib tekshirish |
| Oxirgi bob | Amaliy mashq maydoni — yetkazib berish yoʻl topish markazi · imtihon jadvali ofisi · logistika tarmogʻini kengaytirish shtabi |

## Tuzilishi

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yoʻq, faqat shrift tashqaridan yuklanadi, brauzer xotirasi ishlatilmaydi)
- `content/` — boblar maʼlumoti, `tools/build.py` — yigʻish (`python3 tools/build.py`)
- `assets/` — umumiy uslub, personajlar, test va duel (`lab.css`, `lab.js`, `sprites.js`), 20 ta rasmli tajriba (`src/g1~g3.js` → `widgets.js`), amaliy mashq maydoni (`practice.js`), bilimlar indeksi va toʻplam (`js/kgx.js`)
- `img/source/` — asl infografika 9 varaq, `img/cover/` — 11 muqova (16-bit piksel art, 1920×1080), `img/scene/` — 9 sahna rasmi (har bobning 1-bosqich oʻxshatish qutisi), `img/og/` — ulashish uchun oldindan koʻrinish (muqovadan kesilgan)
- `docs/IMG_specs.md` — 11 muqova uchun koʻrsatma (16-bit RPG piksel art, oq fon)
- `docs/IMG_prompts.md` — yaratish vositasiga qoʻyiladigan ingliz tilidagi soʻrovlar (11 muqova + 9 tanlangan sahna), soʻrov toʻplami tartibi, saqlash nomlari
- `docs/WORK_NOTES.md` — oʻquvchi tashxisi, asl infografikadagi tuzatishlar, tekshiruv va oʻqitish usullari boʻyicha oʻz-oʻzini baholash (21/21)
- `docs/TEACHER_GUIDE.md` — oʻqituvchi uchun yoʻriqnoma (75 daqiqalik reja, guruh rollari, boblar boʻyicha eslatmalar, baholash mezonlari, dars taklifi)
- `docs/PERSONA_REVIEW.md` — persona tekshiruvi (maʼlumot va kodni endi oʻrganayotgan talaba nuqtai nazaridan) va kiritilgan oʻzgarishlar
- Tekshiruv vositalari: `tools/check.py` (390 va 1280px ekran), `tools/test_duels.py` (sardorlar duel), `tools/test_practice.py` (hisob tekshiruvi + amaliy mashq vazifalari), `tools/test_exercise.py` (mashqlarni baholash), `tools/make_og.py`

## Asl manbadan farqlar

Asl muqovadagi spektr {−2, −1, 0, 0, 1, 3} qiymatlari {−2, −1.17, 0, 0.69, 2.48} bilan, 7-bobdagi «oqim saqlanishi» tenglamasi «sigʻim cheklovi» bilan almashtirildi. Batafsil maʼlumot har bosqichdagi «Asl infografikani koʻrish» qutisida va `docs/WORK_NOTES.md` faylida.

---

Muallif · Ahn Sangsun ([tanishtiruv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Asl infografika: @eeanimation (siz taqdim etgan). Personaj rasmlari laboratoriya personaj toʻplamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatilmaydi.

---

<a id="ru"></a>

# Лаборатория теории графов — как видеть связи через точки и линии

Серия пояснений **теории графов** для тех, кто впервые знакомится с данными и кодом. Девять инфографик по теме разбиты на **9 глав** (в каждой два шага, 20–25 минут) и **практический полигон**. В каждой главе сцены консультации, групповой презентации, индивидуального доклада, дискуссии и ролевой игры сначала показывают, где применяется понятие. В основном тексте кода нет — кому интересно, раскройте блок «Смотрим на Python».

- Судья: Доктор · Группа 1 «Вершинная»: капитан Джупан-бот, стажёрка Сия (стажёр 1), помощница Хару, засекреченный X1 · Группа 2 «Рёберная»: капитан Исследователь-дрозофила, стажёрка Моа (стажёр 2), засекреченные X2, X3
- В каждой главе два капитана сражаются в «Дуэли капитанов», а Доктор-судья выносит решение только по результатам вычислений.

**Открыть:** https://adminmrobo.github.io/graph_theory_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Этот цикл доступен на корейском оригинале и на шести иностранных языках.

- Как выбрать: в верхнем меню — список 🌐 Язык или нижний баннер 🌐 в правом углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, вы переходите на соответствующую версию. Если открыт адрес перевода, он открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Оглавление

| Опора | Глава |
|---|---|
| 1 · Основы точек и линий | 01 Основы графов (первая консультация + столбчатая диаграмма степеней) · 02 Способы представления (дуэль: тепловая карта матрицы против визуализации объёма памяти) · 03 Пути и связность (индивидуальный доклад Сии + консультация) |
| 2 · Пути и деревья | 04 Деревья (консультация Моа + индивидуальный доклад X3) · 05 Эйлер и Гамильтон (групповая дискуссия) |
| 3 · Раскрасить и разделить | 06 Планарность и раскраска (дуэль: схема маршрутов против визуализации расписания) · 07 Паросочетание и потоки (ролевая игра + консультация) |
| 4 · Лучший ответ и числа | 08 Кратчайшие пути (индивидуальный доклад Хару) · 09 Спектральная теория графов (консультация + итоговая групповая презентация, углублённая) |
| Упражнения | Упражнения — по 2 вычислительные задачи в каждой главе (18), вводите числа для проверки |
| Финальная глава | Практический полигон — центр доставки · кабинет расписания экзаменов · штаб расширения склада |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешний запрос только для шрифта, хранилище браузера не используется)
- `content/` — данные глав, `tools/build.py` — сборка (`python3 tools/build.py`)
- `assets/` — общие стили, персонажи, квизы и дуэли (`lab.css`, `lab.js`, `sprites.js`), 20 опытов с рисунками (`src/g1~g3.js` → `widgets.js`), практический полигон (`practice.js`), указатель знаний и набор (`js/kgx.js`)
- `img/source/` — 9 исходных инфографик, `img/cover/` — 11 обложек (пиксель-арт 16-бит, 1920×1080), `img/scene/` — 9 сценических иллюстраций (блок аналогии в шаге 1 каждой главы), `img/og/` — превью для шеринга (вырезано из обложек)
- `docs/IMG_specs.md` — описания 11 обложек (16-бит RPG пиксель-арт, белый фон)
- `docs/IMG_prompts.md` — английские промпты для генераторов (11 обложек + выбранные 9 сцен), порядок запросов, имена файлов
- `docs/WORK_NOTES.md` — диагноз читателя, исправления исходных данных, проверки, самооценка педагогики (21/21)
- `docs/TEACHER_GUIDE.md` — руководство для преподавателя (план на 75 минут, роли в группах, заметки по главам, критерии оценки, предложения по темпу)
- `docs/PERSONA_REVIEW.md` — проверка персонажем (ориентация на студента, впервые изучающего данные и код) и внесённые изменения
- Инструменты проверки: `tools/check.py` (экраны 390 и 1280 px), `tools/test_duels.py` (дуэли капитанов), `tools/test_practice.py` (проверка вычислений + миссии полигона), `tools/test_exercise.py` (проверка упражнений), `tools/make_og.py`

## Отличия от исходного материала

Спектр {−2, −1, 0, 0, 1, 3} из исходной обложки заменён на {−2, −1.17, 0, 0.69, 2.48}, а формула «сохранения потока» в главе 7 — на «ограничение пропускной способности». Подробнее — в блоках «Исходная инфографика» каждого шага и в `docs/WORK_NOTES.md`.

---

Автор · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Исходная инфографика: @eeanimation (предоставлена пользователем). Изображения персонажей взяты из набора персонажей лаборатории (adminmrobo/fruitfly-lab-expressions) и без разрешения повторно использоваться не могут.

---

<a id="vi"></a>

# Phòng thí nghiệm lý thuyết đồ thị — Cách nhìn quan hệ bằng điểm và cạnh

Loạt bài giải thích **lý thuyết đồ thị** dành cho người mới học dữ liệu và lập trình. Chín chủ đề trong infographic được trình bày thành **9 chương** (mỗi chương 2 bước, khoảng 20–25 phút) và **sân luyện thực chiến**. Mỗi chương mở đầu bằng tình huống tư vấn, thuyết trình trực quan hóa dữ liệu, thuyết trình cá nhân, tranh luận hay đóng vai để thấy khái niệm dùng ở đâu. Phần chính không có mã nguồn; ai muốn xem thì mở hộp "Xem bằng mã Python".

- Giám khảo: Tiến sĩ · Nhóm 1 "Nhóm đỉnh": đội trưởng Chủ bàn tính, thực tập sinh Sia (thực tập 1), trợ lý Haru, X1 bí mật · Nhóm 2 "Nhóm nối cạnh": đội trưởng Nhà nghiên cứu Ruồi giấm, thực tập sinh Moa (thực tập 2), X2 và X3 bí mật
- Ở mỗi chương, hai đội trưởng đấu với nhau trong "Đối đầu đội trưởng", và Tiến sĩ chỉ chấm điểm dựa trên kết quả tính toán.

**Xem ngay:** https://adminmrobo.github.io/graph_theory_lab/index.vi.html (bật GitHub Pages để mở)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu bạn vào bằng địa chỉ bản dịch thì trang sẽ mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Trụ cột | Chương |
|---|---|
| 1 · Nền tảng điểm và cạnh | 01 Nhập môn đồ thị (tư vấn đầu tiên + thuyết trình biểu đồ bậc) · 02 Cách biểu diễn đồ thị (đấu trực quan hóa bản đồ nhiệt ma trận vs dung lượng lưu trữ) · 03 Đường đi và liên thông (thuyết trình cá nhân của Sia + tư vấn) |
| 2 · Đường đi và cây | 04 Cây (tư vấn của Moa + thuyết trình cá nhân của X3) · 05 Euler và Hamilton (tranh luận theo nhóm) |
| 3 · Vẽ không cắt và chia nhóm | 06 Tính phẳng và tô màu (đấu trực quan hóa sơ đồ tuyến và thời khóa biểu) · 07 Ghép cặp và luồng (đóng vai + tư vấn) |
| 4 · Lời giải tối ưu và nhìn bằng số | 08 Đường đi ngắn nhất (thuyết trình cá nhân của Haru) · 09 Lý thuyết phổ đồ thị (tư vấn + thuyết trình tốt nghiệp theo nhóm, nâng cao) |
| Luyện tập | Bài tập — mỗi chương 2 bài tính (18 bài), nhập số để chấm điểm |
| Chương cuối | Sân luyện thực chiến — Trung tâm tìm đường giao hàng · Văn phòng thời khóa biểu thi · Trụ sở mở rộng logistics |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — lắp ráp (`python3 tools/build.py`)
- `assets/` — kiểu dáng, nhân vật, quiz, đấu dùng chung (`lab.css`, `lab.js`, `sprites.js`), 20 thí nghiệm hình ảnh (`src/g1~g3.js` → `widgets.js`), sân luyện thực chiến (`practice.js`), chỉ mục tri thức và gói dữ liệu (`js/kgx.js`)
- `img/source/` — 9 infographic gốc, `img/cover/` — 11 ảnh bìa (pixel art 16-bit, 1920×1080), `img/scene/` — 9 ảnh tình huống (hộp ví von ở bước 1 mỗi chương), `img/og/` — ảnh xem trước khi chia sẻ (cắt từ ảnh bìa)
- `docs/IMG_specs.md` — mô tả 11 ảnh bìa (pixel art RPG 16-bit, nền trắng)
- `docs/IMG_prompts.md` — prompt tiếng Anh để dán vào công cụ tạo ảnh (11 ảnh bìa + 9 ảnh tình huống tùy chọn), thứ tự yêu cầu, tên tệp lưu
- `docs/WORK_NOTES.md` — chân dung người đọc, chỉnh sửa infographic gốc, kiểm tra lại tính toán, tự chấm phương pháp giảng dạy (21/21)
- `docs/TEACHER_GUIDE.md` — hướng dẫn cho người giảng (lịch 75 phút, phân vai nhóm, ghi chú từng chương, tiêu chí đánh giá, gợi ý tiến độ)
- `docs/PERSONA_REVIEW.md` — rà soát theo chân dung (lấy học sinh mới học dữ liệu và lập trình làm trung tâm) và nội dung đã sửa
- Công cụ kiểm tra: `tools/check.py` (màn hình 390·1280px), `tools/test_duels.py` (đấu đội trưởng), `tools/test_practice.py` (kiểm tra tính toán + nhiệm vụ sân luyện thực chiến), `tools/test_exercise.py` (chấm bài tập), `tools/make_og.py`

## Chỗ khác với bản gốc

Giá trị phổ {−2, −1, 0, 0, 1, 3} trong infographic gốc được đổi thành {−2, −1.17, 0, 0.69, 2.48}, và công thức "bảo toàn luồng" ở chương 7 được viết lại thành "giới hạn sức chứa". Chi tiết xem trong hộp "Xem infographic gốc" của từng bước và `docs/WORK_NOTES.md`.

---

Biên soạn · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Infographic gốc: @eeanimation (do người dùng cung cấp). Hình nhân vật dùng bộ nhân vật của phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions), không được tái sử dụng khi chưa có sự cho phép.

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Лаборатория теории графов — как видеть связи через точки и линии

Серия пояснений **теории графов** для тех, кто впервые знакомится с данными и кодом. Девять инфографик по теме разбиты на **9 глав** (в каждой два шага, 20–25 минут) и **практический полигон**. В каждой главе сцены консультации, групповой презентации, индивидуального доклада, дискуссии и ролевой игры сначала показывают, где применяется понятие. В основном тексте кода нет — кому интересно, раскройте блок «Смотрим на Python».

- Судья: Доктор · Группа 1 «Вершинная»: капитан Джупан-бот, стажёрка Сия (стажёр 1), помощница Хару, засекреченный X1 · Группа 2 «Рёберная»: капитан Исследователь-дрозофила, стажёрка Моа (стажёр 2), засекреченные X2, X3
- В каждой главе два капитана сражаются в «Дуэли капитанов», а Доктор-судья выносит решение только по результатам вычислений.

**Открыть:** https://adminmrobo.github.io/graph_theory_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Этот цикл доступен на корейском оригинале и на шести иностранных языках.

- Как выбрать: в верхнем меню — список 🌐 Язык или нижний баннер 🌐 в правом углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, вы переходите на соответствующую версию. Если открыт адрес перевода, он открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Оглавление

| Опора | Глава |
|---|---|
| 1 · Основы точек и линий | 01 Основы графов (первая консультация + столбчатая диаграмма степеней) · 02 Способы представления (дуэль: тепловая карта матрицы против визуализации объёма памяти) · 03 Пути и связность (индивидуальный доклад Сии + консультация) |
| 2 · Пути и деревья | 04 Деревья (консультация Моа + индивидуальный доклад X3) · 05 Эйлер и Гамильтон (групповая дискуссия) |
| 3 · Раскрасить и разделить | 06 Планарность и раскраска (дуэль: схема маршрутов против визуализации расписания) · 07 Паросочетание и потоки (ролевая игра + консультация) |
| 4 · Лучший ответ и числа | 08 Кратчайшие пути (индивидуальный доклад Хару) · 09 Спектральная теория графов (консультация + итоговая групповая презентация, углублённая) |
| Упражнения | Упражнения — по 2 вычислительные задачи в каждой главе (18), вводите числа для проверки |
| Финальная глава | Практический полигон — центр доставки · кабинет расписания экзаменов · штаб расширения склада |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешний запрос только для шрифта, хранилище браузера не используется)
- `content/` — данные глав, `tools/build.py` — сборка (`python3 tools/build.py`)
- `assets/` — общие стили, персонажи, квизы и дуэли (`lab.css`, `lab.js`, `sprites.js`), 20 опытов с рисунками (`src/g1~g3.js` → `widgets.js`), практический полигон (`practice.js`), указатель знаний и набор (`js/kgx.js`)
- `img/source/` — 9 исходных инфографик, `img/cover/` — 11 обложек (пиксель-арт 16-бит, 1920×1080), `img/scene/` — 9 сценических иллюстраций (блок аналогии в шаге 1 каждой главы), `img/og/` — превью для шеринга (вырезано из обложек)
- `docs/IMG_specs.md` — описания 11 обложек (16-бит RPG пиксель-арт, белый фон)
- `docs/IMG_prompts.md` — английские промпты для генераторов (11 обложек + выбранные 9 сцен), порядок запросов, имена файлов
- `docs/WORK_NOTES.md` — диагноз читателя, исправления исходных данных, проверки, самооценка педагогики (21/21)
- `docs/TEACHER_GUIDE.md` — руководство для преподавателя (план на 75 минут, роли в группах, заметки по главам, критерии оценки, предложения по темпу)
- `docs/PERSONA_REVIEW.md` — проверка персонажем (ориентация на студента, впервые изучающего данные и код) и внесённые изменения
- Инструменты проверки: `tools/check.py` (экраны 390 и 1280 px), `tools/test_duels.py` (дуэли капитанов), `tools/test_practice.py` (проверка вычислений + миссии полигона), `tools/test_exercise.py` (проверка упражнений), `tools/make_og.py`

## Отличия от исходного материала

Спектр {−2, −1, 0, 0, 1, 3} из исходной обложки заменён на {−2, −1.17, 0, 0.69, 2.48}, а формула «сохранения потока» в главе 7 — на «ограничение пропускной способности». Подробнее — в блоках «Исходная инфографика» каждого шага и в `docs/WORK_NOTES.md`.

---

Автор · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Исходная инфографика: @eeanimation (предоставлена пользователем). Изображения персонажей взяты из набора персонажей лаборатории (adminmrobo/fruitfly-lab-expressions) и без разрешения повторно использоваться не могут.

---

<a id="en"></a>

# Graph Theory Lab — Seeing relationships as points and lines

This is a commentary series for people learning data and code from scratch, the **Graph Theory** lab. The nine topics of the nine-sheet infographic are covered in **9 chapters** (2 stages each, 20–25 minutes) plus **practice halls**, and each chapter first shows where the concept is used through consultation, data visualization team presentations, individual presentations, discussions, and role-play scenes. The main text has no code; if you're curious, open the "See it in Python code" collapsible box.

- Judge: the Doctor · Team 1 "Corner-point team": team leader AbaBot, intern Sia (Intern 1), assistant Haru, secret X1 · Team 2 "Connecting-line team": team leader Fruit Fly Researcher, intern Moa (Intern 2), secret X2, X3
- In each chapter the two team leaders face off in a "Team Leader Showdown," and the Doctor judges only by the results of the calculations.

**View it here:** https://adminmrobo.github.io/graph_theory_lab/index.en.html (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and in 6 translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switching: on your first visit to the Korean page, if your browser language is a supported one, you're moved to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (or similar) to the end of the address to open directly in that language.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Pillar | Chapter |
|---|---|
| 1 · Basics of points and lines | 01 Graph basics (first consultation + degree bar-chart presentation) · 02 Graph representations (adjacency-matrix heatmap vs storage-size visualization showdown) · 03 Paths and connectivity (Sia's individual presentation + consultation) |
| 2 · Routes and trees | 04 Trees (Moa's consultation + X3's individual presentation) · 05 Euler and Hamilton (team discussion) |
| 3 · Dividing and sorting | 06 Planarity and coloring (transit map vs timetable visualization showdown) · 07 Matching and flow (role play + consultation) |
| 4 · The best answer, seen through numbers | 08 Shortest paths (Haru's individual presentation) · 09 Spectral graph theory (consultation + graduation team presentation, advanced) |
| Exercises | Exercises — two calculation problems per chapter (18 total), graded by entering numbers |
| Final chapter | Practice halls — delivery route center · exam timetable office · logistics pipeline expansion HQ |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are loaded externally; no browser storage used)
- `content/` — per-chapter content data; `tools/build.py` — assembly (`python3 tools/build.py`)
- `assets/` — shared styles, characters, quizzes, and showdowns (`lab.css`, `lab.js`, `sprites.js`); 20 picture experiments (`src/g1~g3.js` → `widgets.js`); practice halls (`practice.js`); knowledge index and bundle (`js/kgx.js`)
- `img/source/` — the nine original infographic sheets; `img/cover/` — 11 cover images (16-bit pixel art, 1920×1080); `img/scene/` — 9 scene images (one analogy box per chapter's Stage 1); `img/og/` — share previews (cropped from the covers)
- `docs/IMG_specs.md` — instructions for the 11 cover images (16-bit RPG pixel art, white background)
- `docs/IMG_prompts.md` — English prompts to paste into the generation tool (11 covers + 9 optional scene images), request bundle order, and save names
- `docs/WORK_NOTES.md` — reader diagnosis, corrections to the original, cross-checks, and teaching self-score (21/21)
- `docs/TEACHER_GUIDE.md` — instructor guide (75-minute schedule, team role split, per-chapter notes, grading criteria, pacing suggestions)
- `docs/PERSONA_REVIEW.md` — persona review (centered on students learning data and code for the first time) and changes made
- Check tools: `tools/check.py` (390 and 1280px screens), `tools/test_duels.py` (team leader showdowns), `tools/test_practice.py` (calculation cross-checks + practice hall missions), `tools/test_exercise.py` (exercise grading), `tools/make_og.py`

## Where this differs from the original

The original cover's spectrum {−2, −1, 0, 0, 1, 3} was rewritten as {−2, −1.17, 0, 0.69, 2.48}, and the "flow conservation" equation in Chapter 7 was rewritten as "capacity limit." For details, see the "View the original infographic" box in each stage and `docs/WORK_NOTES.md`.

---

Written by Ahn Sangsun ([about](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Original infographic: @eeanimation (provided by the user). Character art uses the lab's character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# 图论实验室 —— 用点和线看关系的方法

这是为初次学习数据和代码的人准备的**图论**实验室讲解系列。信息图的9张内容分成**9章**（每章2个阶段，20~25分钟）和**实战练习场**来讲解，每章通过咨询 · 数据可视化小组发表 · 个人发表 · 讨论 · 角色扮演场景，先展示概念的用途。正文中没有代码，想看的人展开「用Python代码看」折叠框即可。

- 审判：博士 · 第1组「顶点组」：组长周判官、实习生西娅（实习1）、助手哈鲁、未公开 X1 · 第2组「连线组」：组长果蝇研究员、实习生茉雅（实习2）、未公开 X2、X3
- 每章两位组长通过「组长对决」交锋，审判博士只根据计算结果判定。

**直接查看：** https://adminmrobo.github.io/graph_theory_lab/index.zh.html （开启 GitHub Pages 后可打开）

## 语言

本系列提供韩语原版和6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到对应语言版。通过翻译版网址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 支柱 | 章 |
|---|---|
| 1 · 点与线的基础 | 01 图的基础（首次咨询 + 度数柱状图发表）· 02 图的表示（矩阵热力图 vs 存储空间可视化对决）· 03 路径与连通（西娅个人发表 + 咨询） |
| 2 · 路径与树 | 04 树（茉雅咨询 + X3 个人发表）· 05 欧拉与哈密顿（小组讨论） |
| 3 · 划分与着色 | 06 平面性与着色（路线图 vs 时间表可视化对决）· 07 匹配与流（角色扮演 + 咨询） |
| 4 · 用最优解和数字来看 | 08 最短路径（哈鲁个人发表）· 09 谱图论（咨询 + 毕业小组发表，进阶） |
| 练习 | 练习题 —— 每章2道计算题（共18道），输入数字评分 |
| 最后一章 | 实战练习场 —— 配送路线中心 · 考试时间表办公室 · 物流管扩建总部 |

## 构成

- `index.html`、`NN_*.html`、`practice/index.html` —— 页面（不使用外部库，仅外部请求字体，不使用浏览器存储）
- `content/` —— 各章内容数据，`tools/build.py` —— 组装（`python3 tools/build.py`）
- `assets/` —— 共用样式·角色·测验·对决（`lab.css`、`lab.js`、`sprites.js`），20个图示实验（`src/g1~g3.js` → `widgets.js`），实战练习场（`practice.js`），知识索引·资料包（`js/kgx.js`）
- `img/source/` —— 原始信息图9张，`img/cover/` —— 封面11张（16位像素风，1920×1080），`img/scene/` —— 场景图9张（每章第1阶段的比喻框），`img/og/` —— 分享预览（从封面裁切）
- `docs/IMG_specs.md` —— 封面11张的指示文（16位RPG像素风，白色背景）
- `docs/IMG_prompts.md` —— 粘贴到生成工具中的英文提示词（封面11张 + 可选场景9张）、请求顺序、保存文件名
- `docs/WORK_NOTES.md` —— 读者诊断、原始资料修正、验算、教学法自评（21/21）
- `docs/TEACHER_GUIDE.md` —— 讲师用进行指南（75分钟进度表、小组角色分配、各章备注、评分标准、进度建议）
- `docs/PERSONA_REVIEW.md` —— 角色检验（以初学数据和代码的学生为中心）及修改记录
- 检验工具：`tools/check.py`（390·1280px 屏幕）、`tools/test_duels.py`（组长对决）、`tools/test_practice.py`（计算验算 + 实战练习场任务）、`tools/test_exercise.py`（练习题评分）、`tools/make_og.py`

## 与原始资料不同之处

原始封面的谱 {−2, −1, 0, 0, 1, 3} 改为 {−2, −1.17, 0, 0.69, 2.48}，第7章的「流量守恒」公式改写为「容量限制」。详见各阶段的「查看原始信息图」框及 `docs/WORK_NOTES.md`。

---

撰文 · 安相善（[介绍](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · M-Robo 公司 CEO
原始信息图：@eeanimation（用户提供）。角色图使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# グラフ理論研究室 — 点と線で関係を見る方法

データとコードを初めて学ぶ方のための **グラフ理論** 研究室の解説シリーズです。元の図解9枚にある9つのテーマを **9つの章**（章ごとに2段階、20〜25分）と **実践演習場** で扱いました。章ごとに相談・データ可視化の班発表・個人発表・討論・ロールプレイの場面で、概念がどこで使われるかを先に見せます。本文にはコードはありません。気になる方は「Pythonコードで見る」の折りたたみを開いてください。

- 審判：博士 · 1班「頂点班」：班長 主判（アバボット）、インターンのシア（インターン1）、助手のハル、未公開 X1 · 2班「辺班」：班長 ショウジョウバエ研究員、インターンのモア（インターン2）、未公開 X2、X3
- 章ごとに二人の班長が「班長対決」で競い、審判の博士は計算結果だけで判定します。

**すぐ見る:** https://adminmrobo.github.io/graph_theory_lab/index.ja.html （GitHub Pages を有効にすると開きます）

## 言語

このシリーズは韓国語の原本と、外国語版6種で見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版へ移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 柱 | 章 |
|---|---|
| 1 · 点と線の基礎 | 01 グラフの基礎（初回の相談 + 次数の棒グラフ発表） · 02 グラフの表現（行列のヒートマップ vs 保存容量の可視化対決） · 03 経路と連結（シアの個人発表 + 相談） |
| 2 · 道と木 | 04 木（モアの相談 + X3 の個人発表） · 05 オイラーとハミルトン（班の討論） |
| 3 · そして分ける | 06 平面性と彩色（路線図 vs 時間割の可視化対決） · 07 マッチングとフロー（ロールプレイ + 相談） |
| 4 · 最良の答えと数で見る | 08 最短経路（ハルの個人発表） · 09 スペクトルグラフ理論（相談 + 卒業の班発表、発展） |
| 練習 | 練習問題 — 章ごとに計算問題2問（18問）、数字を入力して採点 |
| 最後の章 | 実践演習場 — 配達ルート案内センター · 試験時間割事務所 · 物流の管増強本部 |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部から取得、ブラウザの保存領域は使わない）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立て（`python3 tools/build.py`）
- `assets/` — 共通のスタイル・キャラクター・クイズ・対決（`lab.css`、`lab.js`、`sprites.js`）、図の実験20種（`src/g1~g3.js` → `widgets.js`）、実践演習場（`practice.js`）、知識索引・パッケージ（`js/kgx.js`）
- `img/source/` — 元の図解9枚、`img/cover/` — 表紙11枚（16ビットのドット絵、1920×1080）、`img/scene/` — 場面の絵9枚（各章の段階1のたとえの枠）、`img/og/` — 共有プレビュー（表紙から切り出し）
- `docs/IMG_specs.md` — 表紙11枚の指示（16ビットRPGのドット絵、白背景）
- `docs/IMG_prompts.md` — 生成ツールに貼る英語のプロンプト（表紙11枚＋選択した場面9枚）、依頼の順番、保存名
- `docs/WORK_NOTES.md` — 読者の分析、元の図解の訂正、検算、教授法の自己採点（21/21）
- `docs/TEACHER_GUIDE.md` — 講師向けの進行ガイド（75分の進行表、班の役割分担、章ごとのメモ、評価基準、進度の提案）
- `docs/PERSONA_REVIEW.md` — ペルソナによる検査（データ・コードを初めて学ぶ学生が中心）と反映の記録
- 検査ツール: `tools/check.py`（390・1280pxの画面）、`tools/test_duels.py`（班長対決）、`tools/test_practice.py`（計算の検算＋実践演習場のミッション）、`tools/test_exercise.py`（練習問題の採点）、`tools/make_og.py`

## 元の図解と異なる点

元の表紙のスペクトル {−2, −1, 0, 0, 1, 3} は {−2, −1.17, 0, 0.69, 2.48} に、7章の「流れの保存」の式は「容量の制限」に書き換えています。詳しくは各段階の「元の図解を見る」の枠と `docs/WORK_NOTES.md` を参照してください。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · (株)M-Robo 代表
元の図解：@eeanimation（ユーザー提供）。キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Grafik nazariyasi laboratoriyasi — nuqta va chiziqlar bilan bogʻlanishni koʻrish

Maʼlumot va kodni endi oʻrganayotganlar uchun **grafik nazariyasi** boʻyicha tushuntirish seriyasi. Infografikadagi 9 varaq 9 ta bobga boʻlingan (har bobda 2 bosqich, 20–25 daqiqa) va amaliy mashq maydoni bilan ochilgan. Har bobda maslahat, maʼlumot vizualizatsiyasi guruh taqdimoti, yakkaqoʻl taqdimot, muhokama, rolli oʻyin sahnalari orqali tushuncha qayerda ishlatilishi avval koʻrsatiladi. Asosiy matnda kod yoʻq; qiziqsangiz «Python kodi bilan koʻring» qutisini oching.

- Hakam: Doktor · 1-guruh «Uchi nuqtalar guruhi»: sardor Juchtakbot, aʼzo Sia (1-stajyor), yordamchi Haru, yashirin X1 · 2-guruh «Chiziqlar guruhi»: sardor Meva pashshasi tadqiqotchisi, aʼzo Moa (2-stajyor), yashirin X2, X3
- Har bobda ikki sardor «Sardorlar duelida» bellashadi; hakam Doktor faqat hisob natijasiga qarab hukm chiqaradi.

**Tez koʻrish:** https://adminmrobo.github.io/graph_theory_lab/index.uz.html (GitHub Pages yoqilgan boʻlsa ochiladi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjima varianti bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxati yoki pastki oʻng burchakdagi 🌐 belgidan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys tilidagi sahifaga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi variantga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayllari `nom.til-kodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Tez koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Ustun | Bob |
|---|---|
| 1 · Nuqta va chiziqlar asoslari | 01 Grafik asoslari (birinchi maslahat + daraja ustunli diagramma taqdimoti) · 02 Grafikni ifodalash (matritsa issiqlik xaritasi va xotira hajmi vizualizatsiya duel) · 03 Yoʻllar va bogʻlanish (Sia yakkaqoʻl taqdimoti + maslahat) |
| 2 · Yoʻllar va daraxtlar | 04 Daraxtlar (Moa maslahati + X3 yakkaqoʻl taqdimoti) · 05 Eyler va Hamilton (guruhiy muhokama) |
| 3 · Boʻlish va ajratish | 06 Tekislik va boʻyash (liniya xaritasi va jadval vizualizatsiyasi duel) · 07 Juftlash va oqim (rolli oʻyin + maslahat) |
| 4 · Eng yaxshi javob va sonlar bilan koʻrish | 08 Eng qisqa yoʻl (Haru yakkaqoʻl taqdimoti) · 09 Spektral grafik nazariyasi (maslahat + yakuniy guruh taqdimoti, ilgʻor) |
| Mashqlar | Mashqlar — har bobda 2 ta hisoblash masalasi (jami 18 ta), javobni kiritib tekshirish |
| Oxirgi bob | Amaliy mashq maydoni — yetkazib berish yoʻl topish markazi · imtihon jadvali ofisi · logistika tarmogʻini kengaytirish shtabi |

## Tuzilishi

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yoʻq, faqat shrift tashqaridan yuklanadi, brauzer xotirasi ishlatilmaydi)
- `content/` — boblar maʼlumoti, `tools/build.py` — yigʻish (`python3 tools/build.py`)
- `assets/` — umumiy uslub, personajlar, test va duel (`lab.css`, `lab.js`, `sprites.js`), 20 ta rasmli tajriba (`src/g1~g3.js` → `widgets.js`), amaliy mashq maydoni (`practice.js`), bilimlar indeksi va toʻplam (`js/kgx.js`)
- `img/source/` — asl infografika 9 varaq, `img/cover/` — 11 muqova (16-bit piksel art, 1920×1080), `img/scene/` — 9 sahna rasmi (har bobning 1-bosqich oʻxshatish qutisi), `img/og/` — ulashish uchun oldindan koʻrinish (muqovadan kesilgan)
- `docs/IMG_specs.md` — 11 muqova uchun koʻrsatma (16-bit RPG piksel art, oq fon)
- `docs/IMG_prompts.md` — yaratish vositasiga qoʻyiladigan ingliz tilidagi soʻrovlar (11 muqova + 9 tanlangan sahna), soʻrov toʻplami tartibi, saqlash nomlari
- `docs/WORK_NOTES.md` — oʻquvchi tashxisi, asl infografikadagi tuzatishlar, tekshiruv va oʻqitish usullari boʻyicha oʻz-oʻzini baholash (21/21)
- `docs/TEACHER_GUIDE.md` — oʻqituvchi uchun yoʻriqnoma (75 daqiqalik reja, guruh rollari, boblar boʻyicha eslatmalar, baholash mezonlari, dars taklifi)
- `docs/PERSONA_REVIEW.md` — persona tekshiruvi (maʼlumot va kodni endi oʻrganayotgan talaba nuqtai nazaridan) va kiritilgan oʻzgarishlar
- Tekshiruv vositalari: `tools/check.py` (390 va 1280px ekran), `tools/test_duels.py` (sardorlar duel), `tools/test_practice.py` (hisob tekshiruvi + amaliy mashq vazifalari), `tools/test_exercise.py` (mashqlarni baholash), `tools/make_og.py`

## Asl manbadan farqlar

Asl muqovadagi spektr {−2, −1, 0, 0, 1, 3} qiymatlari {−2, −1.17, 0, 0.69, 2.48} bilan, 7-bobdagi «oqim saqlanishi» tenglamasi «sigʻim cheklovi» bilan almashtirildi. Batafsil maʼlumot har bosqichdagi «Asl infografikani koʻrish» qutisida va `docs/WORK_NOTES.md` faylida.

---

Muallif · Ahn Sangsun ([tanishtiruv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Asl infografika: @eeanimation (siz taqdim etgan). Personaj rasmlari laboratoriya personaj toʻplamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatilmaydi.

---

<a id="ru"></a>

# Лаборатория теории графов — как видеть связи через точки и линии

Серия пояснений **теории графов** для тех, кто впервые знакомится с данными и кодом. Девять инфографик по теме разбиты на **9 глав** (в каждой два шага, 20–25 минут) и **практический полигон**. В каждой главе сцены консультации, групповой презентации, индивидуального доклада, дискуссии и ролевой игры сначала показывают, где применяется понятие. В основном тексте кода нет — кому интересно, раскройте блок «Смотрим на Python».

- Судья: Доктор · Группа 1 «Вершинная»: капитан Джупан-бот, стажёрка Сия (стажёр 1), помощница Хару, засекреченный X1 · Группа 2 «Рёберная»: капитан Исследователь-дрозофила, стажёрка Моа (стажёр 2), засекреченные X2, X3
- В каждой главе два капитана сражаются в «Дуэли капитанов», а Доктор-судья выносит решение только по результатам вычислений.

**Открыть:** https://adminmrobo.github.io/graph_theory_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Этот цикл доступен на корейском оригинале и на шести иностранных языках.

- Как выбрать: в верхнем меню — список 🌐 Язык или нижний баннер 🌐 в правом углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, вы переходите на соответствующую версию. Если открыт адрес перевода, он открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Оглавление

| Опора | Глава |
|---|---|
| 1 · Основы точек и линий | 01 Основы графов (первая консультация + столбчатая диаграмма степеней) · 02 Способы представления (дуэль: тепловая карта матрицы против визуализации объёма памяти) · 03 Пути и связность (индивидуальный доклад Сии + консультация) |
| 2 · Пути и деревья | 04 Деревья (консультация Моа + индивидуальный доклад X3) · 05 Эйлер и Гамильтон (групповая дискуссия) |
| 3 · Раскрасить и разделить | 06 Планарность и раскраска (дуэль: схема маршрутов против визуализации расписания) · 07 Паросочетание и потоки (ролевая игра + консультация) |
| 4 · Лучший ответ и числа | 08 Кратчайшие пути (индивидуальный доклад Хару) · 09 Спектральная теория графов (консультация + итоговая групповая презентация, углублённая) |
| Упражнения | Упражнения — по 2 вычислительные задачи в каждой главе (18), вводите числа для проверки |
| Финальная глава | Практический полигон — центр доставки · кабинет расписания экзаменов · штаб расширения склада |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешний запрос только для шрифта, хранилище браузера не используется)
- `content/` — данные глав, `tools/build.py` — сборка (`python3 tools/build.py`)
- `assets/` — общие стили, персонажи, квизы и дуэли (`lab.css`, `lab.js`, `sprites.js`), 20 опытов с рисунками (`src/g1~g3.js` → `widgets.js`), практический полигон (`practice.js`), указатель знаний и набор (`js/kgx.js`)
- `img/source/` — 9 исходных инфографик, `img/cover/` — 11 обложек (пиксель-арт 16-бит, 1920×1080), `img/scene/` — 9 сценических иллюстраций (блок аналогии в шаге 1 каждой главы), `img/og/` — превью для шеринга (вырезано из обложек)
- `docs/IMG_specs.md` — описания 11 обложек (16-бит RPG пиксель-арт, белый фон)
- `docs/IMG_prompts.md` — английские промпты для генераторов (11 обложек + выбранные 9 сцен), порядок запросов, имена файлов
- `docs/WORK_NOTES.md` — диагноз читателя, исправления исходных данных, проверки, самооценка педагогики (21/21)
- `docs/TEACHER_GUIDE.md` — руководство для преподавателя (план на 75 минут, роли в группах, заметки по главам, критерии оценки, предложения по темпу)
- `docs/PERSONA_REVIEW.md` — проверка персонажем (ориентация на студента, впервые изучающего данные и код) и внесённые изменения
- Инструменты проверки: `tools/check.py` (экраны 390 и 1280 px), `tools/test_duels.py` (дуэли капитанов), `tools/test_practice.py` (проверка вычислений + миссии полигона), `tools/test_exercise.py` (проверка упражнений), `tools/make_og.py`

## Отличия от исходного материала

Спектр {−2, −1, 0, 0, 1, 3} из исходной обложки заменён на {−2, −1.17, 0, 0.69, 2.48}, а формула «сохранения потока» в главе 7 — на «ограничение пропускной способности». Подробнее — в блоках «Исходная инфографика» каждого шага и в `docs/WORK_NOTES.md`.

---

Автор · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Исходная инфографика: @eeanimation (предоставлена пользователем). Изображения персонажей взяты из набора персонажей лаборатории (adminmrobo/fruitfly-lab-expressions) и без разрешения повторно использоваться не могут.

---

<a id="vi"></a>

# Phòng thí nghiệm lý thuyết đồ thị — Cách nhìn quan hệ bằng điểm và cạnh

Loạt bài giải thích **lý thuyết đồ thị** dành cho người mới học dữ liệu và lập trình. Chín chủ đề trong infographic được trình bày thành **9 chương** (mỗi chương 2 bước, khoảng 20–25 phút) và **sân luyện thực chiến**. Mỗi chương mở đầu bằng tình huống tư vấn, thuyết trình trực quan hóa dữ liệu, thuyết trình cá nhân, tranh luận hay đóng vai để thấy khái niệm dùng ở đâu. Phần chính không có mã nguồn; ai muốn xem thì mở hộp "Xem bằng mã Python".

- Giám khảo: Tiến sĩ · Nhóm 1 "Nhóm đỉnh": đội trưởng Chủ bàn tính, thực tập sinh Sia (thực tập 1), trợ lý Haru, X1 bí mật · Nhóm 2 "Nhóm nối cạnh": đội trưởng Nhà nghiên cứu Ruồi giấm, thực tập sinh Moa (thực tập 2), X2 và X3 bí mật
- Ở mỗi chương, hai đội trưởng đấu với nhau trong "Đối đầu đội trưởng", và Tiến sĩ chỉ chấm điểm dựa trên kết quả tính toán.

**Xem ngay:** https://adminmrobo.github.io/graph_theory_lab/index.vi.html (bật GitHub Pages để mở)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu bạn vào bằng địa chỉ bản dịch thì trang sẽ mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Trụ cột | Chương |
|---|---|
| 1 · Nền tảng điểm và cạnh | 01 Nhập môn đồ thị (tư vấn đầu tiên + thuyết trình biểu đồ bậc) · 02 Cách biểu diễn đồ thị (đấu trực quan hóa bản đồ nhiệt ma trận vs dung lượng lưu trữ) · 03 Đường đi và liên thông (thuyết trình cá nhân của Sia + tư vấn) |
| 2 · Đường đi và cây | 04 Cây (tư vấn của Moa + thuyết trình cá nhân của X3) · 05 Euler và Hamilton (tranh luận theo nhóm) |
| 3 · Vẽ không cắt và chia nhóm | 06 Tính phẳng và tô màu (đấu trực quan hóa sơ đồ tuyến và thời khóa biểu) · 07 Ghép cặp và luồng (đóng vai + tư vấn) |
| 4 · Lời giải tối ưu và nhìn bằng số | 08 Đường đi ngắn nhất (thuyết trình cá nhân của Haru) · 09 Lý thuyết phổ đồ thị (tư vấn + thuyết trình tốt nghiệp theo nhóm, nâng cao) |
| Luyện tập | Bài tập — mỗi chương 2 bài tính (18 bài), nhập số để chấm điểm |
| Chương cuối | Sân luyện thực chiến — Trung tâm tìm đường giao hàng · Văn phòng thời khóa biểu thi · Trụ sở mở rộng logistics |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — lắp ráp (`python3 tools/build.py`)
- `assets/` — kiểu dáng, nhân vật, quiz, đấu dùng chung (`lab.css`, `lab.js`, `sprites.js`), 20 thí nghiệm hình ảnh (`src/g1~g3.js` → `widgets.js`), sân luyện thực chiến (`practice.js`), chỉ mục tri thức và gói dữ liệu (`js/kgx.js`)
- `img/source/` — 9 infographic gốc, `img/cover/` — 11 ảnh bìa (pixel art 16-bit, 1920×1080), `img/scene/` — 9 ảnh tình huống (hộp ví von ở bước 1 mỗi chương), `img/og/` — ảnh xem trước khi chia sẻ (cắt từ ảnh bìa)
- `docs/IMG_specs.md` — mô tả 11 ảnh bìa (pixel art RPG 16-bit, nền trắng)
- `docs/IMG_prompts.md` — prompt tiếng Anh để dán vào công cụ tạo ảnh (11 ảnh bìa + 9 ảnh tình huống tùy chọn), thứ tự yêu cầu, tên tệp lưu
- `docs/WORK_NOTES.md` — chân dung người đọc, chỉnh sửa infographic gốc, kiểm tra lại tính toán, tự chấm phương pháp giảng dạy (21/21)
- `docs/TEACHER_GUIDE.md` — hướng dẫn cho người giảng (lịch 75 phút, phân vai nhóm, ghi chú từng chương, tiêu chí đánh giá, gợi ý tiến độ)
- `docs/PERSONA_REVIEW.md` — rà soát theo chân dung (lấy học sinh mới học dữ liệu và lập trình làm trung tâm) và nội dung đã sửa
- Công cụ kiểm tra: `tools/check.py` (màn hình 390·1280px), `tools/test_duels.py` (đấu đội trưởng), `tools/test_practice.py` (kiểm tra tính toán + nhiệm vụ sân luyện thực chiến), `tools/test_exercise.py` (chấm bài tập), `tools/make_og.py`

## Chỗ khác với bản gốc

Giá trị phổ {−2, −1, 0, 0, 1, 3} trong infographic gốc được đổi thành {−2, −1.17, 0, 0.69, 2.48}, và công thức "bảo toàn luồng" ở chương 7 được viết lại thành "giới hạn sức chứa". Chi tiết xem trong hộp "Xem infographic gốc" của từng bước và `docs/WORK_NOTES.md`.

---

Biên soạn · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Infographic gốc: @eeanimation (do người dùng cung cấp). Hình nhân vật dùng bộ nhân vật của phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions), không được tái sử dụng khi chưa có sự cho phép.

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Phòng thí nghiệm lý thuyết đồ thị — Cách nhìn quan hệ bằng điểm và cạnh

Loạt bài giải thích **lý thuyết đồ thị** dành cho người mới học dữ liệu và lập trình. Chín chủ đề trong infographic được trình bày thành **9 chương** (mỗi chương 2 bước, khoảng 20–25 phút) và **sân luyện thực chiến**. Mỗi chương mở đầu bằng tình huống tư vấn, thuyết trình trực quan hóa dữ liệu, thuyết trình cá nhân, tranh luận hay đóng vai để thấy khái niệm dùng ở đâu. Phần chính không có mã nguồn; ai muốn xem thì mở hộp "Xem bằng mã Python".

- Giám khảo: Tiến sĩ · Nhóm 1 "Nhóm đỉnh": đội trưởng Chủ bàn tính, thực tập sinh Sia (thực tập 1), trợ lý Haru, X1 bí mật · Nhóm 2 "Nhóm nối cạnh": đội trưởng Nhà nghiên cứu Ruồi giấm, thực tập sinh Moa (thực tập 2), X2 và X3 bí mật
- Ở mỗi chương, hai đội trưởng đấu với nhau trong "Đối đầu đội trưởng", và Tiến sĩ chỉ chấm điểm dựa trên kết quả tính toán.

**Xem ngay:** https://adminmrobo.github.io/graph_theory_lab/index.vi.html (bật GitHub Pages để mở)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu bạn vào bằng địa chỉ bản dịch thì trang sẽ mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Trụ cột | Chương |
|---|---|
| 1 · Nền tảng điểm và cạnh | 01 Nhập môn đồ thị (tư vấn đầu tiên + thuyết trình biểu đồ bậc) · 02 Cách biểu diễn đồ thị (đấu trực quan hóa bản đồ nhiệt ma trận vs dung lượng lưu trữ) · 03 Đường đi và liên thông (thuyết trình cá nhân của Sia + tư vấn) |
| 2 · Đường đi và cây | 04 Cây (tư vấn của Moa + thuyết trình cá nhân của X3) · 05 Euler và Hamilton (tranh luận theo nhóm) |
| 3 · Vẽ không cắt và chia nhóm | 06 Tính phẳng và tô màu (đấu trực quan hóa sơ đồ tuyến và thời khóa biểu) · 07 Ghép cặp và luồng (đóng vai + tư vấn) |
| 4 · Lời giải tối ưu và nhìn bằng số | 08 Đường đi ngắn nhất (thuyết trình cá nhân của Haru) · 09 Lý thuyết phổ đồ thị (tư vấn + thuyết trình tốt nghiệp theo nhóm, nâng cao) |
| Luyện tập | Bài tập — mỗi chương 2 bài tính (18 bài), nhập số để chấm điểm |
| Chương cuối | Sân luyện thực chiến — Trung tâm tìm đường giao hàng · Văn phòng thời khóa biểu thi · Trụ sở mở rộng logistics |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — lắp ráp (`python3 tools/build.py`)
- `assets/` — kiểu dáng, nhân vật, quiz, đấu dùng chung (`lab.css`, `lab.js`, `sprites.js`), 20 thí nghiệm hình ảnh (`src/g1~g3.js` → `widgets.js`), sân luyện thực chiến (`practice.js`), chỉ mục tri thức và gói dữ liệu (`js/kgx.js`)
- `img/source/` — 9 infographic gốc, `img/cover/` — 11 ảnh bìa (pixel art 16-bit, 1920×1080), `img/scene/` — 9 ảnh tình huống (hộp ví von ở bước 1 mỗi chương), `img/og/` — ảnh xem trước khi chia sẻ (cắt từ ảnh bìa)
- `docs/IMG_specs.md` — mô tả 11 ảnh bìa (pixel art RPG 16-bit, nền trắng)
- `docs/IMG_prompts.md` — prompt tiếng Anh để dán vào công cụ tạo ảnh (11 ảnh bìa + 9 ảnh tình huống tùy chọn), thứ tự yêu cầu, tên tệp lưu
- `docs/WORK_NOTES.md` — chân dung người đọc, chỉnh sửa infographic gốc, kiểm tra lại tính toán, tự chấm phương pháp giảng dạy (21/21)
- `docs/TEACHER_GUIDE.md` — hướng dẫn cho người giảng (lịch 75 phút, phân vai nhóm, ghi chú từng chương, tiêu chí đánh giá, gợi ý tiến độ)
- `docs/PERSONA_REVIEW.md` — rà soát theo chân dung (lấy học sinh mới học dữ liệu và lập trình làm trung tâm) và nội dung đã sửa
- Công cụ kiểm tra: `tools/check.py` (màn hình 390·1280px), `tools/test_duels.py` (đấu đội trưởng), `tools/test_practice.py` (kiểm tra tính toán + nhiệm vụ sân luyện thực chiến), `tools/test_exercise.py` (chấm bài tập), `tools/make_og.py`

## Chỗ khác với bản gốc

Giá trị phổ {−2, −1, 0, 0, 1, 3} trong infographic gốc được đổi thành {−2, −1.17, 0, 0.69, 2.48}, và công thức "bảo toàn luồng" ở chương 7 được viết lại thành "giới hạn sức chứa". Chi tiết xem trong hộp "Xem infographic gốc" của từng bước và `docs/WORK_NOTES.md`.

---

Biên soạn · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Infographic gốc: @eeanimation (do người dùng cung cấp). Hình nhân vật dùng bộ nhân vật của phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions), không được tái sử dụng khi chưa có sự cho phép.

---

<a id="en"></a>

# Graph Theory Lab — Seeing relationships as points and lines

This is a commentary series for people learning data and code from scratch, the **Graph Theory** lab. The nine topics of the nine-sheet infographic are covered in **9 chapters** (2 stages each, 20–25 minutes) plus **practice halls**, and each chapter first shows where the concept is used through consultation, data visualization team presentations, individual presentations, discussions, and role-play scenes. The main text has no code; if you're curious, open the "See it in Python code" collapsible box.

- Judge: the Doctor · Team 1 "Corner-point team": team leader AbaBot, intern Sia (Intern 1), assistant Haru, secret X1 · Team 2 "Connecting-line team": team leader Fruit Fly Researcher, intern Moa (Intern 2), secret X2, X3
- In each chapter the two team leaders face off in a "Team Leader Showdown," and the Doctor judges only by the results of the calculations.

**View it here:** https://adminmrobo.github.io/graph_theory_lab/index.en.html (opens once GitHub Pages is enabled)

## Language

This series is available in the original Korean and in 6 translated editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Automatic switching: on your first visit to the Korean page, if your browser language is a supported one, you're moved to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (or similar) to the end of the address to open directly in that language.
- Translated files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View it here |
|---|---|---|
| 한국어 | `index.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it here](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Pillar | Chapter |
|---|---|
| 1 · Basics of points and lines | 01 Graph basics (first consultation + degree bar-chart presentation) · 02 Graph representations (adjacency-matrix heatmap vs storage-size visualization showdown) · 03 Paths and connectivity (Sia's individual presentation + consultation) |
| 2 · Routes and trees | 04 Trees (Moa's consultation + X3's individual presentation) · 05 Euler and Hamilton (team discussion) |
| 3 · Dividing and sorting | 06 Planarity and coloring (transit map vs timetable visualization showdown) · 07 Matching and flow (role play + consultation) |
| 4 · The best answer, seen through numbers | 08 Shortest paths (Haru's individual presentation) · 09 Spectral graph theory (consultation + graduation team presentation, advanced) |
| Exercises | Exercises — two calculation problems per chapter (18 total), graded by entering numbers |
| Final chapter | Practice halls — delivery route center · exam timetable office · logistics pipeline expansion HQ |

## Structure

- `index.html`, `NN_*.html`, `practice/index.html` — pages (no external libraries; only fonts are loaded externally; no browser storage used)
- `content/` — per-chapter content data; `tools/build.py` — assembly (`python3 tools/build.py`)
- `assets/` — shared styles, characters, quizzes, and showdowns (`lab.css`, `lab.js`, `sprites.js`); 20 picture experiments (`src/g1~g3.js` → `widgets.js`); practice halls (`practice.js`); knowledge index and bundle (`js/kgx.js`)
- `img/source/` — the nine original infographic sheets; `img/cover/` — 11 cover images (16-bit pixel art, 1920×1080); `img/scene/` — 9 scene images (one analogy box per chapter's Stage 1); `img/og/` — share previews (cropped from the covers)
- `docs/IMG_specs.md` — instructions for the 11 cover images (16-bit RPG pixel art, white background)
- `docs/IMG_prompts.md` — English prompts to paste into the generation tool (11 covers + 9 optional scene images), request bundle order, and save names
- `docs/WORK_NOTES.md` — reader diagnosis, corrections to the original, cross-checks, and teaching self-score (21/21)
- `docs/TEACHER_GUIDE.md` — instructor guide (75-minute schedule, team role split, per-chapter notes, grading criteria, pacing suggestions)
- `docs/PERSONA_REVIEW.md` — persona review (centered on students learning data and code for the first time) and changes made
- Check tools: `tools/check.py` (390 and 1280px screens), `tools/test_duels.py` (team leader showdowns), `tools/test_practice.py` (calculation cross-checks + practice hall missions), `tools/test_exercise.py` (exercise grading), `tools/make_og.py`

## Where this differs from the original

The original cover's spectrum {−2, −1, 0, 0, 1, 3} was rewritten as {−2, −1.17, 0, 0.69, 2.48}, and the "flow conservation" equation in Chapter 7 was rewritten as "capacity limit." For details, see the "View the original infographic" box in each stage and `docs/WORK_NOTES.md`.

---

Written by Ahn Sangsun ([about](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · CEO, M-Robo Inc.
Original infographic: @eeanimation (provided by the user). Character art uses the lab's character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# 图论实验室 —— 用点和线看关系的方法

这是为初次学习数据和代码的人准备的**图论**实验室讲解系列。信息图的9张内容分成**9章**（每章2个阶段，20~25分钟）和**实战练习场**来讲解，每章通过咨询 · 数据可视化小组发表 · 个人发表 · 讨论 · 角色扮演场景，先展示概念的用途。正文中没有代码，想看的人展开「用Python代码看」折叠框即可。

- 审判：博士 · 第1组「顶点组」：组长周判官、实习生西娅（实习1）、助手哈鲁、未公开 X1 · 第2组「连线组」：组长果蝇研究员、实习生茉雅（实习2）、未公开 X2、X3
- 每章两位组长通过「组长对决」交锋，审判博士只根据计算结果判定。

**直接查看：** https://adminmrobo.github.io/graph_theory_lab/index.zh.html （开启 GitHub Pages 后可打开）

## 语言

本系列提供韩语原版和6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次进入韩语页面时，如果浏览器语言是支持的语言，会切换到对应语言版。通过翻译版网址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 支柱 | 章 |
|---|---|
| 1 · 点与线的基础 | 01 图的基础（首次咨询 + 度数柱状图发表）· 02 图的表示（矩阵热力图 vs 存储空间可视化对决）· 03 路径与连通（西娅个人发表 + 咨询） |
| 2 · 路径与树 | 04 树（茉雅咨询 + X3 个人发表）· 05 欧拉与哈密顿（小组讨论） |
| 3 · 划分与着色 | 06 平面性与着色（路线图 vs 时间表可视化对决）· 07 匹配与流（角色扮演 + 咨询） |
| 4 · 用最优解和数字来看 | 08 最短路径（哈鲁个人发表）· 09 谱图论（咨询 + 毕业小组发表，进阶） |
| 练习 | 练习题 —— 每章2道计算题（共18道），输入数字评分 |
| 最后一章 | 实战练习场 —— 配送路线中心 · 考试时间表办公室 · 物流管扩建总部 |

## 构成

- `index.html`、`NN_*.html`、`practice/index.html` —— 页面（不使用外部库，仅外部请求字体，不使用浏览器存储）
- `content/` —— 各章内容数据，`tools/build.py` —— 组装（`python3 tools/build.py`）
- `assets/` —— 共用样式·角色·测验·对决（`lab.css`、`lab.js`、`sprites.js`），20个图示实验（`src/g1~g3.js` → `widgets.js`），实战练习场（`practice.js`），知识索引·资料包（`js/kgx.js`）
- `img/source/` —— 原始信息图9张，`img/cover/` —— 封面11张（16位像素风，1920×1080），`img/scene/` —— 场景图9张（每章第1阶段的比喻框），`img/og/` —— 分享预览（从封面裁切）
- `docs/IMG_specs.md` —— 封面11张的指示文（16位RPG像素风，白色背景）
- `docs/IMG_prompts.md` —— 粘贴到生成工具中的英文提示词（封面11张 + 可选场景9张）、请求顺序、保存文件名
- `docs/WORK_NOTES.md` —— 读者诊断、原始资料修正、验算、教学法自评（21/21）
- `docs/TEACHER_GUIDE.md` —— 讲师用进行指南（75分钟进度表、小组角色分配、各章备注、评分标准、进度建议）
- `docs/PERSONA_REVIEW.md` —— 角色检验（以初学数据和代码的学生为中心）及修改记录
- 检验工具：`tools/check.py`（390·1280px 屏幕）、`tools/test_duels.py`（组长对决）、`tools/test_practice.py`（计算验算 + 实战练习场任务）、`tools/test_exercise.py`（练习题评分）、`tools/make_og.py`

## 与原始资料不同之处

原始封面的谱 {−2, −1, 0, 0, 1, 3} 改为 {−2, −1.17, 0, 0.69, 2.48}，第7章的「流量守恒」公式改写为「容量限制」。详见各阶段的「查看原始信息图」框及 `docs/WORK_NOTES.md`。

---

撰文 · 安相善（[介绍](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · M-Robo 公司 CEO
原始信息图：@eeanimation（用户提供）。角色图使用实验室角色包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# グラフ理論研究室 — 点と線で関係を見る方法

データとコードを初めて学ぶ方のための **グラフ理論** 研究室の解説シリーズです。元の図解9枚にある9つのテーマを **9つの章**（章ごとに2段階、20〜25分）と **実践演習場** で扱いました。章ごとに相談・データ可視化の班発表・個人発表・討論・ロールプレイの場面で、概念がどこで使われるかを先に見せます。本文にはコードはありません。気になる方は「Pythonコードで見る」の折りたたみを開いてください。

- 審判：博士 · 1班「頂点班」：班長 主判（アバボット）、インターンのシア（インターン1）、助手のハル、未公開 X1 · 2班「辺班」：班長 ショウジョウバエ研究員、インターンのモア（インターン2）、未公開 X2、X3
- 章ごとに二人の班長が「班長対決」で競い、審判の博士は計算結果だけで判定します。

**すぐ見る:** https://adminmrobo.github.io/graph_theory_lab/index.ja.html （GitHub Pages を有効にすると開きます）

## 言語

このシリーズは韓国語の原本と、外国語版6種で見られます。

- 選び方: 画面上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切替: 韓国語ページに初めて入ったとき、ブラウザの言語が対応言語であれば、その言語版へ移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 柱 | 章 |
|---|---|
| 1 · 点と線の基礎 | 01 グラフの基礎（初回の相談 + 次数の棒グラフ発表） · 02 グラフの表現（行列のヒートマップ vs 保存容量の可視化対決） · 03 経路と連結（シアの個人発表 + 相談） |
| 2 · 道と木 | 04 木（モアの相談 + X3 の個人発表） · 05 オイラーとハミルトン（班の討論） |
| 3 · そして分ける | 06 平面性と彩色（路線図 vs 時間割の可視化対決） · 07 マッチングとフロー（ロールプレイ + 相談） |
| 4 · 最良の答えと数で見る | 08 最短経路（ハルの個人発表） · 09 スペクトルグラフ理論（相談 + 卒業の班発表、発展） |
| 練習 | 練習問題 — 章ごとに計算問題2問（18問）、数字を入力して採点 |
| 最後の章 | 実践演習場 — 配達ルート案内センター · 試験時間割事務所 · 物流の管増強本部 |

## 構成

- `index.html`、`NN_*.html`、`practice/index.html` — ページ（外部ライブラリなし、フォントのみ外部から取得、ブラウザの保存領域は使わない）
- `content/` — 章ごとの内容データ、`tools/build.py` — 組み立て（`python3 tools/build.py`）
- `assets/` — 共通のスタイル・キャラクター・クイズ・対決（`lab.css`、`lab.js`、`sprites.js`）、図の実験20種（`src/g1~g3.js` → `widgets.js`）、実践演習場（`practice.js`）、知識索引・パッケージ（`js/kgx.js`）
- `img/source/` — 元の図解9枚、`img/cover/` — 表紙11枚（16ビットのドット絵、1920×1080）、`img/scene/` — 場面の絵9枚（各章の段階1のたとえの枠）、`img/og/` — 共有プレビュー（表紙から切り出し）
- `docs/IMG_specs.md` — 表紙11枚の指示（16ビットRPGのドット絵、白背景）
- `docs/IMG_prompts.md` — 生成ツールに貼る英語のプロンプト（表紙11枚＋選択した場面9枚）、依頼の順番、保存名
- `docs/WORK_NOTES.md` — 読者の分析、元の図解の訂正、検算、教授法の自己採点（21/21）
- `docs/TEACHER_GUIDE.md` — 講師向けの進行ガイド（75分の進行表、班の役割分担、章ごとのメモ、評価基準、進度の提案）
- `docs/PERSONA_REVIEW.md` — ペルソナによる検査（データ・コードを初めて学ぶ学生が中心）と反映の記録
- 検査ツール: `tools/check.py`（390・1280pxの画面）、`tools/test_duels.py`（班長対決）、`tools/test_practice.py`（計算の検算＋実践演習場のミッション）、`tools/test_exercise.py`（練習問題の採点）、`tools/make_og.py`

## 元の図解と異なる点

元の表紙のスペクトル {−2, −1, 0, 0, 1, 3} は {−2, −1.17, 0, 0.69, 2.48} に、7章の「流れの保存」の式は「容量の制限」に書き換えています。詳しくは各段階の「元の図解を見る」の枠と `docs/WORK_NOTES.md` を参照してください。

---

文 · アン・サンソン（[紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)） · (株)M-Robo 代表
元の図解：@eeanimation（ユーザー提供）。キャラクターの絵は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Grafik nazariyasi laboratoriyasi — nuqta va chiziqlar bilan bogʻlanishni koʻrish

Maʼlumot va kodni endi oʻrganayotganlar uchun **grafik nazariyasi** boʻyicha tushuntirish seriyasi. Infografikadagi 9 varaq 9 ta bobga boʻlingan (har bobda 2 bosqich, 20–25 daqiqa) va amaliy mashq maydoni bilan ochilgan. Har bobda maslahat, maʼlumot vizualizatsiyasi guruh taqdimoti, yakkaqoʻl taqdimot, muhokama, rolli oʻyin sahnalari orqali tushuncha qayerda ishlatilishi avval koʻrsatiladi. Asosiy matnda kod yoʻq; qiziqsangiz «Python kodi bilan koʻring» qutisini oching.

- Hakam: Doktor · 1-guruh «Uchi nuqtalar guruhi»: sardor Juchtakbot, aʼzo Sia (1-stajyor), yordamchi Haru, yashirin X1 · 2-guruh «Chiziqlar guruhi»: sardor Meva pashshasi tadqiqotchisi, aʼzo Moa (2-stajyor), yashirin X2, X3
- Har bobda ikki sardor «Sardorlar duelida» bellashadi; hakam Doktor faqat hisob natijasiga qarab hukm chiqaradi.

**Tez koʻrish:** https://adminmrobo.github.io/graph_theory_lab/index.uz.html (GitHub Pages yoqilgan boʻlsa ochiladi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjima varianti bilan koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash ro‘yxati yoki pastki oʻng burchakdagi 🌐 belgidan tanlang. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreys tilidagi sahifaga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi variantga oʻtiladi. Tarjima manzili bilan kirilsa, oʻsha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayllari `nom.til-kodi.html` koʻrinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Tez koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Tez koʻrish](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Ustun | Bob |
|---|---|
| 1 · Nuqta va chiziqlar asoslari | 01 Grafik asoslari (birinchi maslahat + daraja ustunli diagramma taqdimoti) · 02 Grafikni ifodalash (matritsa issiqlik xaritasi va xotira hajmi vizualizatsiya duel) · 03 Yoʻllar va bogʻlanish (Sia yakkaqoʻl taqdimoti + maslahat) |
| 2 · Yoʻllar va daraxtlar | 04 Daraxtlar (Moa maslahati + X3 yakkaqoʻl taqdimoti) · 05 Eyler va Hamilton (guruhiy muhokama) |
| 3 · Boʻlish va ajratish | 06 Tekislik va boʻyash (liniya xaritasi va jadval vizualizatsiyasi duel) · 07 Juftlash va oqim (rolli oʻyin + maslahat) |
| 4 · Eng yaxshi javob va sonlar bilan koʻrish | 08 Eng qisqa yoʻl (Haru yakkaqoʻl taqdimoti) · 09 Spektral grafik nazariyasi (maslahat + yakuniy guruh taqdimoti, ilgʻor) |
| Mashqlar | Mashqlar — har bobda 2 ta hisoblash masalasi (jami 18 ta), javobni kiritib tekshirish |
| Oxirgi bob | Amaliy mashq maydoni — yetkazib berish yoʻl topish markazi · imtihon jadvali ofisi · logistika tarmogʻini kengaytirish shtabi |

## Tuzilishi

- `index.html`, `NN_*.html`, `practice/index.html` — sahifalar (tashqi kutubxona yoʻq, faqat shrift tashqaridan yuklanadi, brauzer xotirasi ishlatilmaydi)
- `content/` — boblar maʼlumoti, `tools/build.py` — yigʻish (`python3 tools/build.py`)
- `assets/` — umumiy uslub, personajlar, test va duel (`lab.css`, `lab.js`, `sprites.js`), 20 ta rasmli tajriba (`src/g1~g3.js` → `widgets.js`), amaliy mashq maydoni (`practice.js`), bilimlar indeksi va toʻplam (`js/kgx.js`)
- `img/source/` — asl infografika 9 varaq, `img/cover/` — 11 muqova (16-bit piksel art, 1920×1080), `img/scene/` — 9 sahna rasmi (har bobning 1-bosqich oʻxshatish qutisi), `img/og/` — ulashish uchun oldindan koʻrinish (muqovadan kesilgan)
- `docs/IMG_specs.md` — 11 muqova uchun koʻrsatma (16-bit RPG piksel art, oq fon)
- `docs/IMG_prompts.md` — yaratish vositasiga qoʻyiladigan ingliz tilidagi soʻrovlar (11 muqova + 9 tanlangan sahna), soʻrov toʻplami tartibi, saqlash nomlari
- `docs/WORK_NOTES.md` — oʻquvchi tashxisi, asl infografikadagi tuzatishlar, tekshiruv va oʻqitish usullari boʻyicha oʻz-oʻzini baholash (21/21)
- `docs/TEACHER_GUIDE.md` — oʻqituvchi uchun yoʻriqnoma (75 daqiqalik reja, guruh rollari, boblar boʻyicha eslatmalar, baholash mezonlari, dars taklifi)
- `docs/PERSONA_REVIEW.md` — persona tekshiruvi (maʼlumot va kodni endi oʻrganayotgan talaba nuqtai nazaridan) va kiritilgan oʻzgarishlar
- Tekshiruv vositalari: `tools/check.py` (390 va 1280px ekran), `tools/test_duels.py` (sardorlar duel), `tools/test_practice.py` (hisob tekshiruvi + amaliy mashq vazifalari), `tools/test_exercise.py` (mashqlarni baholash), `tools/make_og.py`

## Asl manbadan farqlar

Asl muqovadagi spektr {−2, −1, 0, 0, 1, 3} qiymatlari {−2, −1.17, 0, 0.69, 2.48} bilan, 7-bobdagi «oqim saqlanishi» tenglamasi «sigʻim cheklovi» bilan almashtirildi. Batafsil maʼlumot har bosqichdagi «Asl infografikani koʻrish» qutisida va `docs/WORK_NOTES.md` faylida.

---

Muallif · Ahn Sangsun ([tanishtiruv](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · M-Robo kompaniyasi rahbari
Asl infografika: @eeanimation (siz taqdim etgan). Personaj rasmlari laboratoriya personaj toʻplamidan (adminmrobo/fruitfly-lab-expressions) olingan va ruxsatsiz qayta ishlatilmaydi.

---

<a id="ru"></a>

# Лаборатория теории графов — как видеть связи через точки и линии

Серия пояснений **теории графов** для тех, кто впервые знакомится с данными и кодом. Девять инфографик по теме разбиты на **9 глав** (в каждой два шага, 20–25 минут) и **практический полигон**. В каждой главе сцены консультации, групповой презентации, индивидуального доклада, дискуссии и ролевой игры сначала показывают, где применяется понятие. В основном тексте кода нет — кому интересно, раскройте блок «Смотрим на Python».

- Судья: Доктор · Группа 1 «Вершинная»: капитан Джупан-бот, стажёрка Сия (стажёр 1), помощница Хару, засекреченный X1 · Группа 2 «Рёберная»: капитан Исследователь-дрозофила, стажёрка Моа (стажёр 2), засекреченные X2, X3
- В каждой главе два капитана сражаются в «Дуэли капитанов», а Доктор-судья выносит решение только по результатам вычислений.

**Открыть:** https://adminmrobo.github.io/graph_theory_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Этот цикл доступен на корейском оригинале и на шести иностранных языках.

- Как выбрать: в верхнем меню — список 🌐 Язык или нижний баннер 🌐 в правом углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, вы переходите на соответствующую версию. Если открыт адрес перевода, он открывается сразу.
- Чтобы сразу открыть нужный язык, добавьте к адресу `?lang=en` и т. п.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Оглавление

| Опора | Глава |
|---|---|
| 1 · Основы точек и линий | 01 Основы графов (первая консультация + столбчатая диаграмма степеней) · 02 Способы представления (дуэль: тепловая карта матрицы против визуализации объёма памяти) · 03 Пути и связность (индивидуальный доклад Сии + консультация) |
| 2 · Пути и деревья | 04 Деревья (консультация Моа + индивидуальный доклад X3) · 05 Эйлер и Гамильтон (групповая дискуссия) |
| 3 · Раскрасить и разделить | 06 Планарность и раскраска (дуэль: схема маршрутов против визуализации расписания) · 07 Паросочетание и потоки (ролевая игра + консультация) |
| 4 · Лучший ответ и числа | 08 Кратчайшие пути (индивидуальный доклад Хару) · 09 Спектральная теория графов (консультация + итоговая групповая презентация, углублённая) |
| Упражнения | Упражнения — по 2 вычислительные задачи в каждой главе (18), вводите числа для проверки |
| Финальная глава | Практический полигон — центр доставки · кабинет расписания экзаменов · штаб расширения склада |

## Состав

- `index.html`, `NN_*.html`, `practice/index.html` — страницы (без внешних библиотек, внешний запрос только для шрифта, хранилище браузера не используется)
- `content/` — данные глав, `tools/build.py` — сборка (`python3 tools/build.py`)
- `assets/` — общие стили, персонажи, квизы и дуэли (`lab.css`, `lab.js`, `sprites.js`), 20 опытов с рисунками (`src/g1~g3.js` → `widgets.js`), практический полигон (`practice.js`), указатель знаний и набор (`js/kgx.js`)
- `img/source/` — 9 исходных инфографик, `img/cover/` — 11 обложек (пиксель-арт 16-бит, 1920×1080), `img/scene/` — 9 сценических иллюстраций (блок аналогии в шаге 1 каждой главы), `img/og/` — превью для шеринга (вырезано из обложек)
- `docs/IMG_specs.md` — описания 11 обложек (16-бит RPG пиксель-арт, белый фон)
- `docs/IMG_prompts.md` — английские промпты для генераторов (11 обложек + выбранные 9 сцен), порядок запросов, имена файлов
- `docs/WORK_NOTES.md` — диагноз читателя, исправления исходных данных, проверки, самооценка педагогики (21/21)
- `docs/TEACHER_GUIDE.md` — руководство для преподавателя (план на 75 минут, роли в группах, заметки по главам, критерии оценки, предложения по темпу)
- `docs/PERSONA_REVIEW.md` — проверка персонажем (ориентация на студента, впервые изучающего данные и код) и внесённые изменения
- Инструменты проверки: `tools/check.py` (экраны 390 и 1280 px), `tools/test_duels.py` (дуэли капитанов), `tools/test_practice.py` (проверка вычислений + миссии полигона), `tools/test_exercise.py` (проверка упражнений), `tools/make_og.py`

## Отличия от исходного материала

Спектр {−2, −1, 0, 0, 1, 3} из исходной обложки заменён на {−2, −1.17, 0, 0.69, 2.48}, а формула «сохранения потока» в главе 7 — на «ограничение пропускной способности». Подробнее — в блоках «Исходная инфографика» каждого шага и в `docs/WORK_NOTES.md`.

---

Автор · Ан Сансун ([о себе](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · генеральный директор M-Robo
Исходная инфографика: @eeanimation (предоставлена пользователем). Изображения персонажей взяты из набора персонажей лаборатории (adminmrobo/fruitfly-lab-expressions) и без разрешения повторно использоваться не могут.

---

<a id="vi"></a>

# Phòng thí nghiệm lý thuyết đồ thị — Cách nhìn quan hệ bằng điểm và cạnh

Loạt bài giải thích **lý thuyết đồ thị** dành cho người mới học dữ liệu và lập trình. Chín chủ đề trong infographic được trình bày thành **9 chương** (mỗi chương 2 bước, khoảng 20–25 phút) và **sân luyện thực chiến**. Mỗi chương mở đầu bằng tình huống tư vấn, thuyết trình trực quan hóa dữ liệu, thuyết trình cá nhân, tranh luận hay đóng vai để thấy khái niệm dùng ở đâu. Phần chính không có mã nguồn; ai muốn xem thì mở hộp "Xem bằng mã Python".

- Giám khảo: Tiến sĩ · Nhóm 1 "Nhóm đỉnh": đội trưởng Chủ bàn tính, thực tập sinh Sia (thực tập 1), trợ lý Haru, X1 bí mật · Nhóm 2 "Nhóm nối cạnh": đội trưởng Nhà nghiên cứu Ruồi giấm, thực tập sinh Moa (thực tập 2), X2 và X3 bí mật
- Ở mỗi chương, hai đội trưởng đấu với nhau trong "Đối đầu đội trưởng", và Tiến sĩ chỉ chấm điểm dựa trên kết quả tính toán.

**Xem ngay:** https://adminmrobo.github.io/graph_theory_lab/index.vi.html (bật GitHub Pages để mở)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn sẽ được ghi nhớ trên trình duyệt.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì trang sẽ chuyển sang bản ngôn ngữ đó. Nếu bạn vào bằng địa chỉ bản dịch thì trang sẽ mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tên tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/graph_theory_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Trụ cột | Chương |
|---|---|
| 1 · Nền tảng điểm và cạnh | 01 Nhập môn đồ thị (tư vấn đầu tiên + thuyết trình biểu đồ bậc) · 02 Cách biểu diễn đồ thị (đấu trực quan hóa bản đồ nhiệt ma trận vs dung lượng lưu trữ) · 03 Đường đi và liên thông (thuyết trình cá nhân của Sia + tư vấn) |
| 2 · Đường đi và cây | 04 Cây (tư vấn của Moa + thuyết trình cá nhân của X3) · 05 Euler và Hamilton (tranh luận theo nhóm) |
| 3 · Vẽ không cắt và chia nhóm | 06 Tính phẳng và tô màu (đấu trực quan hóa sơ đồ tuyến và thời khóa biểu) · 07 Ghép cặp và luồng (đóng vai + tư vấn) |
| 4 · Lời giải tối ưu và nhìn bằng số | 08 Đường đi ngắn nhất (thuyết trình cá nhân của Haru) · 09 Lý thuyết phổ đồ thị (tư vấn + thuyết trình tốt nghiệp theo nhóm, nâng cao) |
| Luyện tập | Bài tập — mỗi chương 2 bài tính (18 bài), nhập số để chấm điểm |
| Chương cuối | Sân luyện thực chiến — Trung tâm tìm đường giao hàng · Văn phòng thời khóa biểu thi · Trụ sở mở rộng logistics |

## Cấu trúc

- `index.html`, `NN_*.html`, `practice/index.html` — các trang (không dùng thư viện bên ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `content/` — dữ liệu nội dung từng chương, `tools/build.py` — lắp ráp (`python3 tools/build.py`)
- `assets/` — kiểu dáng, nhân vật, quiz, đấu dùng chung (`lab.css`, `lab.js`, `sprites.js`), 20 thí nghiệm hình ảnh (`src/g1~g3.js` → `widgets.js`), sân luyện thực chiến (`practice.js`), chỉ mục tri thức và gói dữ liệu (`js/kgx.js`)
- `img/source/` — 9 infographic gốc, `img/cover/` — 11 ảnh bìa (pixel art 16-bit, 1920×1080), `img/scene/` — 9 ảnh tình huống (hộp ví von ở bước 1 mỗi chương), `img/og/` — ảnh xem trước khi chia sẻ (cắt từ ảnh bìa)
- `docs/IMG_specs.md` — mô tả 11 ảnh bìa (pixel art RPG 16-bit, nền trắng)
- `docs/IMG_prompts.md` — prompt tiếng Anh để dán vào công cụ tạo ảnh (11 ảnh bìa + 9 ảnh tình huống tùy chọn), thứ tự yêu cầu, tên tệp lưu
- `docs/WORK_NOTES.md` — chân dung người đọc, chỉnh sửa infographic gốc, kiểm tra lại tính toán, tự chấm phương pháp giảng dạy (21/21)
- `docs/TEACHER_GUIDE.md` — hướng dẫn cho người giảng (lịch 75 phút, phân vai nhóm, ghi chú từng chương, tiêu chí đánh giá, gợi ý tiến độ)
- `docs/PERSONA_REVIEW.md` — rà soát theo chân dung (lấy học sinh mới học dữ liệu và lập trình làm trung tâm) và nội dung đã sửa
- Công cụ kiểm tra: `tools/check.py` (màn hình 390·1280px), `tools/test_duels.py` (đấu đội trưởng), `tools/test_practice.py` (kiểm tra tính toán + nhiệm vụ sân luyện thực chiến), `tools/test_exercise.py` (chấm bài tập), `tools/make_og.py`

## Chỗ khác với bản gốc

Giá trị phổ {−2, −1, 0, 0, 1, 3} trong infographic gốc được đổi thành {−2, −1.17, 0, 0.69, 2.48}, và công thức "bảo toàn luồng" ở chương 7 được viết lại thành "giới hạn sức chứa". Chi tiết xem trong hộp "Xem infographic gốc" của từng bước và `docs/WORK_NOTES.md`.

---

Biên soạn · Ahn Sangsun ([giới thiệu](https://adminmrobo.github.io/who_am_i/who_am_i.html)) · Giám đốc điều hành M-Robo
Infographic gốc: @eeanimation (do người dùng cung cấp). Hình nhân vật dùng bộ nhân vật của phòng nghiên cứu (adminmrobo/fruitfly-lab-expressions), không được tái sử dụng khi chưa có sự cho phép.
