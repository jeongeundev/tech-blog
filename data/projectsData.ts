interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'OpenArchive',
    description:
      '오픈소스 개발자 대회 본선 진출작. OpenSQL 기반 AI 문서관리 플랫폼을 1인 개발로 기능 명세부터 QA, 최종 발표까지 진행.',
    href: '/tags/openarchive',
  },
]

export default projectsData
