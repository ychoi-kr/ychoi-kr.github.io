const resumeData = {
    profile: {
        name: "최용 (Yong Choi)",
        title: "Software Consultant & Technical Publisher",
        email: "ychoi_kr@naver.com",
        homepage: "https://ychoi.kr/",
        linkedin: "https://www.linkedin.com/in/ychoi-kr/",
        location: "Seoul, Korea",
        summary: `IT 업계에서 약 30년의 경력을 보유한 소프트웨어 컨설턴트이자 기술 전문 출판인(저자, 번역가, 리뷰어)입니다. 현재는 LLM, AI 에이전트, 드론/로봇 융합 분야에 특화된 AI 애플리케이션 개발에 깊이 집중하고 있습니다.
        
LLM API 개발, 랭체인(LangChain), 머신러닝에 관한 다수의 책을 집필하고 번역함으로써 복잡한 기술을 습득하는 능력을 입증했습니다. 저의 실무 능력은 LLM 기반 도구 개발, AI 통합(예: Claude Skills, MCP 서버), 자동화 스크립트 작성 등 직접 수행한 개인 프로젝트를 통해 주로 다져졌습니다.

이러한 응용 능력은 대학 수준의 AI 경진대회에서도 공식적으로 인정받았습니다. 현재 드론·로봇융합학과 학사 과정을 통해 이러한 전문성을 더욱 공고히 하고 있습니다.`
    },
    education: [
        {
            school: "서울사이버대학교",
            degree: "드론·로봇융합학과 학사",
            period: "2023년 3월 – 현재 (2026년 2월 졸업 예정)",
            note: "3년 조기 졸업 예정"
        },
        {
            school: "한국방송통신대학교",
            degree: "컴퓨터과학과 학사",
            period: "1999년 3월 – 2004년 2월"
        }
    ],
    experience: [
        {
            role: "Technical Reviewer & Proofreader",
            company: "Freelance",
            period: "2020–Present",
            description: "Reviewed and proofread technical books on IT and software development."
        },
        {
            role: "Technical Translator",
            company: "Freelance",
            period: "2018–Present",
            description: "Translated technical books on data science, AI/machine learning, and web security."
        },
        {
            role: "Software Consultant",
            company: "AM&C Inc.",
            period: "2007–2016",
            description: "Specialized in Workload Automation using BMC Control-M. Participated in SI projects as developer and PL."
        },
        {
            role: "IT System Operator",
            company: "KB Kookmin Bank (Outsourced)",
            period: "2001–2007",
            description: "Operated IBM mainframes, Unix, and Windows servers. Managed batch jobs and system operations."
        },
        {
            role: "Aircraft Maintenance Technician",
            company: "Republic of Korea Air Force",
            period: "1996–2000",
            description: "Performed field maintenance and structural repairs on KF-16C/D fighter jets."
        }
    ],
    projects: [
        {
            name: "OpenAI plug-in for OmegaT",
            description: "A plug-in that enables machine translation using the OpenAI API in OmegaT.",
            stack: "Java"
        },
        {
            name: "askwikibook",
            description: "A chatbot that helps you find Wikibooks book information.",
            stack: "Python, Flask, OpenAI API"
        },
        {
            name: "GuelCheck",
            description: "Web application for spelling and sentence checking tailored for writing professionals.",
            stack: "Python, Flask"
        },
        {
            name: "ko-editor",
            description: "Command-line toolkit to enhance proofreading and editing workflow.",
            stack: "Python"
        },
        {
            name: "Guitar Tuner",
            description: "6-string guitar tuner using Web Audio API.",
            stack: "Web Audio API, JavaScript, HTML5"
        },
        {
            name: "wikidocs-mcp",
            description: "MCP server for reading, editing, and managing Wikidocs books and blogs.",
            stack: "Python, MCP"
        },
        {
            name: "xlsm-llm",
            description: "Excel VBA functions for interacting with local and cloud-based LLMs.",
            stack: "VBA, Excel"
        },
        {
            name: "piface-tello",
            description: "Control DJI Tello EDU drone using Raspberry Pi and PiFace CAD.",
            stack: "Python, Raspberry Pi"
        },
        {
            name: "navercafe",
            description: "Python library for data collection and processing to analyze Naver Cafe posts.",
            stack: "Python, Pandas"
        }
    ],
    gpts: [
        {
            name: "Book Creator Guide",
            description: "A GPT that assists in the book creation process. Selected as a 'Top Picks' in Week 10 of 2024."
        },
        {
            name: "Translation Refiner",
            description: "A GPT that refines unnatural Korean translations into fluent sentences."
        }
    ],
    books: {
        authored: [
            "OpenAI, 구글 Gemini, 업스테이지 Solar API를 활용한 실전 LLM 앱 개발 (위키북스, 2025.01)",
            "Hello IT 파이썬을 제대로 활용해보려고 해 (패스트캠퍼스, 2022.12)",
            "예제 중심의 Python 3 (인피니티북스, 2014.02)",
            "예제 중심의 Python 파이썬 (인피니티북스, 2011.11)",
            "왕초보를 위한 Python 파이썬 Ver 2.2 (사이버출판사, 2002.04)"
        ],
        translated: [
            "랭체인과 랭그래프로 구현하는 RAG・AI 에이전트 실전 입문 (위키북스, 2025.06)",
            "머신러닝 엔지니어링 with 파이썬 (위키북스, 2025.04)",
            "실전! LLM을 활용한 생성형 AI 애플리케이션 개발 (위키북스, 2024.11)",
            "챗GPT와 랭체인을 활용한 LLM 기반 AI 앱 개발 (위키북스, 2024.06)",
            "OpenAI API와 파이썬으로 나만의 챗GPT 만들기 (위키북스, 2024.04)",
            "랭체인 완벽 입문 (위키북스, 2024.02)",
            "실전! 컴퓨터비전을 위한 머신러닝 (위키북스, 2023.07)",
            "파이썬 데이터 클리닝 쿡북 (위키북스, 2021.11)",
            "웹 애플리케이션 보안 (한빛미디어, 2021.02)",
            "침투 본능, 해커의 기술 (위키북스, 2020.05)",
            "블록체인으로 구현하는 사이버 보안 (위키북스, 2018.11)",
            "솔리디티 프로그래밍 에센셜 (위키북스, 2018.08)",
            "익스플로링 라즈베리 파이 (위키북스, 2018.04)",
            "파이썬으로 배우는 데이터 과학 입문과 실습 (위키북스, 2018.02)"
        ],
        reviewed: [
            "실전! 프로젝트로 배우는 딥러닝 컴퓨터비전 (위키북스, 2025.08)",
            "생성형 AI 인 액션 (위키북스, 2025.08)",
            "AI 에이전트 인 액션 (위키북스, 2025.07)",
            "한 권으로 끝내는 실전 LLM 파인튜닝 (위키북스, 2024.12)",
            "딥러닝 프로젝트를 위한 허깅페이스 실전 가이드 (위키북스, 2024.09)",
            "실전! 러스트로 배우는 리눅스 커널 프로그래밍 (위키북스, 2024.02)",
            "파이썬 텍스트 마이닝 바이블 1, 2 (위키북스, 2023.11)",
            "파이토치 트랜스포머를 활용한 자연어 처리와 컴퓨터비전 심층학습 (위키북스, 2023.10)",
            "타입스크립트, 리액트, Next.js로 배우는 실전 웹 애플리케이션 개발 (위키북스, 2023.10)",
            "문제 해결을 위한 알고리즘 with 수학 (위키북스, 2023.09)",
            "GPT-4, ChatGPT, 라마인덱스, 랭체인을 활용한 인공지능 프로그래밍 (위키북스, 2023.09)",
            "그림과 작동 원리로 쉽게 이해하는 서버의 기초 (위키북스, 2023.04)",
            "그림과 작동 원리로 쉽게 이해하는 웹의 기초 (위키북스, 2023.04)",
            "파이썬 데이터 사이언스 핸드북 (개정판) (위키북스, 2023.03)",
            "모던 웹을 위한 마이크로 프런트엔드 (위키북스, 2023.03)",
            "프로가 되기 위한 타입스크립트 프로그래밍 입문 (위키북스, 2023.03)",
            "파이썬 텍스트 마이닝 완벽 가이드 (개정판) (위키북스, 2023.02)",
            "데이터 분석가가 반드시 알아야 할 모든 것 (위키북스, 2023.01)",
            "만들면서 배우는 러스트 프로그래밍 (위키북스, 2023.01)",
            "모두를 위한 메타러닝 (위키북스, 2022.10)",
            "차근차근 실습하며 배우는 파이토치 딥러닝 프로그래밍 (위키북스, 2022.08)",
            "솔리디티 프로그래밍 완벽 가이드 (위키북스, 2022.08)",
            "파이썬 머신러닝 완벽 가이드 (개정2판) (위키북스, 2022.04)",
            "파이썬을 이용한 딥러닝/강화학습 주식투자 (개정2판) (위키북스, 2022.03)",
            "텐서플로 2와 머신러닝으로 시작하는 자연어 처리 (개정2판) (위키북스, 2022.03)",
            "파이썬 텍스트 마이닝 완벽 가이드 (위키북스, 2022.02)",
            "실전! 파이토치 딥러닝 프로젝트 (위키북스, 2022.02)",
            "생활코딩! 머신러닝 with 파이썬 텐서플로 (실습편) (위키북스, 2021.12)",
            "머신러닝 시스템 디자인 패턴 (위키북스, 2021.11)",
            "수학으로 풀어보는 강화학습 원리와 알고리즘 (개정판) (위키북스, 2021.09)",
            "데이터 해석학 입문 (위키북스, 2021.08)",
            "생활코딩! 머신러닝 이론편/실습편 (위키북스, 2021.07)",
            "돈 되는 파이썬 인공지능 프로그래밍 (위키북스, 2021.06)",
            "강화학습/심층강화학습 특강 (위키북스, 2021.06)",
            "C#과 파이썬을 활용한 OpenCV 4 프로그래밍 (개정판) (위키북스, 2021.04)",
            "마스터링 리버스 엔지니어링 (위키북스, 2021.04)",
            "일잘러의 노션 100% 활용법 (위키북스, 2021.03)",
            "AI 시대, 우리 아이 교육은? (위키북스, 2021.03)",
            "세상을 여는 컴퓨터 이야기 (인피니티북스, 2021.02)",
            "데이콘 경진대회 1등 솔루션 (위키북스, 2021.01)",
            "카카오 아레나 데이터 경진대회 1등 노하우 (위키북스, 2021.01)",
            "직장인을 위한 데이터 분석 실무 with 파이썬 (개정판) (위키북스, 2020.11)",
            "일 잘하는 직장인을 위한 엑셀 자동화 with 파이썬 (위키북스, 2020.11)",
            "오브젝트 디자인 스타일 가이드 (위키북스, 2020.07)"
        ]
    }
};
