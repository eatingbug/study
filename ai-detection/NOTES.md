# Notes

## 시작 (2026-12-01)

사용자 답변 (첫 세션 인터뷰):

- 결과 용도: **교사에게 보여 주는 참고 신호**. 최종 판단은 교사.
- 글쓴이: **영어가 모국어가 아닌 학생**. 초등 + 중고등.
- 목표: **오픈소스 탐지기를 우리 데이터로 평가해 도입**.
- ML 경험: **거의 없음**. LLM API 기반 개발이 주력.

## 사용자 선호 (`../ai` 워크스페이스에서 승계)

- 한국어 본문 + 전문용어 영어 병기.
- 레슨은 짧게. 한 세션에 하나의 손에 잡히는 성과.
- 퀴즈 보기는 글자 수를 맞춘다.
- 설명보다 도출. 값을 직접 계산하게 한다.
- 레슨과 레퍼런스를 나란히 띄워 놓고 읽는다. 표는 `.scroll-x`로 감싼다.
- 각 레슨은 끝에 글감을 남긴다.
- 문체 규칙은 [docs/writing-style.md](../docs/writing-style.md). 배포 전에 `tools/style-check.py`를 돌린다.

## 기존 사내 모델: ai_anticheat (2026-12-02 확인)

[nesto-ai/ai_anticheat](https://github.com/nesto-ai/ai_anticheat) — 공개 저장소. 사용자 조직의 것.
"초~중등 학생 vs AI 글쓰기로 AI 활용했을 확율을 판단하는 모델". 우리 미션과 대상이 같다.

- 갈래: **지도학습 분류기**. 제로샷이 아니다. 문체 feature 26개 → MLP `26 → 64 → 32 → 1`.
- "Bayesian"은 **가중치 posterior**(변분 BNN, MC 30회 sampling)를 뜻한다. 기저율 베이즈가 아니다.
- 퍼플렉서티는 `Flow spikes` family 8개로 흡수돼 있다 (사람 글로 fit한 LM의 surprisal).
- 집계값: human 224,406 / AI 5,200 (AI 2.265%), train 206,645 / valid 22,961, 90:10 무작위 분할, test 없음.
  ROC-AUC 0.9842, PR-AUC 0.8862, F1 0.8352 (threshold 0.5).
- AI source: `codex`, `claude`, `human_like_ai`, `proofread_ai`.
- 모델 카드가 이미 밝힌 것: calibration 안 됨, 독립 test 없음, proxy 학습 위험, 보조 신호 용도.

**우리가 찾은 빈칸** — EFL·학년별 FPR 분할이 평가 절차에 없다. `proofread_ai`를 AI로 라벨한 것은
정책 결정이다. `predict_text`가 MC 분산을 버린다.

F1과 validation 구성으로 역산한 Λ+는 recall 가정에 따라 126~298 (내 추론, 모델 카드에 FPR 없음).
95% 기준 · 사용률 10%에서 필요한 Λ+는 171.

## 로드맵 (초안 — 학습기록에 따라 바뀐다)

1. **0001 점수와 문턱** — 탐지기는 점수 하나와 문턱 하나다. FPR·TPR, 그리고 EFL 거짓 양성.
2. **0002 탐지기 지도** — 제로샷(퍼플렉서티·Binoculars·Fast-DetectGPT) / 지도학습 분류기(RoBERTa) / 상용 API. 무엇이 무엇을 필요로 하는가.
3. **0003 EFL에 맞는 방법 고르기** (2026-12-02 변경) — 사용자 요청. ai_anticheat가 기존 방식이므로,
   ESL·EFL 대상에 어느 갈래가 맞는지 비교한다. 축은 "사람 쪽 기준 분포를 누가 정하는가".
4. **0004 첫 실행** — 노트북에서 작은 언어 모델로 영어 문장의 퍼플렉서티를 직접 뽑는다 (HuggingFace transformers).
5. **0005 Binoculars 돌리기** — 합성 예시 글 몇 개로 점수 분포를 본다. GPU·비용 판단.
6. **0006 평가셋 설계** — 우리 학생 글 + AI 글 + "AI로 다듬은 글". 라벨은 어떻게 확보하나. ArguGPT·RAID의 설계를 빌린다.
7. **0007 낮은 FPR에서 재기** — ROC, TPR@FPR=1%, 학년별로 쪼개기. 문턱 정하기.
8. **0008 회피 공격** — 다시 쓰기(paraphrase), 문법 교정 도구. 탐지기가 어디서 무너지는가.
9. **0009 교사 화면** — 점수를 어떻게 보여 주나. 상용 도구의 선례(Turnitin의 20% 미만 별표).

## 공개 범위

`ai-detection/assets/style.css`, `quiz.js` 는 `ai/assets/` 에서 복사했다. 이 워크스페이스 전용 컴포넌트는 `threshold-sim.js`.
