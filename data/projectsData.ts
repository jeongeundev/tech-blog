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
      '오픈소스 개발자 대회 출품작. OpenSQL 기반으로 문서를 저장·검색하고 AI로 관리하는 문서관리 플랫폼.',
    href: '/tags/openarchive',
  },
]

export default projectsData
