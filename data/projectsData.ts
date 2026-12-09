interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: '채용공고 트렌드 분석',
    description:
      '점핏·사람인 등에서 개발자 채용공고를 매일 수집해 기술 스택, 연봉, 경력 요건 트렌드를 분석하는 데이터 파이프라인 프로젝트.',
    href: '/tags/job-crawler',
  },
  {
    title: 'OpenArchive',
    description:
      '오픈소스 개발자 대회 출품작. OpenSQL 기반으로 문서를 저장·검색하고 AI로 관리하는 문서관리 플랫폼.',
    href: '/tags/openarchive',
  },
]

export default projectsData
