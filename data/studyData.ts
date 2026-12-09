interface StudyCategory {
  title: string
  description: string
  href: string
}

const studyData: StudyCategory[] = [
  {
    title: 'AI',
    description: 'LLM·에이전트 등 AI 전반 지식과, 실제 프로젝트에 적용하며 정리한 학습 기록.',
    href: '/tags/ai',
  },
  {
    title: 'Architecture',
    description: '소프트웨어 설계와 아키텍처 패턴을 공부하며 정리한 기록.',
    href: '/tags/architecture',
  },
]

export default studyData
