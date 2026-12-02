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
- [Binoculars README](https://github.com/ahans30/Binoculars)
  BSD-3-Clause. 문턱은 Falcon-7B / Falcon-7B-Instruct 쌍으로 정함. "academic purposes only", "should not be considered as a consumer product", 사람 감독 없이 쓰지 말 것. 논문 5.2절에 EssayForum ESL 에세이 실험(원본·교정본 모두 99.67%). Use for: 도입 판단의 저자 경고, EFL 1차 근거.
- [Model card: openai-community/roberta-base-openai-detector](https://huggingface.co/openai-community/roberta-base-openai-detector)
  GPT-2 1.5B 출력으로 미세조정한 RoBERTa-base. MIT. 카드는 Hugging Face 팀이 씀. ChatGPT 글에 쓰지 말 것, 부정행위 고발("undergraduates")에 쓰지 말 것. Use for: 지도학습 분류기의 한계 사례.

#### L2·EFL에서 갈래를 비교한 자료
- [Paper: Park, Jeong & Kim (2026), "Style as a Confound: False Positives in AI Detection of Non-Native Academic Writing", EMNLP 2026 Industry](https://aclanthology.org/2026.emnlp-industry.109/) · [preprint](https://arxiv.org/abs/2608.26710)
  **지금 가장 좋은 자료.** 동료 심사. 중앙대 연구진. 교정 서비스 문서 쌍 135,389건(2018~2025), 비원어민 원고 → 원어민 교정본. 글쓴이·내용 고정, 문체만 변함. 탐지기 13개 FPR 0.0~100.0%. Table 3 (2018~2022): 토큰 통계 Log-rank 100.0 / GLTR 99.9, 우도비 **Binoculars 0.0** / BiScope 0.6 / Fast-DetectGPT 25.2, 분류기 **RoBERTa 93.1** / RADAR 88.3 / MAGE 16.7. **조건 셋: (1) 탐지기 13개를 모두 문턱 0.5에서 잘랐다 — 권장 문턱 아님, (2) AUROC 미보고라 문턱 무관 비교가 없음, (3) 어느 갈래가 본질적으로 낫다고 주장하지 않음.** 저자들도 "문턱 규약과 함께 해석하라"고 적었다. 절대 FPR을 그대로 인용하면 안 된다.
  **문턱과 무관하게 남는 것**: 사람 글을 교정만 해도 AI 점수가 움직였고, 같은 교정에 올린 탐지기와 내린 탐지기가 갈렸다. 짝 비교라 방향이 남는다. 이것이 제목의 "Style as a Confound"다.
  모두 off-the-shelf이며 L2 재학습 없음. 대상은 성인 학술 원고. ⚠️ 공저자 1명이 데이터 제공 교정 업체(Wordvice) 소속. Use for: 갈래별 L2 위험, Binoculars 기준선 근거.
- [Preprint: Schaller et al. (2026), "Detecting AI-Authored Text in Authentic Student Writing: Evidence from PISA 2025"](https://arxiv.org/abs/2611.12487)
  우리 대상에 가장 가까운 연구. 독일 중등 15세 EFL 학생 2,429명, 에세이 3,303편. **키 입력·붙여넣기 로그로 정답을 확보**했다. 라벨 설계를 빌릴 것. 저자들도 단독 근거·개인 처분에 쓰지 말라고 권고. 프리프린트. Use for: 평가셋 라벨 확보 방법, 중등 연령대 근거.
- [Paper: Al Ali, Helcl & Libovický (2026), EACL 2026 SRW](https://aclanthology.org/2026.eacl-srw.20.pdf)
  반대 방향 증거. **체코어** 비원어민 글에서는 퍼플렉서티가 더 낮지 않았고 갈래 3종에서 체계적 편향을 찾지 못했다. 영어가 아니므로 우리에게 그대로 옮겨지지 않는다. Use for: 2023년 편향 결과를 법칙으로 읽지 않기.
- [Paper: Li & Wan (2025), "Who Writes What", ACL 2025](https://aclanthology.org/2025.acl-long.1292/)
  ICNALE를 사람 글로 쓴 동료 심사 연구. CEFR 수준과 언어 환경이 탐지 정확도에 영향. 단 결과 변수는 **FPR 5% 고정에서의 AI측 정확도**이지 집단별 FPR이 아니다. Table 5(naive threshold FPR): GLTR 100%, LLMDet 97.9%, Fast-DetectGPT 47.3%, Binoculars 0.07%. Use for: 문턱을 안 정하면 벌어지는 일.

### 기준 분포를 바꾸는 쪽
- [Tech report: Emi & Spero (2024), "Technical Report on the Pangram AI-Generated Text Classifier"](https://arxiv.org/abs/2402.14873)
  **벤더 문서다** (Pangram Labs). 그대로 믿지 않는다. 쓸 것은 방법이다. hard negative mining (Algorithm 1): 학습 → 사람 글에서 거짓 양성 수집 → 그 글의 AI 판본 생성 → 재학습. holdout 거짓 양성 100~1,000배 감소 주장. 후속 [Pangram 4 보고서](https://arxiv.org/abs/2607.27183) §5.7: ELLIPSE 3,899편 0.000%, ICNALE 5,593편 0.000%, TOEFL 89편 0.000%. [GPTZero 보고서](https://arxiv.org/abs/2602.13042) §5.4도 학습자 말뭉치 5종에서 0.00%. 저자도 단독 근거로 쓰지 말라고 적음.
  ⚠️ **인과는 증명되지 않았다.** 독립 재현이 없고, 두 업체가 같은 공개 말뭉치를 쓰며(학습 오염 가능), L2 자료를 빼면 FPR이 오르는지 보인 ablation이 없다. Use for: EFL FPR을 낮추는 기법, 우리 음성 표본 설계. 주장이 아니라 방법을 빌린다.
- [Working paper: Jabarian & Imas (2025), "Artificial Writing and Automated Detection", BFI WP 2025-116](https://bfi.uchicago.edu/wp-content/uploads/2025/09/BFI_WP_2025-116.pdf)
  Pangram의 유일한 독립 검증. 시카고 부스. 동료 심사 전. 이해관계 없음을 명시. 사람 글 1,992편 — 뉴스·블로그·이력서·Yelp·아마존 리뷰·고전 소설. **L2 글은 한 편도 없다.** Pangram 최악 FPR 0.75%(아마존 리뷰 0.50%, 식당 리뷰 0.75%), RoBERTa는 30~78%. Use for: "독립 검증됨"이라는 말의 범위를 좁히기.

## 베이즈·판정 층
- [Preprint: Khan (2026), "The Base-Rate Trap in Generative AI Text Detection"](https://doi.org/10.21203/rs.3.rs-10547782/v1)
  **Research Square 프리프린트, 동료 심사 전이다.** 숫자는 신호탐지이론 모형의 시뮬레이션이지 실측이 아니다. Proposition 1: Λ+req = (τ/(1−τ))·((1−π)/π). τ=0.95에서 171(π=10%), 361(5%), 931(2%). AUC 0.95 탐지기도 95% 기준에서 TPR 최대 26.3%. 원어민 FPR 5% 문턱에서 비원어민 오플래그 83.3%(Liang 보정값), 격차 16.7배. Use for: 도입 판단 기준, 교사 화면 정책 문구.
- [Paper: Chakraborty et al. (2023), "On the Possibilities of AI-Generated Text Detection"](https://arxiv.org/abs/2304.04736)
  AI 글이 사람 글에 가까워질수록 탐지에 필요한 표본 수가 는다. 사람 글과 기계 글 분포가 지지집합 전체에서 구분 불가능한 경우를 빼면 탐지는 가능하다. Use for: 글 길이와 탐지 난도의 관계, 이론적 하한.

## 평가·벤치마크
- [Paper: Dugan et al. (2024), "RAID" (ACL 2024)](https://arxiv.org/abs/2405.07940) · [code](https://github.com/liamdugan/raid) · [leaderboard](https://raid-bench.xyz/leaderboard)
  600만 개 이상 생성물, 생성 모델 11개, 공격 11종. **고정 FPR(5%)에서의 정확도**로 순위를 매긴다. Use for: 평가 지표 선택, 회피 공격 목록.
  탐지기 12개를 neural / metric-based / commercial로 나눔. Finding 5: RoBERTa GPT2는 GPT2 글 95%+, 다른 모델 글은 60%를 거의 못 넘음. Table 6: Binoculars 79.6 → 동의어 공격 43.5. Use for: 탐지기 갈래별 약점.
- [Paper: Liu et al. (2023), "ArguGPT"](https://arxiv.org/abs/2304.07666) · [code/data](https://github.com/huhailinguist/ArguGPT)
  EFL 논증 에세이(수업 과제·TOEFL·GRE) 대 GPT 에세이 4,038편. 교사 식별 정확도 61% → 67%. RoBERTa 미세조정 90% 이상. Use for: 우리 문제와 가장 가까운 공개 데이터, 평가셋 설계.

### 상용 도구의 공개 주장 (벤더 자료이므로 그대로 믿지 않는다)
- [Turnitin AI writing detection 도움말](https://help.turnitin.com/ai-writing-detection.htm)
  문서 단위 거짓 양성 1% 미만(AI 20% 이상 문서 기준), 1~19%는 별표 처리. Use for: 교사 화면 설계의 선례.
- [OpenAI AI classifier 종료 공지](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/)
  2023-07-20 "low rate of accuracy"로 중단. Use for: 이 문제가 어렵다는 1차 근거.

## Wisdom (Communities)
- [RAID leaderboard](https://raid-bench.xyz/leaderboard) / [GitHub](https://github.com/liamdugan/raid) — 기본 정렬은 **TPR@FPR=5%**, 대안은 TPR@FPR=1%와 AUROC. 공격 없음 기준 Binoculars 79.0 / AUROC 0.844(불완전 제출이라 메인 집계에서 제외됨). Pangram은 제출된 적이 없다. ⚠️ 상위권은 업체가 공개 평가셋에 직접 제출한 결과이고, 5% FPR을 맞춘 사람 글 영역 8종에 **학습자 글이 없다**.
- [Kaggle: LLM - Detect AI Generated Text 대회 토론](https://www.kaggle.com/competitions/llm-detect-ai-generated-text/discussion) — 학생 에세이 탐지 실전 기록. 상위 해법 글이 남아 있다 (미검증: 데이터 출처·라이선스는 대회 Data 페이지에서 확인할 것).
- HuggingFace Forums — 모델 실행 문제.

## Gaps
- **한국 EFL 초등생 글**에서 잰 탐지기 성능 자료를 아직 못 찾았다. 공개 L2 자료는 모두 우리보다 나이가 많다.
  TOEFL·ICNALE·WECCL은 성인, ELLIPSE가 미국 8~12학년으로 가장 가깝다.
- 문법 교정 도구(Grammarly 등)로 다듬은 글을 어떻게 라벨할지 다룬 고신뢰 자료가 없다.
- 탐지 결과를 교사에게 보여 줄 때의 UX·정책 연구.
- Pangram·GPTZero의 L2 수치를 독립적으로 재현한 자료. 없다. 유일한 독립 검증(BFI WP)에는 L2 글이 없다.
- ELLIPSE·ICNALE를 사람 글로 써서 탐지기를 평가한 **독립** 연구. 벤더 보고서뿐이다.
- "L2 글을 학습에 넣으면 L2 FPR이 내려간다"를 직접 보인 동료 심사 연구. ablation이 없다.
- Pangram이 주장하는 "University of Maryland 제3자 검증". 출처를 찾지 못했다. 인용하지 않는다.
- 사내 `ai_anticheat`의 음성 표본 224,406편 중 한국 초·중등 EFL 글의 비중. 모델 카드에 없다.
