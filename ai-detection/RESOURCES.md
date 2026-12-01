# AI 작문 탐지 Resources

## Knowledge

### 위험: 비원어민 거짓 양성
- [Paper: Liang et al. (2023), "GPT detectors are biased against non-native English writers", *Patterns*](https://arxiv.org/abs/2304.02819)
  미션의 출발점. 탐지기 7개, TOEFL 에세이 91편의 평균 거짓 양성 61.22%. 97.80%가 탐지기 하나 이상에서 깃발. 원인을 낮은 퍼플렉서티로 설명. Use for: EFL 위험, 퍼플렉서티 직관, 평가셋 설계의 반례.
- [Paper: Weber-Wulff et al. (2023), "Testing of Detection Tools for AI-Generated Text", *Int. J. for Educational Integrity*](https://arxiv.org/abs/2306.15666)
  교육 현장 관점. 도구 14개(Turnitin 포함)가 "neither accurate nor reliable". 다시 쓰기로 성능이 크게 떨어진다. Use for: 상용 도구 주장 검증, 교사 화면 문구.

### 탐지 방법
- [Paper: Hans et al. (2024), "Spotting LLMs With Binoculars"](https://arxiv.org/abs/2401.12070) · [code](https://github.com/ahans30/Binoculars)
  제로샷. 퍼플렉서티 ÷ 교차 퍼플렉서티. Falcon-7B 쌍. FPR 0.01%에서 90% 이상 탐지 보고. "capybara problem" 설명이 좋다. Use for: 오픈소스 1순위 후보, 퍼플렉서티의 한계.
- [Paper: Bao et al. (2024), "Fast-DetectGPT" (ICLR 2024)](https://arxiv.org/abs/2310.05130) · [code](https://github.com/baoguangsheng/fast-detect-gpt)
  제로샷. 조건부 확률 곡률. DetectGPT보다 약 340배 빠름. Use for: 오픈소스 2순위 후보.

### 평가·벤치마크
- [Paper: Dugan et al. (2024), "RAID" (ACL 2024)](https://arxiv.org/abs/2405.07940) · [code](https://github.com/liamdugan/raid) · [leaderboard](https://raid-bench.xyz/leaderboard)
  600만 개 이상 생성물, 생성 모델 11개, 공격 11종. **고정 FPR(5%)에서의 정확도**로 순위를 매긴다. Use for: 평가 지표 선택, 회피 공격 목록.
- [Paper: Liu et al. (2023), "ArguGPT"](https://arxiv.org/abs/2304.07666) · [code/data](https://github.com/huhailinguist/ArguGPT)
  EFL 논증 에세이(수업 과제·TOEFL·GRE) 대 GPT 에세이 4,038편. 교사 식별 정확도 61% → 67%. RoBERTa 미세조정 90% 이상. Use for: 우리 문제와 가장 가까운 공개 데이터, 평가셋 설계.

### 상용 도구의 공개 주장 (벤더 자료이므로 그대로 믿지 않는다)
- [Turnitin AI writing detection 도움말](https://help.turnitin.com/ai-writing-detection.htm)
  문서 단위 거짓 양성 1% 미만(AI 20% 이상 문서 기준), 1~19%는 별표 처리. Use for: 교사 화면 설계의 선례.
- [OpenAI AI classifier 종료 공지](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/)
  2023-07-20 "low rate of accuracy"로 중단. Use for: 이 문제가 어렵다는 1차 근거.

## Wisdom (Communities)
- [RAID leaderboard / GitHub issues](https://github.com/liamdugan/raid) — 탐지기 비교를 공개 기준으로 맞춰 볼 수 있다.
- [Kaggle: LLM - Detect AI Generated Text 대회 토론](https://www.kaggle.com/competitions/llm-detect-ai-generated-text/discussion) — 학생 에세이 탐지 실전 기록. 상위 해법 글이 남아 있다 (미검증: 데이터 출처·라이선스는 대회 Data 페이지에서 확인할 것).
- HuggingFace Forums — 모델 실행 문제.

## Gaps
- **한국 EFL 초등생 글**에서 잰 탐지기 성능 자료를 아직 못 찾았다. ArguGPT는 중국 대학생 중심.
- 문법 교정 도구(Grammarly 등)로 다듬은 글을 어떻게 라벨할지 다룬 고신뢰 자료가 없다.
- 탐지 결과를 교사에게 보여 줄 때의 UX·정책 연구.
