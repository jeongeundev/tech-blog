import tagData from 'app/tag-data.json'

// href가 글이 0편인 태그 페이지(/tags/xxx)를 가리키면 true
export const isUpcoming = (href?: string) =>
  !!href?.startsWith('/tags/') && !tagData[href.slice('/tags/'.length)]

const UpcomingBadge = () => (
  <span className="ml-2 inline-block rounded-full bg-gray-100 px-2 py-0.5 align-middle text-xs font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-400">
    연재 예정
  </span>
)

export default UpcomingBadge
