// Fix: Implement the full content of the Gemini service file.
import { Book, Activity } from '../types';

export const getDefaultWorksheetData = (activity: Activity, book: Book): Record<string, string> => {
    switch (activity.type) {
        case 'cover_explorer':
            return {
                mainTitle: `『${book.title}』 첫인상 탐구 보고서`,
                section1Title: '[섹션 1] 시각 탐색: 표지 자세히 들여다보기',
                q1: '이 눈빛은 어떤 마음을 담고 있을까요?',
                q2: '책의 소품(예: 권투 글러브)은 이 이야기에서 어떤 역할을 할까요?',
                q3: '배경은 주인공이 어떤 환경에 처해있음을 보여줄까요?',
                section2Title: '[섹션 2] 단서 분석: 내가 찾은 의미',
                tableHeader1: '발견한 시각적 단서',
                tableHeader2: '이 단서가 의미하는 것은? (추론)',
                tableExample1: '(예) 상처가 있는 얼굴',
                tableExample2: '(예) 싸움을 자주 하거나, 힘든 삶을 살고 있을 것 같다.',
                section3Title: `[섹션 3] 종합 추론: 나의 첫 번째 '${book.title}' 이야기`,
                section3Instruction: `지금까지 관찰하고 분석한 내용을 종합하여, 주인공은 어떤 인물이며 앞으로 어떤 놀라운 이야기를 펼쳐 나갈지 자유롭게 상상하여 서술해보세요.`
            };
        case 'kwl_board':
            return {
                mainTitle: `『${book.title}』 독서 준비 KWL 워크시트`,
                description: '본격적으로 책을 읽기 전, 나의 생각을 점검하며 독서의 방향을 잡아봅시다.',
                infoBox: `💡 'L (배운 것)' 칸은 책을 모두 읽은 후, 나의 궁금증이 어떻게 해결되고 무엇을 배웠는지 정리하는 특별한 공간입니다.`,
                kTitle: 'K (What I Know - 알고 있는 것)',
                kPrompt1: `책의 핵심 키워드인 '${book.keywords.slice(0, 2).join(', ')}' 등에 대해 들어본 적이 있나요?`,
                kPrompt2: `책의 제목 '${book.title}'을 들었을 때 어떤 느낌이 드나요?`,
                wTitle: 'W (What I Want to know - 알고 싶은 것)',
                wPrompt1: '이 책을 통해 가장 알고 싶거나 해결하고 싶은 질문은 무엇인가요?',
                wPrompt2: '주인공에게 어떤 일이 일어날지, 무엇이 가장 궁금한가요?',
                lTitle: 'L (What I Learned - 배운 것)',
                lPrompt1: '책을 읽으며 새롭게 알게 된 사실, 깨달은 점, 생각의 변화 등을 자유롭게 기록해보세요.',
            };
        case 'keyword_mindmap':
             return {
                mainTitle: `『${book.title}』 핵심 키워드 생각 확장맵`,
                footerText: `정답은 없습니다. 중심 단어들을 보고 떠오르는 모든 생각의 조각들을 붙잡아 자유롭게 채워보세요. 당신의 머릿속에 펼쳐진 '${book.title}'의 세계가 궁금합니다.`
            };
        case 'research_mission':
            return {
                mainTitle: `『${book.title}』 배경지식 탐사 미션`,
                mission1Title: '[미션 1] 작가 탐구: 이야기의 시작을 찾아서',
                q1: `이 책의 저자는 누구이며, 주로 어떤 주제의 작품들을 써왔나요?`,
                q2: `작가가 『${book.title}』을(를) 집필하게 된 특별한 계기나 동기가 있다면 무엇일까요?`,
                mission2Title: '[미션 2] 시대 탐구: 이야기 속 세상 엿보기',
                q3: '이 이야기는 어떤 시대적, 사회적 배경을 가지고 있나요? 당시의 중요한 사건이나 특징은 무엇이었을까요?',
                q4: `책의 핵심 소재(${book.keywords[0]} 등)는 이 이야기에서 어떤 상징적인 의미를 가질까요?`,
                mission3Title: '[미션 3] 종합 보고: 내가 발견한 새로운 사실',
                mission3Instruction: '탐사 활동을 통해 새롭게 알게 된 사실이나, 책을 더 깊이 이해하는 데 도움이 될 것이라고 생각하는 점을 자유롭게 기록해보세요.'
            };
        default:
            return {};
    }
};

export const getPostReadingWorksheetData = (activityId: string, book: Book): Record<string, string> => {
    switch (activityId) {
        case 'structured-review':
            return {
                mainTitle: `『${book.title}』 구조화된 서평 쓰기`,
                section1Title: '1. 한 줄 요약 및 핵심 키워드',
                section1Prompt: '이 책의 전체 이야기를 한 문장으로 요약하고, 가장 중요하다고 생각하는 키워드 3개를 적어보세요.',
                section2Title: '2. 가장 인상 깊었던 인물 분석',
                section2Prompt: '가장 기억에 남는 인물은 누구인가요? 그 인물의 성격, 행동의 동기, 그리고 이야기 속에서의 변화 과정을 분석해보세요.',
                section3Title: '3. 기억에 남는 문장과 그 이유',
                section3Prompt: '책을 읽으며 가장 마음에 와닿았거나, 큰 울림을 주었던 문장을 옮겨 적고 그 이유를 설명해주세요.',
                section4Title: '4. 책의 주제에 대한 나의 생각',
                section4Prompt: `이 책이 우리에게 던지는 핵심 메시지(주제)는 무엇이라고 생각하나요? 그 주제에 대한 자신의 생각을 자유롭게 서술하세요.`,
                section5Title: '5. 나의 별점 및 추천 메시지',
                section5Prompt: '이 책에 별점을 주고(5개 만점), 어떤 친구에게 이 책을 추천하고 싶은지 추천의 말을 남겨보세요.'
            };
        case 'book-trailer':
            return {
                mainTitle: `『${book.title}』 북 트레일러 기획서`,
                section1Title: '1. 트레일러 콘셉트',
                section1Prompt: '우리 모둠이 만들 북 트레일러는 어떤 분위기(예: 감동적, 긴장감 넘치는, 유쾌한)를 전달하고 싶은가요? 주요 타겟 시청자는 누구인가요?',
                section2Title: '2. 스토리보드 (4컷)',
                section2Prompt: '트레일러의 흐름을 보여주는 핵심 장면 4개를 그림과 간단한 설명으로 표현해보세요.',
                section3Title: '3. 사용할 배경음악 또는 효과음',
                section3Prompt: '트레일러의 분위기를 살려줄 배경음악(BGM)이나 특정 장면에 사용할 효과음을 구상해보세요.',
                section4Title: '4. 핵심 내레이션 또는 자막',
                section4Prompt: '관객의 호기심을 자극할 핵심적인 내레이션이나 자막 문구를 만들어보세요. (예: "평범한 소년, 거대한 비밀의 문을 열다!")'
            };
        case 'social-campaign':
            return {
                mainTitle: `『${book.title}』 사회 문제 해결 캠페인`,
                section1Title: '1. 책에서 발견한 우리 사회의 문제',
                section1Prompt: `『${book.title}』 이야기 속에서, 현재 우리 사회가 겪고 있는 어떤 문제점(예: 편견, 환경오염, 소통 부재)을 발견할 수 있나요?`,
                section2Title: '2. 캠페인 목표 설정',
                section2Prompt: '우리의 캠페인을 통해 무엇을 바꾸고 싶나요? 구체적인 목표를 한 문장으로 설정해보세요. (예: 학교 내 다문화 가정에 대한 편견 해소하기)',
                section3Title: '3. 캠페인 슬로건 만들기',
                section3Prompt: '캠페인의 핵심 메시지를 담은, 기억하기 쉽고 설득력 있는 슬로건을 만들어보세요.',
                section4Title: '4. 주요 활동 계획 (무엇을, 어떻게?)',
                section4Prompt: '캠페인 목표를 달성하기 위해 어떤 활동들을 할 수 있을까요? (예: 포스터 제작, UCC 공모전, 전교생 대상 설문조사 등) 구체적인 실행 계획을 세워보세요.',
                section5Title: '5. 기대 효과',
                section5Prompt: '우리의 캠페인이 성공적으로 진행된다면 어떤 긍정적인 변화가 일어날까요?'
            };
        case 'deep-discussion':
            return {
                mainTitle: `『${book.title}』 최종 심층 토론회`,
                discussionTopicTitle: '오늘의 핵심 논제',
                discussionTopic: `"${book.title}"에서 가장 중요한 가치는 '성장'이다.`,
                myOpinionTitle: '나의 입장 (찬성/반대)',
                myOpinionPrompt: '논제에 대한 자신의 입장을 정하고, 그 이유를 명확하게 서술하세요.',
                evidenceTitle: '주장의 근거 (책 속에서 찾기)',
                evidencePrompt: '자신의 주장을 뒷받침할 수 있는 구체적인 장면, 대사, 사건을 책 속에서 찾아 제시하세요.',
                counterArgumentTitle: '예상되는 반론 및 재반박',
                counterArgumentPrompt: '나와 다른 입장을 가진 친구는 어떤 주장을 할까요? 그 주장을 예상하고, 어떻게 재반박할 수 있을지 생각해보세요.',
                finalThoughtsTitle: '토론을 통해 새롭게 생각하게 된 점',
                finalThoughtsPrompt: '친구들의 이야기를 들으며 생각이나 관점이 어떻게 변했나요? 토론을 통해 얻은 깨달음을 자유롭게 기록하세요.'
            };
        case 'cover-design':
            return {
                mainTitle: `나만의 『${book.title}』 북 커버 디자인`,
                canvasTitle: '새로운 표지 디자인',
                canvasPrompt: '이곳에 책의 주제와 분위기를 담아 새로운 표지를 그려보세요.',
                conceptTitle: '디자인 콘셉트',
                conceptPrompt: '어떤 아이디어나 메시지를 표지에 담고 싶었나요?',
                symbolismTitle: '핵심 상징물과 그 의미',
                symbolismPrompt: '표지에 사용된 중요한 색, 그림, 글씨체는 무엇을 상징하나요?',
                taglineTitle: '책을 소개하는 한 문장 (카피)',
                taglinePrompt: '사람들의 시선을 사로잡을 강력하고 매력적인 한 문장을 만들어보세요.'
            };
        case 'character-sns':
            return {
                mainTitle: `『${book.title}』 등장인물 SNS 채널 만들기`,
                profileTitle: '프로필 꾸미기',
                characterName: '주인공_이름',
                bioTitle: '자기소개 (Bio)',
                friendsTitle: '주요 팔로워/팔로잉',
                feedTitle: '게시물 피드',
                feedPrompt: '책 속의 중요한 사건이나 인물의 감정이 잘 드러나는 순간을 SNS 게시물로 만들어보세요.'
            };
        default:
            return {
                mainTitle: '독후 활동 계획서',
                section1Title: '1. 활동 목표',
                section1Prompt: '이 활동을 통해 무엇을 배우거나 표현하고 싶나요?',
                section2Title: '2. 아이디어 스케치',
                section2Prompt: '활동에 대한 생각, 아이디어, 계획 등을 자유롭게 적거나 그려보세요.',
                section3Title: '3. 필요한 준비물',
                section3Prompt: '활동을 위해 어떤 준비물이 필요한가요?',
            };
    }
};